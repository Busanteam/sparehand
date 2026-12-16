import type postgres from "postgres";
import type { ServiceDesignInput } from "@/lib/portal/schemas";
import {
  shapeCustomerPayload,
  toStudioListItem,
  type CustomerPayload,
  type PortalMessage,
  type PortalStatus,
  type ServiceDesign,
  type StudioDetail,
  type StudioListItem,
  type VerdictValue,
} from "@/lib/portal/customer-view";
import { withActor } from "@/lib/portal/db";

type Tx = postgres.TransactionSql;

export type NewEngagement = {
  companyName: string;
  contactName: string;
  email: string;
  featureDetail: string;
  usersDescription: string;
  currentApproach: string;
  constraints: string;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function iso(value: Date | string) {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function asId(value: number | string) {
  return typeof value === "number" ? value : Number(value);
}

const emptyDesign = (): ServiceDesign => ({
  problem: "",
  users: "",
  modules: "",
  screens: "",
  data: "",
  outOfScope: "",
  phases: "",
  assumptions: "",
});

function designHasContent(design: ServiceDesignInput) {
  return Object.values(design).some((value) => value.trim().length > 0);
}

function asDesign(value: unknown): ServiceDesign {
  const source = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const base = emptyDesign();
  for (const key of Object.keys(base) as (keyof ServiceDesign)[]) {
    const raw = source[key];
    base[key] = typeof raw === "string" ? raw : "";
  }
  return base;
}

export async function createEngagement(input: NewEngagement, tokenHash: string) {
  return withActor("customer", tokenHash, async (tx) => {
    const rows = await tx<{ id: number }[]>`
      insert into engagements (
        company_name, contact_name, email, feature_detail, users_description,
        current_approach, constraints, access_token_hash, status
      ) values (
        ${input.companyName},
        ${input.contactName},
        ${normalizeEmail(input.email)},
        ${input.featureDetail},
        ${input.usersDescription},
        ${input.currentApproach},
        ${input.constraints},
        current_setting('app.token_hash', true),
        'submitted'
      )
      returning id
    `;
    const id = rows[0]?.id;
    return id == null ? null : asId(id);
  });
}

async function loadCustomer(
  tx: Tx,
  email?: string,
): Promise<CustomerPayload | null> {
  const rows = email
    ? await tx<
        {
          id: number;
          company_name: string;
          contact_name: string;
          email: string;
          feature_detail: string;
          users_description: string;
          current_approach: string;
          constraints: string;
          status: PortalStatus;
          created_at: Date;
        }[]
      >`
        select id, company_name, contact_name, email, feature_detail, users_description,
          current_approach, constraints, status, created_at
        from engagements
        where access_token_hash = current_setting('app.token_hash', true)
          and email = ${email}
        limit 1
      `
    : await tx<
        {
          id: number;
          company_name: string;
          contact_name: string;
          email: string;
          feature_detail: string;
          users_description: string;
          current_approach: string;
          constraints: string;
          status: PortalStatus;
          created_at: Date;
        }[]
      >`
        select id, company_name, contact_name, email, feature_detail, users_description,
          current_approach, constraints, status, created_at
        from engagements
        where access_token_hash = current_setting('app.token_hash', true)
        limit 1
      `;
  const row = rows[0];
  if (!row) return null;

  const verdicts = await tx<
    {
      verdict: VerdictValue;
      summary: string;
      reasons: string;
      published_at: Date;
    }[]
  >`
    select verdict, summary, reasons, published_at
    from engagement_verdicts
    where engagement_id = ${row.id}
  `;
  const designs = await tx<{ design: unknown; published_at: Date }[]>`
    select design, published_at
    from engagement_designs
    where engagement_id = ${row.id}
  `;
  const messages = await tx<
    { id: number; author: "customer" | "studio"; body: string; created_at: Date }[]
  >`
    select id, author, body, created_at
    from engagement_messages
    where engagement_id = ${row.id}
    order by created_at asc
  `;
  const verdict = verdicts[0];
  const design = designs[0];
  return shapeCustomerPayload({
    id: asId(row.id),
    companyName: row.company_name,
    contactName: row.contact_name,
    email: row.email,
    featureDetail: row.feature_detail,
    usersDescription: row.users_description,
    currentApproach: row.current_approach,
    constraints: row.constraints,
    status: row.status,
    createdAt: iso(row.created_at),
    verdictDraft: null,
    verdictPublished: verdict
      ? {
          verdict: verdict.verdict,
          summary: verdict.summary,
          reasons: verdict.reasons,
          publishedAt: iso(verdict.published_at),
        }
      : null,
    designDraft: null,
    designPublished: design
      ? { ...asDesign(design.design), publishedAt: iso(design.published_at) }
      : null,
    notes: null,
    messages: messages.map((message) => ({
      id: asId(message.id),
      author: message.author,
      body: message.body,
      createdAt: iso(message.created_at),
    })),
  });
}

export async function getCustomerEngagement(tokenHash: string, email?: string) {
  return withActor("customer", tokenHash, (tx) =>
    loadCustomer(tx, email ? normalizeEmail(email) : undefined),
  );
}

export async function addCustomerMessage(tokenHash: string, body: string) {
  return withActor("customer", tokenHash, async (tx) => {
    const rows = await tx<{ id: number }[]>`
      insert into engagement_messages (engagement_id, author, body)
      select id, 'customer', ${body}
      from engagements
      where access_token_hash = current_setting('app.token_hash', true)
      returning id
    `;
    const id = rows[0]?.id;
    if (id == null) return null;
    await tx`
      update engagements
      set status = 'in_review', updated_at = now()
      where access_token_hash = current_setting('app.token_hash', true)
        and status = 'needs_info'
    `;
    return asId(id);
  });
}

const STUDIO_PAGE_SIZE = 50;

export type StudioQueue = {
  engagements: StudioListItem[];
  nextCursor: string | null;
};

export async function listStudioEngagements(cursor?: string | null): Promise<StudioQueue> {
  const parsed = parseCursor(cursor);
  return withActor("studio", "", async (tx) => {
    const rows = parsed
      ? await tx<
          { id: number; company_name: string; status: PortalStatus; created_at: Date }[]
        >`
          select id, company_name, status, created_at
          from engagements
          where (created_at, id) < (${parsed.createdAt}::timestamptz, ${parsed.id})
          order by created_at desc, id desc
          limit ${STUDIO_PAGE_SIZE + 1}
        `
      : await tx<
          { id: number; company_name: string; status: PortalStatus; created_at: Date }[]
        >`
          select id, company_name, status, created_at
          from engagements
          order by created_at desc, id desc
          limit ${STUDIO_PAGE_SIZE + 1}
        `;
    const page = rows.slice(0, STUDIO_PAGE_SIZE);
    const extra = rows[STUDIO_PAGE_SIZE];
    const engagements = page.map((row) =>
      toStudioListItem({
        id: asId(row.id),
        companyName: row.company_name,
        status: row.status,
        createdAt: iso(row.created_at),
      }),
    );
    const last = engagements[engagements.length - 1];
    return {
      engagements,
      nextCursor: extra && last ? `${last.createdAt}|${last.id}` : null,
    };
  });
}

function parseCursor(cursor?: string | null): { createdAt: string; id: number } | null {
  if (!cursor) return null;
  const splitAt = cursor.lastIndexOf("|");
  if (splitAt <= 0) return null;
  const createdAt = cursor.slice(0, splitAt);
  const rawId = cursor.slice(splitAt + 1);
  if (!/^\d+$/.test(rawId) || Number.isNaN(Date.parse(createdAt))) return null;
  return { createdAt, id: Number(rawId) };
}

export async function getStudioEngagement(id: number): Promise<StudioDetail | null> {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<
      {
        id: number;
        company_name: string;
        contact_name: string;
        email: string;
        feature_detail: string;
        users_description: string;
        current_approach: string;
        constraints: string;
        status: PortalStatus;
        created_at: Date;
      }[]
    >`
      select id, company_name, contact_name, email, feature_detail, users_description,
        current_approach, constraints, status, created_at
      from engagements
      where id = ${id}
    `;
    const row = rows[0];
    if (!row) return null;

    const drafts = await tx<
      { verdict: VerdictValue; summary: string; reasons: string }[]
    >`
      select verdict, summary, reasons
      from engagement_verdict_drafts
      where engagement_id = ${id}
    `;
    const publishedVerdicts = await tx<
      { verdict: VerdictValue; summary: string; reasons: string; published_at: Date }[]
    >`
      select verdict, summary, reasons, published_at
      from engagement_verdicts
      where engagement_id = ${id}
    `;
    const designDrafts = await tx<{ design: unknown }[]>`
      select design from engagement_design_drafts where engagement_id = ${id}
    `;
    const publishedDesigns = await tx<{ design: unknown; published_at: Date }[]>`
      select design, published_at from engagement_designs where engagement_id = ${id}
    `;
    const notes = await tx<{ body: string }[]>`
      select body from engagement_notes where engagement_id = ${id}
    `;
    const messages = await tx<
      { id: number; author: "customer" | "studio"; body: string; created_at: Date }[]
    >`
      select id, author, body, created_at
      from engagement_messages
      where engagement_id = ${id}
      order by created_at asc
    `;
    await tx`
      insert into engagement_access_events (engagement_id, actor, action)
      values (${id}, 'studio', 'open')
    `;

    const verdict = publishedVerdicts[0];
    const design = publishedDesigns[0];
    const mappedMessages: PortalMessage[] = messages.map((message) => ({
      id: asId(message.id),
      author: message.author,
      body: message.body,
      createdAt: iso(message.created_at),
    }));
    const base = shapeCustomerPayload({
      id: asId(row.id),
      companyName: row.company_name,
      contactName: row.contact_name,
      email: row.email,
      featureDetail: row.feature_detail,
      usersDescription: row.users_description,
      currentApproach: row.current_approach,
      constraints: row.constraints,
      status: row.status,
      createdAt: iso(row.created_at),
      verdictDraft: drafts[0] ?? null,
      verdictPublished: verdict
        ? {
            verdict: verdict.verdict,
            summary: verdict.summary,
            reasons: verdict.reasons,
            publishedAt: iso(verdict.published_at),
          }
        : null,
      designDraft: designDrafts[0] ? asDesign(designDrafts[0].design) : null,
      designPublished: design
        ? { ...asDesign(design.design), publishedAt: iso(design.published_at) }
        : null,
      notes: notes[0]?.body ?? null,
      messages: mappedMessages,
    });
    return {
      ...base,
      notes: notes[0]?.body ?? "",
      verdictDraft: drafts[0] ?? null,
      designDraft: designDrafts[0] ? asDesign(designDrafts[0].design) : null,
    };
  });
}

