-- Treinar falando: guarda o que cada aluno já treinou, pra valer no celular e no computador. Projeto dos MEMBROS.
-- Só cria uma tabela nova. Não apaga nem muda nada que já existe. Pode rodar mais de uma vez.
-- Sem esta tabela o treino funciona igual, mas a memória fica só no aparelho do aluno.
create table if not exists public.mi_fala (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,   -- { "frase": [caixa, dia_em_que_volta, mudou_em, nota, ingles, portugues], ... }
  updated_at timestamptz not null default now()
);
alter table public.mi_fala enable row level security;
drop policy if exists mi_fala_ler on public.mi_fala;
create policy mi_fala_ler on public.mi_fala for select to authenticated using (user_id = auth.uid() or public.sou_admin());
drop policy if exists mi_fala_criar on public.mi_fala;
create policy mi_fala_criar on public.mi_fala for insert to authenticated with check (user_id = auth.uid());
drop policy if exists mi_fala_mudar on public.mi_fala;
create policy mi_fala_mudar on public.mi_fala for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
select 'ok' as pronto;
