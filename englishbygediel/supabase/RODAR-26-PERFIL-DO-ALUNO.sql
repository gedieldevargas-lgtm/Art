-- PERFIL DO ALUNO (28/12): profissão, cidade, gostos, objetivos, horário e redes. Projeto dos MEMBROS (metodo-inteligente).
-- SÓ CRIA o que não existe. Se algum nome já existir, para sozinho antes de mexer em algo. Não muda nem apaga nada do que já está no banco.
-- Quem lê: o próprio aluno, o administrador e o professor daquele aluno. Colega não lê.
begin;

do $$
begin
  if to_regclass('public.mi_aluno_perfil') is not null then raise exception 'A tabela mi_aluno_perfil já existe. Parei sem criar nada.'; end if;
  if to_regproc('public.aluno_perfil_apagar') is not null or to_regproc('public.aluno_perfil_professor') is not null or to_regproc('public.aluno_perfil_hora') is not null then raise exception 'Uma das funções já existe. Parei sem criar nada.'; end if;
  if to_regprocedure('public.is_admin()') is null then raise exception 'Não achei a função is_admin. Parei sem criar nada.'; end if;
end $$;

-- 1) A TABELA (uma linha por aluno, tudo opcional; endereço nunca)
create table public.mi_aluno_perfil (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  profissao text check (char_length(btrim(profissao)) between 1 and 80),
  cidade text check (char_length(btrim(cidade)) between 1 and 60),
  uf text check (uf in ('AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO','EX')),   -- EX = fora do Brasil
  gostos text[] not null default '{}' check (cardinality(gostos) <= 20 and octet_length(array_to_string(gostos, ',')) <= 800),
  objetivos text[] not null default '{}' check (cardinality(objetivos) <= 20 and octet_length(array_to_string(objetivos, ',')) <= 800),
  horario text check (horario in ('manha','almoco','tarde','noite','varia')),
  aniversario text check (aniversario ~ '^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$'),   -- MM-DD, sem o ano
  instagram text check (instagram ~ '^[A-Za-z0-9._]{1,30}$'),            -- só o usuário, sem @
  youtube text check (youtube ~ '^(@[^\s/?#<>"'']{1,60}|channel/[A-Za-z0-9_-]{10,40}|(c|user)/[^\s/?#<>"'']{1,60})$'),   -- o que vem depois de youtube.com/
  completo_em timestamptz,                                                -- terminou as telas (o aviso some)
  atualizado_em timestamptz not null default now()
);

create function public.aluno_perfil_hora() returns trigger language plpgsql set search_path = '' as $$ begin new.atualizado_em := now(); return new; end $$;
create trigger mi_aluno_perfil_hora before update on public.mi_aluno_perfil for each row execute function public.aluno_perfil_hora();

-- 2) QUEM É PROFESSOR DESSE ALUNO: usa as regras do RODAR-22 quando ele existir; enquanto não existir, só o administrador lê
create function public.aluno_perfil_professor(p_user uuid) returns boolean language plpgsql stable security definer set search_path = '' as $$
declare r boolean := false;
begin
  if to_regprocedure('public.sou_professor()') is null or to_regprocedure('public.prof_meu_aluno(uuid)') is null then return false; end if;
  execute 'select public.sou_professor() and public.prof_meu_aluno($1)' into r using p_user;
  return coalesce(r, false);
end $$;

alter table public.mi_aluno_perfil enable row level security;
revoke all on public.mi_aluno_perfil from anon, authenticated;
grant select, insert, update on public.mi_aluno_perfil to authenticated;
create policy aluno_perfil_ler on public.mi_aluno_perfil for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.aluno_perfil_professor(user_id));
create policy aluno_perfil_criar on public.mi_aluno_perfil for insert to authenticated with check (user_id = (select auth.uid()));
create policy aluno_perfil_mudar on public.mi_aluno_perfil for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- 3) APAGAR DE VERDADE: o aluno tira um campo (ou todos) daqui e também das respostas antigas do primeiro acesso, que ficavam em três lugares
create function public.aluno_perfil_apagar(p_campos text[]) returns void language plpgsql security definer set search_path = '' as $$
declare
  eu uuid := auth.uid();
  velhos text[];
