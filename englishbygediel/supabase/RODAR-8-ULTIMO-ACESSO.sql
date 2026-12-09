-- Último acesso de cada aluno (alimenta a lista "Alunos sumidos" do professor). Rode no SQL Editor do Supabase.
create table if not exists public.mi_ultimo_acesso (
  user_id uuid primary key default auth.uid(),
  email   text,
  nome    text,
  ultimo  timestamptz not null default now()
);
alter table public.mi_ultimo_acesso enable row level security;
drop policy if exists "aluno grava o proprio acesso" on public.mi_ultimo_acesso;
create policy "aluno grava o proprio acesso" on public.mi_ultimo_acesso for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "aluno atualiza o proprio acesso" on public.mi_ultimo_acesso;
create policy "aluno atualiza o proprio acesso" on public.mi_ultimo_acesso for update to authenticated using (user_id = auth.uid());
drop policy if exists "admin le acessos" on public.mi_ultimo_acesso;
create policy "admin le acessos" on public.mi_ultimo_acesso for select to authenticated using (public.is_admin());
