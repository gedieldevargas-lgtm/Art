-- 🙏 no mural do EOM. Rode no SQL Editor do Supabase.
create table if not exists public.mi_mural_oracoes (
  post_id uuid not null references public.mi_mural(id) on delete cascade,
  user_id uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.mi_mural_oracoes enable row level security;
drop policy if exists "ler oracoes" on public.mi_mural_oracoes;
create policy "ler oracoes" on public.mi_mural_oracoes for select to authenticated using (true);
drop policy if exists "orar" on public.mi_mural_oracoes;
create policy "orar" on public.mi_mural_oracoes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "desorar" on public.mi_mural_oracoes;
create policy "desorar" on public.mi_mural_oracoes for delete to authenticated using (user_id = auth.uid());
