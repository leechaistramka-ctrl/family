-- Familienboard: einmal im Supabase "SQL Editor" ausführen.
-- Alle Board-Daten liegen in einer Tabelle. Nur angemeldete Konten (das Familien-Konto) dürfen lesen und schreiben.

create table if not exists public.board (
  col        text        not null,               -- Bereich, z. B. members, chores, shopping
  id         text        not null,
  data       jsonb       not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (col, id)
);

alter table public.board enable row level security;

drop policy if exists "Familie darf alles" on public.board;
create policy "Familie darf alles" on public.board
  for all to authenticated
  using (true) with check (true);

-- Zugriff für das angemeldete Familien-Konto ausdrücklich erlauben (neuere Supabase-Projekte vergeben das nicht mehr automatisch)
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.board to authenticated;

-- Live-Updates für Tablet und Handys einschalten
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'board'
  ) then
    alter publication supabase_realtime add table public.board;
  end if;
end $$;
