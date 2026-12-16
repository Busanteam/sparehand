import postgres from "postgres";

export class PortalUnavailable extends Error {
  readonly code = "portal_unavailable";
}

export class PortalQueryError extends Error {
  readonly code = "portal_query_failed";
}

const globalForDb = globalThis as unknown as { sparehandSql?: postgres.Sql };

export function getSql(): postgres.Sql {
  const url = process.env.SPAREHAND_DATABASE_URL?.trim();
  if (!url) throw new PortalUnavailable();
  if (!globalForDb.sparehandSql) {
    const local = /localhost|127\.0\.0\.1/.test(url);
    globalForDb.sparehandSql = postgres(url, {
      ssl: local ? false : "require",
      max: 1,
      prepare: false,
      idle_timeout: 20,
      connect_timeout: 10,
      connection: { application_name: "sparehand-portal" },
    });
  }
  return globalForDb.sparehandSql;
}

function logDbError(err: unknown) {
  const code =
    typeof err === "object" && err && "code" in err
      ? String((err as { code?: unknown }).code)
      : "unknown";
  console.error("[portal]", code);
}

export async function closeSqlForTests() {
  if (globalForDb.sparehandSql) {
    await globalForDb.sparehandSql.end({ timeout: 1 });
    globalForDb.sparehandSql = undefined;
  }
}

export async function withActor<T>(
  actor: "customer" | "studio",
  tokenHash: string,
  fn: (tx: postgres.TransactionSql) => Promise<T>,
): Promise<T> {
  if (actor === "customer" && !/^[a-f0-9]{64}$/.test(tokenHash)) {
    throw new PortalQueryError();
  }
  const sql = getSql();
  try {
    return await sql.begin(async (tx) => {
      const roles = await tx<{ rolname: string; rolbypassrls: boolean }[]>`
        select rolname, rolbypassrls
        from pg_roles
        where rolname = current_user
      `;
      const role = roles[0];
      if (!role || role.rolbypassrls || role.rolname !== "sparehand_api") {
        throw new PortalUnavailable();
      }
      await tx`select set_config('app.actor', ${actor}, true)`;
      await tx`select set_config('app.token_hash', ${tokenHash}, true)`;
      return fn(tx);
    });
  } catch (err) {
    if (err instanceof PortalUnavailable || err instanceof PortalQueryError) {
      throw err;
    }
    logDbError(err);
    throw new PortalQueryError();
  }
}