export async function startReview(id: number) {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<{ id: number }[]>`
      update engagements
      set status = 'in_review', updated_at = now()
      where id = ${id} and status = 'submitted'
      returning id
    `;
    if (rows[0]) return true;
    const existing = await tx<{ id: number }[]>`
      select id from engagements where id = ${id}
    `;
    return Boolean(existing[0]);
  });
}

export async function saveVerdictDraft(
  id: number,
  verdict: VerdictValue,
  summary: string,
  reasons: string,
) {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<{ engagement_id: number }[]>`
      insert into engagement_verdict_drafts (engagement_id, verdict, summary, reasons)
      select id, ${verdict}, ${summary}, ${reasons}
      from engagements
      where id = ${id}
      on conflict (engagement_id) do update
      set verdict = excluded.verdict,
          summary = excluded.summary,
          reasons = excluded.reasons,
          updated_at = now()
      returning engagement_id
    `;
    return Boolean(rows[0]);
  });
}

export async function saveDesignDraft(id: number, design: ServiceDesignInput) {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<{ engagement_id: number }[]>`
      insert into engagement_design_drafts (engagement_id, design)
      select id, ${tx.json(design)}
      from engagements
      where id = ${id}
      on conflict (engagement_id) do update
      set design = excluded.design, updated_at = now()
      returning engagement_id
    `;
    return Boolean(rows[0]);
  });
}

