-- ÁREA NOVA (28/12): compromissos do calendário do modo professor. Projeto dos MEMBROS (metodo-inteligente).
-- NÃO RODAR sem o sim do Gediel, e só depois do RODAR-22-PROFESSORES.sql. Só cria uma tabela nova: não apaga nada e não muda o que os alunos veem.
-- As aulas fixas continuam em mi_mentorias (as mesmas que a Central grava). Aqui ficam só os outros compromissos.
begin;

do $$
begin
  if to_regclass('public.prof_agenda') is not null then raise exception 'Já existe prof_agenda. Parei sem criar nada.'; end if;
  if to_regprocedure('public.sou_professor()') is null then raise exception 'Falta rodar o RODAR-22-PROFESSORES.sql antes. Parei sem criar nada.'; end if;
end $$;

create table public.prof_agenda (
  id uuid primary key default gen_random_uuid(),
  professor_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  criado_por uuid not null default auth.uid() references auth.users(id) on delete cascade,
  titulo text not null check (char_length(btrim(titulo)) between 1 and 80),
  dia date not null,                 -- o dia, ou o primeiro dia quando repete
  dias smallint[] check (dias is null or (cardinality(dias) between 1 and 7 and dias <@ array[0,1,2,3,4,5,6]::smallint[])),   -- repete toda semana (0 = domingo)
  inicio time not null,
  fim time not null,
  criado_em timestamptz not null default now(),
  check (fim > inicio)
);
create index prof_agenda_prof on public.prof_agenda (professor_id, dia);
create index prof_agenda_autor on public.prof_agenda (criado_por);
alter table public.prof_agenda enable row level security;
revoke all on public.prof_agenda from anon, authenticated;
grant select, delete on public.prof_agenda to authenticated;
grant insert (professor_id, titulo, dia, dias, inicio, fim) on public.prof_agenda to authenticated;
grant update (titulo, dia, dias, inicio, fim) on public.prof_agenda to authenticated;

-- só o administrador põe, muda e tira compromisso de qualquer professor
create policy agenda_admin on public.prof_agenda for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
-- o professor vê o calendário dele inteiro, e só mexe no que ele mesmo pôs
create policy agenda_ve on public.prof_agenda for select to authenticated using (professor_id = (select auth.uid()) and (select public.sou_professor()));
create policy agenda_poe on public.prof_agenda for insert to authenticated with check (professor_id = (select auth.uid()) and (select public.sou_professor()));
create policy agenda_muda on public.prof_agenda for update to authenticated using (professor_id = (select auth.uid()) and criado_por = (select auth.uid()) and (select public.sou_professor())) with check (professor_id = (select auth.uid()));
create policy agenda_tira on public.prof_agenda for delete to authenticated using (professor_id = (select auth.uid()) and criado_por = (select auth.uid()) and (select public.sou_professor()));
commit;

-- Desfazer:
-- drop table if exists public.prof_agenda;
