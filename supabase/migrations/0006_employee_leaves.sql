-- Shared employee leave calendar

create table if not exists employee_leaves (
  id           uuid primary key default gen_random_uuid(),
  developer_id uuid not null references developers (id) on delete cascade,
  leave_date   date not null,
  leave_type   text not null check (leave_type in ('Planned', 'Unplanned')),
  reason       text check (reason is null or char_length(reason) <= 500),
  created_by   uuid not null default auth.uid() references profiles (id) on delete restrict,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (developer_id, leave_date),
  check (extract(isodow from leave_date) between 1 and 5)
);

create index if not exists idx_employee_leaves_date
  on employee_leaves (leave_date);
create index if not exists idx_employee_leaves_developer_date
  on employee_leaves (developer_id, leave_date);

drop trigger if exists trg_employee_leaves_updated_at on employee_leaves;
create trigger trg_employee_leaves_updated_at
  before update on employee_leaves
  for each row execute function set_updated_at();

drop trigger if exists trg_audit_employee_leaves on employee_leaves;
create trigger trg_audit_employee_leaves
  after insert or update or delete on employee_leaves
  for each row execute function write_audit_log();

alter table employee_leaves enable row level security;

drop policy if exists employee_leaves_select on employee_leaves;
create policy employee_leaves_select on employee_leaves for select
  using (auth.uid() is not null);

drop policy if exists employee_leaves_insert on employee_leaves;
create policy employee_leaves_insert on employee_leaves for insert
  with check (auth.uid() is not null and created_by = auth.uid());

drop policy if exists employee_leaves_update on employee_leaves;
create policy employee_leaves_update on employee_leaves for update
  using (created_by = auth.uid() or current_role_name() in ('ADMIN', 'MANAGER'))
  with check (created_by = auth.uid() or current_role_name() in ('ADMIN', 'MANAGER'));

drop policy if exists employee_leaves_delete on employee_leaves;
create policy employee_leaves_delete on employee_leaves for delete
  using (created_by = auth.uid() or current_role_name() in ('ADMIN', 'MANAGER'));

grant select, insert, update, delete on employee_leaves to authenticated;
