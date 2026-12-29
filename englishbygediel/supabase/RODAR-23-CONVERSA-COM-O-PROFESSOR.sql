-- Área nova: o professor (Gediel) conversa direto com qualquer aluno, sem pedido de colega nem aceite.
-- Só ACRESCENTA: uma função e uma regra. Não muda nem apaga nada que já existe, e a área atual não usa estas tabelas.
-- As conversas entre alunos continuam como estão: só entre colegas aceitos, e só as duas pessoas leem.
-- Rode no SQL Editor dos membros. Pode rodar mais de uma vez.
create or replace function public.professor_id() returns uuid
language sql stable security definer set search_path = '' as $$
  select u.id from auth.users u where lower(u.email) = 'gedieldevargas@gmail.com' limit 1
$$;
revoke all on function public.professor_id() from public, anon;
grant execute on function public.professor_id() to authenticated;

drop policy if exists mi_conversas_professor on public.mi_conversas;
create policy mi_conversas_professor on public.mi_conversas for insert to authenticated with check (
  de = (select auth.uid()) and lido_em is null
  and (select public.professor_id()) in (de, para));

-- Desfazer:
-- drop policy if exists mi_conversas_professor on public.mi_conversas;
-- drop function if exists public.professor_id();
