-- RODAR 27 · propostas premium do Gediel (28/12/2026). JÁ RODADO em 28/12/2026 às 13h26, com o sim dele. Rodar de novo para sem mudar nada.
-- Só acrescenta: uma tabela e uma função. Não mexe em nada que já existe. Os meses livres (quantas aulas em cada mês) já cabem no campo dados.
-- Ganho: link curto, a proposta vale em qualquer aparelho e aparece "Abriu" quando o cliente entra.
-- Quem vê: a tabela, só o administrador. Quem não tem login só consegue abrir UMA proposta, sabendo o código de 20 letras dela;
-- não existe jeito de listar as outras. Professor que não é administrador não lê, não cria e não apaga.
-- Desfazer (apaga as propostas guardadas): drop function public.proposta_ver(text); drop table public.propostas;
begin;
do $$ begin
  if to_regclass('public.propostas') is not null then raise exception 'Já existe a tabela propostas. Parei sem criar nada.'; end if;
  if to_regprocedure('public.is_admin()') is null then raise exception 'Não achei a função is_admin. Parei sem criar nada.'; end if;
end $$;

create table public.propostas (
  id text primary key default substr(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 17, 20) check (id ~ '^[0-9a-f]{20}$'),
  dados jsonb not null check (jsonb_typeof(dados) = 'object' and octet_length(dados::text) <= 16000),
  criado_em timestamptz not null default now(),
  visto_em timestamptz
);
alter table public.propostas enable row level security;
revoke all on public.propostas from anon, authenticated;
grant select, delete, insert (dados), update (dados) on public.propostas to authenticated;
create policy propostas_admin on public.propostas for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- o cliente abre pelo código; a primeira visita de quem não é administrador marca "Abriu"
create function public.proposta_ver(p_id text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r jsonb;
begin
  if p_id is null or p_id !~ '^[0-9a-f]{20}$' then return null; end if;
  select dados into r from public.propostas where id = p_id;
  if r is not null and not coalesce(public.is_admin(), false) then update public.propostas set visto_em = now() where id = p_id and visto_em is null; end if;
  return r;
end $$;
revoke all on function public.proposta_ver(text) from public;
grant execute on function public.proposta_ver(text) to anon, authenticated;
commit;
