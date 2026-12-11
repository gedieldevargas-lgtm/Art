-- Progresso do aluno guardado no servidor (dias, ofensiva, aulas vistas, checklist de hoje, plano, nível).
-- A cópia que já existe no cadastro de login de cada aluno é copiada pra cá, então ninguém perde nada.
create table if not exists public.mi_estado (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado timestamptz not null default now()
);
create table if not exists public.mi_estado_hist (      -- cópia diária de segurança (1 por aluno por dia)
  user_id uuid not null references auth.users(id) on delete cascade,
  dia date not null,
  dados jsonb not null default '{}'::jsonb,
  primary key (user_id, dia)
);
alter table public.mi_estado enable row level security;
alter table public.mi_estado_hist enable row level security;

drop policy if exists "estado: o aluno lê o seu" on public.mi_estado;
create policy "estado: o aluno lê o seu" on public.mi_estado for select to authenticated using (auth.uid() = user_id or public.is_admin());
drop policy if exists "estado: o aluno cria o seu" on public.mi_estado;
create policy "estado: o aluno cria o seu" on public.mi_estado for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "estado: o aluno atualiza o seu" on public.mi_estado;
create policy "estado: o aluno atualiza o seu" on public.mi_estado for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "hist: o aluno lê o seu" on public.mi_estado_hist;
create policy "hist: o aluno lê o seu" on public.mi_estado_hist for select to authenticated using (auth.uid() = user_id or public.is_admin());
drop policy if exists "hist: o aluno cria o seu" on public.mi_estado_hist;
create policy "hist: o aluno cria o seu" on public.mi_estado_hist for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "hist: o aluno atualiza o seu" on public.mi_estado_hist;
create policy "hist: o aluno atualiza o seu" on public.mi_estado_hist for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- copia o que já existe no cadastro de cada aluno
insert into public.mi_estado (user_id, dados)
select id, raw_user_meta_data -> 'mi' from auth.users
where raw_user_meta_data ? 'mi' and jsonb_typeof(raw_user_meta_data -> 'mi') = 'object'
on conflict (user_id) do nothing;
insert into public.mi_estado_hist (user_id, dia, dados)
select user_id, current_date, dados from public.mi_estado
on conflict (user_id, dia) do nothing;

-- confere: quantos alunos já têm progresso guardado
select count(*) as alunos_com_progresso from public.mi_estado;
