-- Palavras que cada aluno já sabe (Flashcards e jogos). Projeto dos MEMBROS. Cole no SQL Editor e clique Run. Pode rodar mais de uma vez.
-- Sem esta tabela os jogos funcionam igual, mas o progresso fica só no aparelho do aluno.
create table if not exists public.mi_vocab (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,   -- { "palavra": [caixa, dia_em_que_volta, mudou_em], ... }
  updated_at timestamptz not null default now()
);
alter table public.mi_vocab enable row level security;
drop policy if exists mi_vocab_ler on public.mi_vocab;
create policy mi_vocab_ler on public.mi_vocab for select to authenticated using (user_id = auth.uid() or public.sou_admin());
drop policy if exists mi_vocab_criar on public.mi_vocab;
create policy mi_vocab_criar on public.mi_vocab for insert to authenticated with check (user_id = auth.uid());
drop policy if exists mi_vocab_mudar on public.mi_vocab;
create policy mi_vocab_mudar on public.mi_vocab for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
