-- Conquistas/selos concedidos pelo professor. Rode 1x no Supabase (projeto MEMBROS). Pode rodar de novo.
create table if not exists public.mi_conquistas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge text not null,
  nota text,
  concedido_em date default current_date,
  unique (user_id, badge)
);
alter table public.mi_conquistas enable row level security;
drop policy if exists "conq le" on public.mi_conquistas;
create policy "conq le" on public.mi_conquistas for select to authenticated using (true);
drop policy if exists "conq admin" on public.mi_conquistas;
create policy "conq admin" on public.mi_conquistas for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- data real de entrada do aluno e plano (moldura): garante as colunas
alter table public.mi_perfis add column if not exists aluno_desde date;
alter table public.mi_perfis add column if not exists plano text;
