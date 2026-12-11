-- Conserta alunos que não veem módulos/aulas/capas.
-- Apaga QUALQUER regra antiga (inclusive as que foram criadas à mão) das tabelas mi_modules e mi_lessons
-- e recria só as regras certas: aluno logado lê tudo, só o admin edita.
do $$
declare r record;
begin
  for r in select schemaname, tablename, policyname from pg_policies
           where schemaname = 'public' and tablename in ('mi_modules', 'mi_lessons') loop
    execute format('drop policy if exists %I on %I.%I', r.policyname, r.schemaname, r.tablename);
  end loop;
end $$;

alter table public.mi_modules enable row level security;
alter table public.mi_lessons enable row level security;

create policy "alunos leem modulos" on public.mi_modules for select to authenticated using (true);
create policy "admin edita modulos" on public.mi_modules for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "alunos leem aulas" on public.mi_lessons for select to authenticated using (true);
create policy "admin edita aulas" on public.mi_lessons for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- confere: tem que listar 4 regras
select tablename, policyname, cmd, roles from pg_policies
where schemaname = 'public' and tablename in ('mi_modules', 'mi_lessons') order by tablename, policyname;