export async function saveNotes(id: number, notes: string) {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<{ engagement_id: number }[]>`
      insert into engagement_notes (engagement_id, body)
      select id, ${notes}
      from engagements
      where id = ${id}
      on conflict (engagement_id) do update
      set body = excluded.body, updated_at = now()
      returning engagement_id
    `;
    return Boolean(rows[0]);
  });
}

export async function publishVerdict(
  id: number,
  verdict: VerdictValue,
  summary: string,
  reasons: string,
) {
  if (!summary.trim()) return false;
  return withActor("studio", "", async (tx) => {
    const drafts = await tx<{ engagement_id: number }[]>`
      insert into engagement_verdict_drafts (engagement_id, verdict, summary, reasons)
      select id, ${verdict}, ${summary}, ${reasons}
      from engagements
      where id = ${id}
      on conflict (engagement_id) do update
      set verdict = excluded.verdict,
          summary = excluded.summary,
          reasons = excluded.reasons,
          updated_at = now()
      returning engagement_id
    `;
    if (!drafts[0]) return false;
    const rows = await tx<{ verdict: VerdictValue }[]>`
      insert into engagement_verdicts (engagement_id, verdict, summary, reasons, published_at)
      select engagement_id, verdict, summary, reasons, now()
      from engagement_verdict_drafts
      where engagement_id = ${id}
      on conflict (engagement_id) do update
      set verdict = excluded.verdict,
          summary = excluded.summary,
          reasons = excluded.reasons,
          published_at = now()
      returning verdict
    `;
    const published = rows[0];
    if (!published) return false;
    await tx`
      update engagements
      set status = case
            when status in ('declined', 'closed', 'building') then status
            when ${published.verdict} = 'needs_info' then 'needs_info'
            when exists (
              select 1 from engagement_designs d where d.engagement_id = engagements.id
            ) then 'design_ready'
            else 'verdict_ready'
          end,
          updated_at = now()
      where id = ${id}
    `;
    await tx`
      insert into engagement_access_events (engagement_id, actor, action)
      values (${id}, 'studio', 'publish_verdict')
    `;
    return true;
  });
}

