-- SpareHand portal schema.
-- Run this only on the dedicated SpareHand database.
-- Do not apply it to any other product database.

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'sparehand_api') then
    create role sparehand_api login nobypassrls;
  end if;
end $$;

grant usage on schema public to sparehand_api;

create table engagements (
  id bigint generated always as identity primary key,
  company_name text not null check (char_length(company_name) between 1 and 200),
  contact_name text not null check (char_length(contact_name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  feature_detail text not null check (char_length(feature_detail) between 1 and 8000),
  users_description text not null check (char_length(users_description) between 1 and 4000),
  current_approach text not null check (char_length(current_approach) <= 4000),
  constraints text not null check (char_length(constraints) <= 4000),
  access_token_hash text not null check (access_token_hash ~ '^[a-f0-9]{64}$'),
  status text not null default 'submitted' check (
    status in (
      'submitted',
      'in_review',
      'needs_info',
      'verdict_ready',
      'design_ready',
      'building',
      'declined',
      'closed'
    )
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index engagements_access_token_hash_uidx
  on engagements (access_token_hash);

create index engagements_status_created_idx
  on engagements (status, created_at desc);

create table engagement_verdict_drafts (
  engagement_id bigint primary key references engagements (id) on delete cascade,
  verdict text not null check (
    verdict in ('feasible', 'feasible_with_limits', 'not_feasible', 'needs_info')
  ),
  summary text not null check (char_length(summary) <= 4000),
  reasons text not null check (char_length(reasons) <= 4000),
  updated_at timestamptz not null default now()
);

create table engagement_verdicts (
  engagement_id bigint primary key references engagements (id) on delete cascade,
  verdict text not null check (
    verdict in ('feasible', 'feasible_with_limits', 'not_feasible', 'needs_info')
  ),
  summary text not null check (char_length(summary) <= 4000),
  reasons text not null check (char_length(reasons) <= 4000),
  published_at timestamptz not null default now()
);

create table engagement_design_drafts (
  engagement_id bigint primary key references engagements (id) on delete cascade,
  design jsonb not null check (jsonb_typeof(design) = 'object'),
  updated_at timestamptz not null default now()
);

create table engagement_designs (
  engagement_id bigint primary key references engagements (id) on delete cascade,
  design jsonb not null check (jsonb_typeof(design) = 'object'),
  published_at timestamptz not null default now()
);

create table engagement_messages (
  id bigint generated always as identity primary key,
  engagement_id bigint not null references engagements (id) on delete cascade,
  author text not null check (author in ('customer', 'studio')),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index engagement_messages_engagement_created_idx
  on engagement_messages (engagement_id, created_at);

create table engagement_notes (
  engagement_id bigint primary key references engagements (id) on delete cascade,
  body text not null check (char_length(body) <= 8000),
  updated_at timestamptz not null default now()
);

create table engagement_access_events (
  id bigint generated always as identity primary key,
  engagement_id bigint not null references engagements (id) on delete cascade,
  actor text not null check (actor in ('customer', 'studio')),
  action text not null check (
    action in ('open', 'publish_verdict', 'publish_design', 'status')
  ),
  created_at timestamptz not null default now()
);

create index engagement_access_events_engagement_created_idx
  on engagement_access_events (engagement_id, created_at desc);

alter table engagements enable row level security;
alter table engagements force row level security;
alter table engagement_verdict_drafts enable row level security;
alter table engagement_verdict_drafts force row level security;
alter table engagement_verdicts enable row level security;
alter table engagement_verdicts force row level security;
alter table engagement_design_drafts enable row level security;
alter table engagement_design_drafts force row level security;
alter table engagement_designs enable row level security;
alter table engagement_designs force row level security;
alter table engagement_messages enable row level security;
alter table engagement_messages force row level security;
alter table engagement_notes enable row level security;
alter table engagement_notes force row level security;
alter table engagement_access_events enable row level security;
alter table engagement_access_events force row level security;

create policy engagements_select_customer on engagements
  for select to sparehand_api
  using (
    current_setting('app.actor', true) = 'customer'
    and access_token_hash = current_setting('app.token_hash', true)
  );

create policy engagements_insert_customer on engagements
  for insert to sparehand_api
  with check (
    current_setting('app.actor', true) = 'customer'
    and access_token_hash = current_setting('app.token_hash', true)
    and status = 'submitted'
  );

create policy engagements_update_customer on engagements
  for update to sparehand_api
  using (
    current_setting('app.actor', true) = 'customer'
    and access_token_hash = current_setting('app.token_hash', true)
    and status = 'needs_info'
  )
  with check (
    current_setting('app.actor', true) = 'customer'
    and access_token_hash = current_setting('app.token_hash', true)
    and status = 'in_review'
  );

create function sparehand_customer_status_only()
returns trigger
language plpgsql
as $$
begin
  if current_setting('app.actor', true) = 'customer' then
    if new.company_name is distinct from old.company_name
      or new.contact_name is distinct from old.contact_name
      or new.email is distinct from old.email
      or new.feature_detail is distinct from old.feature_detail
      or new.users_description is distinct from old.users_description
      or new.current_approach is distinct from old.current_approach
      or new.constraints is distinct from old.constraints
      or new.access_token_hash is distinct from old.access_token_hash
      or old.status is distinct from 'needs_info'
      or new.status is distinct from 'in_review'
    then
      raise exception 'customer_status_only';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function sparehand_customer_status_only() from public;

create trigger engagements_customer_status_only
  before update on engagements
  for each row
  execute function sparehand_customer_status_only();

create policy engagements_all_studio on engagements
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy verdict_drafts_studio on engagement_verdict_drafts
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy verdicts_select_customer on engagement_verdicts
  for select to sparehand_api
  using (
    current_setting('app.actor', true) = 'customer'
    and exists (
      select 1
      from engagements e
      where e.id = engagement_id
        and e.access_token_hash = current_setting('app.token_hash', true)
    )
  );

create policy verdicts_all_studio on engagement_verdicts
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy design_drafts_studio on engagement_design_drafts
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy designs_select_customer on engagement_designs
  for select to sparehand_api
  using (
    current_setting('app.actor', true) = 'customer'
    and exists (
      select 1
      from engagements e
      where e.id = engagement_id
        and e.access_token_hash = current_setting('app.token_hash', true)
    )
  );

create policy designs_all_studio on engagement_designs
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy messages_select_customer on engagement_messages
  for select to sparehand_api
  using (
    current_setting('app.actor', true) = 'customer'
    and exists (
      select 1
      from engagements e
      where e.id = engagement_id
        and e.access_token_hash = current_setting('app.token_hash', true)
    )
  );

create policy messages_insert_customer on engagement_messages
  for insert to sparehand_api
  with check (
    current_setting('app.actor', true) = 'customer'
    and author = 'customer'
    and exists (
      select 1
      from engagements e
      where e.id = engagement_id
        and e.access_token_hash = current_setting('app.token_hash', true)
    )
  );

create policy messages_all_studio on engagement_messages
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy notes_studio on engagement_notes
  for all to sparehand_api
  using (current_setting('app.actor', true) = 'studio')
  with check (current_setting('app.actor', true) = 'studio');

create policy access_events_select_studio on engagement_access_events
  for select to sparehand_api
  using (current_setting('app.actor', true) = 'studio');

create policy access_events_insert on engagement_access_events
  for insert to sparehand_api
  with check (
    (
      current_setting('app.actor', true) = 'studio'
      and actor = 'studio'
    )
    or (
      current_setting('app.actor', true) = 'customer'
      and actor = 'customer'
      and exists (
        select 1
        from engagements e
        where e.id = engagement_id
          and e.access_token_hash = current_setting('app.token_hash', true)
      )
    )
  );

revoke all on table engagements from public;
revoke all on table engagement_verdict_drafts from public;
revoke all on table engagement_verdicts from public;
revoke all on table engagement_design_drafts from public;
revoke all on table engagement_designs from public;
revoke all on table engagement_messages from public;
revoke all on table engagement_notes from public;
revoke all on table engagement_access_events from public;

grant select, insert, update on
  engagements,
  engagement_verdict_drafts,
  engagement_verdicts,
  engagement_design_drafts,
  engagement_designs,
  engagement_messages,
  engagement_notes,
  engagement_access_events
to sparehand_api;

grant usage, select on sequence engagements_id_seq to sparehand_api;
grant usage, select on sequence engagement_messages_id_seq to sparehand_api;
grant usage, select on sequence engagement_access_events_id_seq to sparehand_api;
