-- ÁREA NOVA (28/12): quantos mentorados o Gediel tem hoje, pro perfil de professor (público pra quem está logado).
-- Projeto dos MEMBROS (metodo-inteligente). Só CRIA uma função de leitura: não muda tabela, regra nem dado.
-- Devolve UM NÚMERO. Nome, e-mail e lista de mentorados não saem por aqui.
-- Regra: conta PESSOAS com mentoria ativa. Individual = 1; casal = 2; turma = cada e-mail cadastrado nela.
--   Quem aparece em dois cadastros conta uma vez (mesmo e-mail, mesmo nome, ou cadastros que o professor juntou no Modo professor).
--   Lives fixas não contam. Mentoria de outro professor também não (a coluna professor_id pode ainda não existir).
begin;
do $$ begin
  if to_regprocedure('public.professor_id()') is null then raise exception 'Falta a função professor_id. Parei sem criar nada.'; end if;
  if to_regprocedure('public.mentorados_ativos()') is not null then raise exception 'Já existe mentorados_ativos. Parei sem criar nada.'; end if;
end $$;

create function public.mentorados_ativos() returns integer
language sql stable security definer set search_path = '' as $$
  with par as (select case when jsonb_typeof(u.raw_user_meta_data->'nv_par'->'j') = 'object' then u.raw_user_meta_data->'nv_par'->'j' else '{}'::jsonb end j
                 from auth.users u where u.id = public.professor_id()),
  at as (select m.id::text id, m.tipo, m.nome, array(select lower(btrim(e)) from unnest(m.emails) e where btrim(e) <> '') em
           from public.mi_mentorias m
          where m.ativo and m.live_id is null and coalesce(to_jsonb(m)->>'professor_id', public.professor_id()::text) is not distinct from public.professor_id()::text),
  -- cadastro que foi juntado a outro ainda ativo não conta de novo
  a as (select * from at where not exists (select 1 from par, jsonb_each_text(par.j) x join at z on z.id = x.value where x.key = at.id and z.tipo = at.tipo)),
  cas as (select a.id, a.em, n.parte, translate(lower(btrim(n.parte)), 'áàâãäéèêëíìîïóòôõöúùûüç', 'aaaaaeeeeiiiiooooouuuuc') nome, count(*) over (partition by a.id) q
            from a, regexp_split_to_table(a.nome, '\s+(?:&|e|\+)\s+', 'i') n(parte) where a.tipo = 'casal' and btrim(n.parte) <> ''),
  ind as (select a.id, a.em, translate(lower(btrim(a.nome)), 'áàâãäéèêëíìîïóòôõöúùûüç', 'aaaaaeeeeiiiiooooouuuuc') nome from a where a.tipo = 'particular'),
  ind2 as (select * from ind i where not exists (select 1 from ind o where o.id < i.id and (o.nome = i.nome or o.em && i.em))
             and not exists (select 1 from cas c where c.nome = i.nome or c.em && i.em)),
  tur as (select distinct e from a, unnest(a.em) e where a.tipo = 'turma'
             and not exists (select 1 from a o where o.tipo <> 'turma' and e = any (o.em)))
  select ((select count(*) from ind2) + (select count(distinct nome) from cas) + (select count(distinct id) from cas where q = 1) + (select count(*) from tur))::int
   where auth.uid() is not null;
$$;
revoke all on function public.mentorados_ativos() from public, anon;
grant execute on function public.mentorados_ativos() to authenticated;
notify pgrst, 'reload schema';
commit;

-- desfazer: drop function public.mentorados_ativos();
