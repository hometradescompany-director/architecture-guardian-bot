-- Loanshelf schema (synthetic).

create table members (
  id uuid primary key,
  full_name text not null,
  phone text,
  email text not null unique,
  joined_on date not null
);

create table tools (
  id uuid primary key,
  label text not null,
  category text not null,
  retired_on date
);

create table loans (
  id uuid primary key,
  member_id uuid not null references members (id),
  tool_id uuid not null references tools (id),
  due_on date not null
);

-- Append-only. The state of a loan is derived from its events.
create table loan_events (
  id uuid primary key,
  loan_id uuid not null references loans (id),
  type text not null, -- see src/events/catalog.ts
  occurred_at timestamptz not null,
  actor_member_id uuid references members (id)
);

create table tool_condition_reports (
  id uuid primary key,
  tool_id uuid not null references tools (id),
  loan_event_id uuid references loan_events (id),
  grade text not null check (grade in ('good', 'worn', 'damaged', 'unusable')),
  note text,
  reported_at timestamptz not null
);

create table notification_deliveries (
  id uuid primary key,
  loan_event_id uuid not null references loan_events (id),
  channel text not null check (channel in ('email')),
  delivered_at timestamptz
);
