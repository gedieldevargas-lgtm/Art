-- Correções achadas na auditoria de UX/conversão do Hub (projeto englishbygediel, iwivldvubmsqyzkkdxoy).
-- Cole tudo no Supabase: SQL Editor → New query → Run. Pode rodar de novo sem problema.

-- 1) hub_eventos: os tipos 'lead' (contato capturado), 'captador' (chat de aplicação abriu) e
--    'loja' (clique na lojinha de e-books) foram adicionados no código do Hub, mas a constraint
--    da tabela nunca foi atualizada — o Supabase rejeitava esses 3 tipos com 23514 "violates
--    check constraint hub_eventos_tipo_check". Como os eventos vão em lote (até 60 por POST),
--    um único evento rejeitado derrubava o lote inteiro, inclusive os eventos válidos do lado.
alter table public.hub_eventos drop constraint if exists hub_eventos_tipo_check;
alter table public.hub_eventos add constraint hub_eventos_tipo_check
  check (tipo in ('clique','visto','ficha','modo','link','login','chat','tempo','secao','lead','captador','loja'));

-- 2) hub_leads: a tabela que recebe o contato da folha "Antes de ligar" (nome + WhatsApp, a porta
--    de entrada de todos os modos) nunca chegou a existir neste projeto — o Supabase respondia
--    404 "Could not find the table 'public.hub_leads' in the schema cache". O bloco abaixo é o
--    mesmo de funil-etapa-a.sql; roda de novo aqui só pra garantir que ficou criado.
create table if not exists public.hub_leads (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  visitante    uuid,
  sessao       uuid,
  modo         text check (char_length(modo) <= 40),
  nome         text check (char_length(nome) <= 160),
  whatsapp     text check (char_length(whatsapp) <= 40),
  origem       text check (char_length(origem) <= 60),
  pagina       text check (char_length(pagina) <= 300),
  utm_source   text check (char_length(utm_source) <= 120),
  utm_campaign text check (char_length(utm_campaign) <= 160)
);
create index if not exists hub_leads_data_idx on public.hub_leads (created_at);
alter table public.hub_leads enable row level security;
drop policy if exists "site grava hub_leads" on public.hub_leads;
create policy "site grava hub_leads" on public.hub_leads for insert to anon, authenticated with check (true);
drop policy if exists "admin le hub_leads" on public.hub_leads;
create policy "admin le hub_leads" on public.hub_leads for select to authenticated using (public.is_admin());
drop policy if exists "admin apaga hub_leads" on public.hub_leads;
create policy "admin apaga hub_leads" on public.hub_leads for delete to authenticated using (public.is_admin());

-- depois de rodar, force o PostgREST a esquecer o cache antigo (resolve o 404 mesmo se a tabela já existisse):
notify pgrst, 'reload schema';
