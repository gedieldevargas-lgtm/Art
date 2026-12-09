-- Resumo público de cada aluno (nível, ofensiva, dias estudados) pra aparecer no perfil de colegas.
create table if not exists public.mi_perfil_pub (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nivel text,
  ofensiva int default 0,
  vistas int default 0,
  dias jsonb default '[]'::jsonb,
  atualizado timestamptz default now()
);
alter table public.mi_perfil_pub enable row level security;
drop policy if exists "pub leitura" on public.mi_perfil_pub;
create policy "pub leitura" on public.mi_perfil_pub for select to authenticated using (true);
drop policy if exists "pub insere o seu" on public.mi_perfil_pub;
create policy "pub insere o seu" on public.mi_perfil_pub for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "pub atualiza o seu" on public.mi_perfil_pub;
create policy "pub atualiza o seu" on public.mi_perfil_pub for update to authenticated using (auth.uid() = user_id);
