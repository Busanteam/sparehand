import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import postgres from "postgres";
import { hashAccessCode } from "./token";

const adminUrl =
  process.env.SPAREHAND_ADMIN_DATABASE_URL ??
  "postgres://postgres@127.0.0.1:5432/postgres";

async function canConnect() {
  const sql = postgres(adminUrl, {
    max: 1,
    prepare: false,
    connect_timeout: 2,
    ssl: false,
  });
  try {
    await sql`select 1 as ok`;
    return sql;
  } catch {
    await sql.end({ timeout: 1 }).catch(() => undefined);
    return null;
  }
}

test("row level security hides other companies and unpublished drafts", async (t) => {
  const admin = await canConnect();
  if (!admin) {
    t.skip("local Postgres is not reachable");
    return;
  }

  const dbName = "sparehand_portal_test";
  await admin.unsafe(`drop database if exists ${dbName} with (force)`);
  await admin.unsafe(`create database ${dbName}`);
  await admin.end();

  const setup = postgres(`${adminUrl.replace(/\/postgres$/, "")}/${dbName}`, {
    max: 1,
    prepare: false,
    ssl: false,
  });
  const schema = readFileSync(
    new URL("../../../supabase/portal.sql", import.meta.url),
    "utf8",
  );
  await setup.unsafe(schema);
  await setup.unsafe(
    "alter role sparehand_api password 'portal-test-password'",
  );
  await setup.end();

  const app = postgres(
    `postgres://sparehand_api:portal-test-password@127.0.0.1:5432/${dbName}`,
    { max: 1, prepare: false, ssl: false },
  );

  const hashA = hashAccessCode("a".repeat(43));
  const hashB = hashAccessCode("b".repeat(43));

  async function asCustomer<T>(hash: string, run: (tx: postgres.TransactionSql) => Promise<T>) {
    return app.begin(async (tx) => {
      await tx`select set_config('app.actor', 'customer', true)`;
      await tx`select set_config('app.token_hash', ${hash}, true)`;
      return run(tx);
    });
  }

  async function asStudio<T>(run: (tx: postgres.TransactionSql) => Promise<T>) {
    return app.begin(async (tx) => {
      await tx`select set_config('app.actor', 'studio', true)`;
      await tx`select set_config('app.token_hash', '', true)`;
      return run(tx);
    });
  }

  const idA = await asStudio(async (tx) => {
    const rows = await tx<{ id: number }[]>`
      insert into engagements (
        company_name, contact_name, email, feature_detail, users_description,
        current_approach, constraints, access_token_hash
      ) values (
        'Alpha Co', 'Ann', 'ann@alpha.test', 'alpha private idea',
        'ops', '', '', ${hashA}
      )
      returning id
    `;
    return rows[0].id;
  });
  const idB = await asStudio(async (tx) => {
    const rows = await tx<{ id: number }[]>`
      insert into engagements (
        company_name, contact_name, email, feature_detail, users_description,
        current_approach, constraints, access_token_hash
      ) values (
        'Beta Co', 'Bea', 'bea@beta.test', 'beta private idea',
        'ops', '', '', ${hashB}
      )
      returning id
    `;
    return rows[0].id;
  });

  await asStudio(async (tx) => {
    await tx`
      insert into engagement_verdict_drafts (engagement_id, verdict, summary, reasons)
      values (${idA}, 'feasible', 'draft only', 'still internal')
    `;
  });

  const seenByA = await asCustomer(hashA, async (tx) => {
    const rows = await tx<{ feature_detail: string }[]>`
      select feature_detail from engagements
    `;
    const drafts = await tx<{ summary: string }[]>`
      select summary from engagement_verdict_drafts
    `;
    return { rows, drafts };
  });
  assert.deepEqual(
    seenByA.rows.map((row) => row.feature_detail),
    ["alpha private idea"],
  );
  assert.equal(seenByA.drafts.length, 0);

  const seenByB = await asCustomer(hashB, async (tx) => {
    return tx<{ feature_detail: string }[]>`select feature_detail from engagements`;
  });
  assert.deepEqual(
    seenByB.map((row) => row.feature_detail),
    ["beta private idea"],
  );

  const published = await asCustomer(hashA, async (tx) => {
    return tx<{ summary: string }[]>`select summary from engagement_verdicts`;
  });
  assert.equal(published.length, 0);

  await asStudio(async (tx) => {
    await tx`
      insert into engagement_verdicts (engagement_id, verdict, summary, reasons)
      values (${idA}, 'feasible', 'published summary', 'published reasons')
    `;
  });
  const afterPublish = await asCustomer(hashA, async (tx) => {
    return tx<{ summary: string }[]>`select summary from engagement_verdicts`;
  });
  assert.equal(afterPublish[0]?.summary, "published summary");

  const betaPublished = await asCustomer(hashB, async (tx) => {
    return tx<{ summary: string }[]>`select summary from engagement_verdicts`;
  });
  assert.equal(betaPublished.length, 0);
  assert.notEqual(idA, idB);

  const wrongEmail = await asCustomer(hashA, async (tx) => {
    return tx<{ feature_detail: string }[]>`
      select feature_detail
      from engagements
      where access_token_hash = current_setting('app.token_hash', true)
        and email = 'nobody@no.test'
    `;
  });
  assert.equal(wrongEmail.length, 0);

  await asStudio(async (tx) => {
    await tx`
      update engagements
      set status = 'declined', updated_at = now()
      where id = ${idA}
    `;
    await tx`
      update engagements
      set status = case
            when status in ('declined', 'closed', 'building') then status
            else 'verdict_ready'
          end
      where id = ${idA}
    `;
  });
  const kept = await asStudio(async (tx) => {
    return tx<{ status: string }[]>`
      select status from engagements where id = ${idA}
    `;
  });
  assert.equal(kept[0]?.status, "declined");

  const blockedBuild = await asStudio(async (tx) => {
    return tx<{ id: number }[]>`
      update engagements
      set status = 'building', updated_at = now()
      where id = ${idA}
        and status not in ('declined', 'closed')
        and exists (
          select 1 from engagement_verdicts v
          where v.engagement_id = engagements.id
            and v.verdict in ('feasible', 'feasible_with_limits')
        )
      returning id
    `;
  });
  assert.equal(blockedBuild.length, 0);

  await asStudio(async (tx) => {
    await tx`
      update engagements set status = 'needs_info', updated_at = now() where id = ${idB}
    `;
  });
  await asCustomer(hashB, async (tx) => {
    await tx`
      update engagements
      set status = 'in_review', updated_at = now()
      where access_token_hash = current_setting('app.token_hash', true)
        and status = 'needs_info'
    `;
  });
  const reviewed = await asStudio(async (tx) => {
    return tx<{ status: string }[]>`select status from engagements where id = ${idB}`;
  });
  assert.equal(reviewed[0]?.status, "in_review");

  await asStudio(async (tx) => {
    await tx`update engagements set status = 'needs_info' where id = ${idB}`;
  });
  let ideaChangeBlocked = false;
  try {
    await asCustomer(hashB, async (tx) => {
      await tx`
        update engagements
        set feature_detail = 'stolen rewrite', status = 'in_review'
        where access_token_hash = current_setting('app.token_hash', true)
      `;
    });
  } catch {
    ideaChangeBlocked = true;
  }
  assert.equal(ideaChangeBlocked, true);

  await app.end();
});
