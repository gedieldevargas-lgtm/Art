-- ÁREA NOVA (28/12): liga o e-mail da mentoria à conta do aluno, pra foto, plano e ficha aparecerem no modo professor.
-- Projeto dos MEMBROS (metodo-inteligente). Rodar só com o sim do Gediel. Não depende do RODAR-22.
-- Só cria uma função de leitura: não muda tabela, não apaga nada, não muda o que os alunos veem.
-- Devolve id e e-mail das contas SÓ pra quem é administrador (a mesma lista que o Modo administrador já mostra). Qualquer outro login recebe zero linhas.
begin;
do $$
begin
  if to_regprocedure('public.sou_admin()') is null then raise exception 'Falta a função sou_admin. Parei sem criar nada.'; end if;
  if to_regprocedure('public.adm_contas()') is not null then raise exception 'Já existe adm_contas. Parei sem criar nada.'; end if;
end $$;

create function public.adm_contas() returns table (id uuid, email text)
language sql stable security definer set search_path = '' as $$
  select u.id, lower(u.email::text) from auth.users u where u.email is not null and (select public.sou_admin());
$$;
revoke all on function public.adm_contas() from public, anon;
grant execute on function public.adm_contas() to authenticated;
notify pgrst, 'reload schema';
commit;

-- desfazer: drop function public.adm_contas();