begin
  if eu is null then raise exception 'sem login'; end if;
  if p_campos is null or not p_campos <@ array['profissao','cidade','gostos','objetivos','horario','aniversario','instagram','youtube'] then raise exception 'campo desconhecido'; end if;
  update public.mi_aluno_perfil set
    profissao = case when 'profissao' = any (p_campos) then null else profissao end,
    cidade = case when 'cidade' = any (p_campos) then null else cidade end,
    uf = case when 'cidade' = any (p_campos) then null else uf end,
    gostos = case when 'gostos' = any (p_campos) then '{}' else gostos end,
    objetivos = case when 'objetivos' = any (p_campos) then '{}' else objetivos end,
    horario = case when 'horario' = any (p_campos) then null else horario end,
    aniversario = case when 'aniversario' = any (p_campos) then null else aniversario end,
    instagram = case when 'instagram' = any (p_campos) then null else instagram end,
    youtube = case when 'youtube' = any (p_campos) then null else youtube end
  where user_id = eu;
  select array_agg(v.k) into velhos from (values ('profissao','prof'), ('cidade','cidade'), ('gostos','gostos'), ('objetivos','obj'), ('aniversario','nasc')) v(c, k) where v.c = any (p_campos);
  if velhos is null then return; end if;
  update auth.users set raw_user_meta_data = jsonb_set(raw_user_meta_data, '{mi,onb}', (raw_user_meta_data #> '{mi,onb}') - velhos)
    where id = eu and jsonb_typeof(raw_user_meta_data #> '{mi,onb}') = 'object';
  if 'cidade' = any (p_campos) then update auth.users set raw_user_meta_data = raw_user_meta_data - 'cidade' where id = eu and raw_user_meta_data ? 'cidade'; end if;
  update public.mi_estado set dados = jsonb_set(dados, '{onb}', (dados -> 'onb') - velhos) where user_id = eu and jsonb_typeof(dados -> 'onb') = 'object';
  update public.mi_estado_hist set dados = jsonb_set(dados, '{onb}', (dados -> 'onb') - velhos) where user_id = eu and jsonb_typeof(dados -> 'onb') = 'object';
end $$;

revoke all on function public.aluno_perfil_apagar(text[]), public.aluno_perfil_professor(uuid), public.aluno_perfil_hora() from public, anon, authenticated;
grant execute on function public.aluno_perfil_apagar(text[]), public.aluno_perfil_professor(uuid) to authenticated;

-- 4) COPIA pra cá o que cada aluno já respondeu no primeiro acesso, pra ninguém responder de novo (a cópia antiga fica como está)
insert into public.mi_aluno_perfil (user_id, profissao, cidade, uf, gostos, objetivos, aniversario)
select x.id, nullif(left(btrim(x.prof), 80), ''),
  nullif(left(btrim(case when x.uf is null then x.cid else regexp_replace(x.cid, '\s*[/,(–-]\s*[A-Za-z]{2}\)?\s*$', '') end), 60), ''), x.uf,
  x.gostos, x.objetivos, case when x.nasc ~ '^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$' then substr(x.nasc, 6, 5) end
from (
  select b.*, (select upper(m[1]) from regexp_match(b.cid, '[/,(–-]\s*([A-Za-z]{2})\)?\s*$') m
      where upper(m[1]) in ('AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO')) as uf
  from (
    select u.id, o.onb ->> 'prof' as prof, coalesce(nullif(btrim(u.raw_user_meta_data ->> 'cidade'), ''), o.onb ->> 'cidade') as cid, o.onb ->> 'nasc' as nasc,
      coalesce((select array_agg(left(g, 40)) from (select g from jsonb_array_elements_text(case when jsonb_typeof(o.onb -> 'gostos') = 'array' then o.onb -> 'gostos' else '[]' end) g limit 12) a), '{}') as gostos,
      coalesce((select array_agg(left(g, 40)) from (select g from jsonb_array_elements_text(case when jsonb_typeof(o.onb -> 'obj') = 'array' then o.onb -> 'obj' else '[]' end) g limit 12) a), '{}') as objetivos
    from auth.users u left join public.mi_estado e on e.user_id = u.id
    cross join lateral (select coalesce(case when jsonb_typeof(u.raw_user_meta_data #> '{mi,onb}') = 'object' then u.raw_user_meta_data #> '{mi,onb}' end, case when jsonb_typeof(e.dados -> 'onb') = 'object' then e.dados -> 'onb' end, '{}') as onb) o
  ) b
) x
where coalesce(btrim(x.prof), '') <> '' or coalesce(btrim(x.cid), '') <> '' or cardinality(x.gostos) > 0 or cardinality(x.objetivos) > 0 or x.nasc ~ '^\d{4}-'
on conflict (user_id) do nothing;

commit;

-- confere (só números, sem dado de ninguém)
select (select count(*) from auth.users) as cadastros, count(*) as com_perfil, count(profissao) as com_profissao, count(cidade) as com_cidade, count(uf) as com_estado,
  count(*) filter (where cardinality(gostos) > 0) as com_gostos, count(*) filter (where cardinality(objetivos) > 0) as com_objetivo, count(aniversario) as com_aniversario,
  (select relrowsecurity from pg_class where oid = 'public.mi_aluno_perfil'::regclass) as acesso_por_linha,
  (select count(*) from pg_policy where polrelid = 'public.mi_aluno_perfil'::regclass) as regras
from public.mi_aluno_perfil;

-- DESFAZER, se precisar (só isto; nada antigo depende):
-- drop table public.mi_aluno_perfil; drop function public.aluno_perfil_apagar(text[]), public.aluno_perfil_professor(uuid), public.aluno_perfil_hora();