export async function publishDesign(id: number, design: ServiceDesignInput) {
  if (!designHasContent(design)) return false;
  return withActor("studio", "", async (tx) => {
    const drafts = await tx<{ engagement_id: number }[]>`
      insert into engagement_design_drafts (engagement_id, design)
      select id, ${tx.json(design)}
      from engagements
      where id = ${id}
      on conflict (engagement_id) do update
      set design = excluded.design, updated_at = now()
      returning engagement_id
    `;
    if (!drafts[0]) return false;
    const rows = await tx<{ engagement_id: number }[]>`
      insert into engagement_designs (engagement_id, design, published_at)
      select engagement_id, design, now()
      from engagement_design_drafts
      where engagement_id = ${id}
      on conflict (engagement_id) do update
      set design = excluded.design, published_at = now()
      returning engagement_id
    `;
    if (!rows[0]) return false;
    await tx`
      update engagements
      set status = case
            when status in ('declined', 'closed', 'building') then status
            else 'design_ready'
          end,
          updated_at = now()
      where id = ${id}
    `;
    await tx`
      insert into engagement_access_events (engagement_id, actor, action)
      values (${id}, 'studio', 'publish_design')
    `;
    return true;
  });
}

export async function setEngagementStatus(
  id: number,
  status: "building" | "declined" | "closed",
) {
  return withActor("studio", "", async (tx) => {
    const rows =
      status === "building"
        ? await tx<{ id: number }[]>`
            update engagements
            set status = 'building', updated_at = now()
            where id = ${id}
              and status not in ('declined', 'closed')
              and exists (
                select 1 from engagement_verdicts v
                where v.engagement_id = engagements.id
                  and v.verdict in ('feasible', 'feasible_with_limits')
              )
              and exists (
                select 1 from engagement_designs d
                where d.engagement_id = engagements.id
                  and (
                    coalesce(d.design->>'problem', '') <> ''
                    or coalesce(d.design->>'users', '') <> ''
                    or coalesce(d.design->>'modules', '') <> ''
                    or coalesce(d.design->>'screens', '') <> ''
                    or coalesce(d.design->>'data', '') <> ''
                    or coalesce(d.design->>'outOfScope', '') <> ''
                    or coalesce(d.design->>'phases', '') <> ''
                    or coalesce(d.design->>'assumptions', '') <> ''
                  )
              )
            returning id
          `
        : await tx<{ id: number }[]>`
            update engagements
            set status = ${status}, updated_at = now()
            where id = ${id}
            returning id
          `;
    if (!rows[0]) return false;
    await tx`
      insert into engagement_access_events (engagement_id, actor, action)
      values (${id}, 'studio', 'status')
    `;
    return true;
  });
}

export async function addStudioMessage(id: number, body: string) {
  return withActor("studio", "", async (tx) => {
    const rows = await tx<{ id: number }[]>`
      insert into engagement_messages (engagement_id, author, body)
      select id, 'studio', ${body}
      from engagements
      where id = ${id}
      returning id
    `;
    const created = rows[0]?.id;
    return created == null ? null : asId(created);
  });
}
