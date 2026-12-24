-- ÁREA NOVA (24/12): conversas entre colegas, colegas, horas de uso e memória do Treinar falando. Projeto dos MEMBROS (metodo-inteligente).
-- SÓ CRIA o que não existe. Se qualquer nome já existir, para sozinho antes de mexer em algo. Não apaga nem muda nada da área atual.
begin;

do $$
declare t text;
begin
  foreach t in array array['mi_colegas','mi_conversas','mi_uso','mi_fala'] loop
    if to_regclass('public.' || t) is not null then raise exception 'A tabela % já existe. Parei sem criar nada.', t; end if;
  end loop;
  if to_regproc('public.mi_uso_somar') is not null then raise exception 'A função mi_uso_somar já existe. Parei sem criar nada.'; end if;
  if to_regprocedure('public.is_admin()') is null then raise exception 'Não achei a função is_admin. Parei sem criar nada.'; end if;
end $$;

-- 1) COLEGAS: "de" pede, "para" aceita. Uma linha por dupla.
create table public.mi_colegas (
  id bigint generated always as identity primary key,
  de uuid not null default auth.uid() references auth.users(id) on delete cascade,
  para uuid not null references auth.users(id) on delete cascade,
  aceito_em timestamptz,
  criado_em timestamptz not null default now(),
  check (de <> para)
);
create unique index mi_colegas_dupla on public.mi_colegas (least(de, para), greatest(de, para));
create index mi_colegas_de on public.mi_colegas (de);
create index mi_colegas_para on public.mi_colegas (para);
alter table public.mi_colegas enable row level security;
revoke all on public.mi_colegas from anon, authenticated;
grant select, delete on public.mi_colegas to authenticated;
grant insert (para) on public.mi_colegas to authenticated;          -- "de" é sempre quem está logado
grant update (aceito_em) on public.mi_colegas to authenticated;     -- só dá pra aceitar, não pra trocar a dupla
-- pedido só a dupla vê; colega aceito aparece no perfil, então quem está logado vê
create policy mi_colegas_ler on public.mi_colegas for select to authenticated using (aceito_em is not null or (select auth.uid()) in (de, para));
create policy mi_colegas_pedir on public.mi_colegas for insert to authenticated with check (de = (select auth.uid()) and aceito_em is null);
create policy mi_colegas_aceitar on public.mi_colegas for update to authenticated using (para = (select auth.uid())) with check (para = (select auth.uid()));
create policy mi_colegas_desfazer on public.mi_colegas for delete to authenticated using ((select auth.uid()) in (de, para));

-- 2) CONVERSAS: só entre colegas aceitos, e só as duas pessoas leem.
create table public.mi_conversas (
  id bigint generated always as identity primary key,
  de uuid not null default auth.uid() references auth.users(id) on delete cascade,
  para uuid not null references auth.users(id) on delete cascade,
  texto text not null check (char_length(btrim(texto)) between 1 and 2000),
  lido_em timestamptz,
  criado_em timestamptz not null default now(),
  check (de <> para)
);
create index mi_conversas_de on public.mi_conversas (de, para, id desc);
create index mi_conversas_para on public.mi_conversas (para, de, id desc);
create index mi_conversas_novas on public.mi_conversas (para) where lido_em is null;
alter table public.mi_conversas enable row level security;
revoke all on public.mi_conversas from anon, authenticated;
grant select, delete on public.mi_conversas to authenticated;
grant insert (para, texto) on public.mi_conversas to authenticated;
grant update (lido_em) on public.mi_conversas to authenticated;
create policy mi_conversas_ler on public.mi_conversas for select to authenticated using ((select auth.uid()) in (de, para));
create policy mi_conversas_mandar on public.mi_conversas for insert to authenticated with check (
  de = (select auth.uid()) and lido_em is null and exists (
    select 1 from public.mi_colegas c where c.aceito_em is not null
      and ((c.de = mi_conversas.de and c.para = mi_conversas.para) or (c.de = mi_conversas.para and c.para = mi_conversas.de))));
create policy mi_conversas_marcar_lida on public.mi_conversas for update to authenticated using (para = (select auth.uid())) with check (para = (select auth.uid()));
create policy mi_conversas_apagar_a_sua on public.mi_conversas for delete to authenticated using (de = (select auth.uid()));

-- 3) HORAS DE USO: quem soma é a função, no ritmo do relógio (dois aparelhos abertos não contam em dobro). O aluno só lê.
create table public.mi_uso (
  user_id uuid not null references auth.users(id) on delete cascade,
  dia date not null,
  segundos integer not null default 0 check (segundos between 0 and 86400),
  visto_em timestamptz not null default now(),
  primary key (user_id, dia)
);
alter table public.mi_uso enable row level security;
revoke all on public.mi_uso from anon, authenticated;
grant select on public.mi_uso to authenticated;
create policy mi_uso_ler on public.mi_uso for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
create function public.mi_uso_somar(seg integer) returns integer language plpgsql security definer set search_path = '' as $f$
declare eu uuid := auth.uid(); s integer := least(greatest(coalesce(seg, 0), 0), 120); total integer;
begin
  if eu is null then raise exception 'sem login'; end if;
  insert into public.mi_uso as u (user_id, dia, segundos) values (eu, (now() at time zone 'America/Sao_Paulo')::date, s)
  on conflict (user_id, dia) do update set
    segundos = least(86400, u.segundos + least(s, greatest(0, floor(extract(epoch from now() - u.visto_em))::integer))), visto_em = now()
  returning segundos into total;
  return total;
end $f$;
revoke all on function public.mi_uso_somar(integer) from public, anon;
grant execute on function public.mi_uso_somar(integer) to authenticated;

-- 4) TREINAR FALANDO: a memória do treino, igual no celular e no computador.
create table public.mi_fala (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,   -- { "frase": [caixa, dia_em_que_volta, mudou_em, nota, ingles, portugues], ... }
  updated_at timestamptz not null default now()
);
alter table public.mi_fala enable row level security;
revoke all on public.mi_fala from anon, authenticated;
grant select, insert, update on public.mi_fala to authenticated;
create policy mi_fala_ler on public.mi_fala for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy mi_fala_criar on public.mi_fala for insert to authenticated with check (user_id = (select auth.uid()));
create policy mi_fala_mudar on public.mi_fala for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

commit;

-- confere: 4 tabelas, todas com acesso por linha ligado
select c.relname as tabela, c.relrowsecurity as acesso_por_linha, count(p.polname) as regras
from pg_class c left join pg_policy p on p.polrelid = c.oid
where c.oid in ('public.mi_colegas'::regclass, 'public.mi_conversas'::regclass, 'public.mi_uso'::regclass, 'public.mi_fala'::regclass)
group by 1, 2 order by 1;
