-- Fixture for .agents/skills/migration-author/scripts/check-migration.mjs
-- Expected: wrong-order, missing-grant, rls-without-policy,
-- destructive-without-recovery.

alter table public.legacy_widget enable row level security;

create table public.widget (
  id uuid primary key default gen_random_uuid(),
  label text not null
);

drop table public.legacy_widget;
