-- ÁREA NOVA · CHAT (29/12): conversa entre quem está no Programa (Inteligente e Gênio) e o Gediel. Projeto dos MEMBROS (metodo-inteligente).
-- SÓ CRIA o que não existe: 3 tabelas, funções, a pasta privada "chat" e as regras dela. Se algo já existir, para sozinho. Não muda nem apaga nada da área atual.
-- Quem está na conversa é o único que lê as mensagens e as fotos. Nem o painel do administrador lê.
-- Ninguém grava direto na tabela: tudo passa pelas funções, que conferem plano, bloqueio e dono antes.
begin;
do $$
begin
  if to_regclass('public.mi_chat') is not null or to_regclass('public.mi_chat_bloqueios') is not null or to_regclass('public.mi_chat_gosto') is not null then raise exception 'O chat já existe. Parei sem criar nada.'; end if;
  if exists (select 1 from storage.buckets where id = 'chat') then raise exception 'A pasta chat já existe. Parei sem criar nada.'; end if;
  if to_regprocedure('public.professor_id()') is null then raise exception 'Falta professor_id (RODAR-23). Parei sem criar nada.'; end if;
end $$;

-- 1) TABELAS
create table public.mi_chat (
  id bigint generated always as identity primary key,
  de uuid not null references auth.users(id) on delete cascade,
  para uuid not null references auth.users(id) on delete cascade,
  sala text generated always as (least(de::text, para::text) || '_' || greatest(de::text, para::text)) stored,   -- a mesma conversa pros dois lados, e o nome da pasta das fotos
  tipo text not null check (tipo in ('texto', 'gif', 'img')),
  texto text check (char_length(texto) <= 2000),
  midia text check (char_length(midia) <= 200),      -- gif: o nome dele na biblioteca; img: o caminho na pasta privada
  prop real check (prop between 0.2 and 5),          -- altura dividida pela largura: o balão já nasce do tamanho certo
  responde bigint references public.mi_chat(id) on delete set null,
  reacoes jsonb not null default '{}'::jsonb,        -- { quem: emoji }, uma por pessoa
  lido_em timestamptz,
  apagada_em timestamptz,
  criado_em timestamptz not null default now(),
  mudou_em timestamptz not null default now(),
  check (de <> para),
  check (apagada_em is not null or (tipo = 'texto' and btrim(coalesce(texto, '')) <> '') or (tipo <> 'texto' and midia is not null))
);
create index mi_chat_sala on public.mi_chat (sala, id desc);
create index mi_chat_mudou on public.mi_chat (sala, mudou_em);
create index mi_chat_de on public.mi_chat (de, id desc);
create index mi_chat_para on public.mi_chat (para, id desc);
create index mi_chat_novas on public.mi_chat (para) where lido_em is null and apagada_em is null;
create index mi_chat_resp on public.mi_chat (responde) where responde is not null;

create table public.mi_chat_bloqueios (
  de uuid not null references auth.users(id) on delete cascade,
  quem uuid not null references auth.users(id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (de, quem), check (de <> quem)
);
create index mi_chat_bloqueios_quem on public.mi_chat_bloqueios (quem);

create table public.mi_chat_gosto (                  -- fundo e cor dos balões, iguais no celular e no computador
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb check (pg_column_size(dados) < 2000)
);

alter table public.mi_chat enable row level security;
alter table public.mi_chat_bloqueios enable row level security;
alter table public.mi_chat_gosto enable row level security;
revoke all on public.mi_chat, public.mi_chat_bloqueios, public.mi_chat_gosto from public, anon, authenticated;
grant select on public.mi_chat, public.mi_chat_bloqueios to authenticated;
grant select, insert, update on public.mi_chat_gosto to authenticated;
create policy mi_chat_ler on public.mi_chat for select to authenticated using ((select auth.uid()) in (de, para));
create policy mi_chat_bloqueios_ler on public.mi_chat_bloqueios for select to authenticated using (de = (select auth.uid()));
create policy mi_chat_gosto_ler on public.mi_chat_gosto for select to authenticated using (user_id = (select auth.uid()));
create policy mi_chat_gosto_criar on public.mi_chat_gosto for insert to authenticated with check (user_id = (select auth.uid()));
create policy mi_chat_gosto_mudar on public.mi_chat_gosto for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- 2) QUEM PARTICIPA: o Gediel e quem tem compra ou liberação de Inteligente ou Gênio valendo hoje, com a mesma lista e o mesmo prazo que a área usa.
-- Fica fora: Grátis, Mission, Instituição e quem só tem a lista ou o produto da Maratona.
-- Uso interno: ninguém logado chama direto.
create function public.chat_participa(u uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select u is not null and (u = public.professor_id() or exists (
    select 1
    from auth.users x
    join public.compras c on lower(c.email) = lower(x.email)
    cross join lateral (select coalesce((select a.dados from public.acesso a where a.id = 'cfg'), '{}'::jsonb) d) k
    where x.id = u
      and exists (select 1 from jsonb_array_elements_text(coalesce(k.d->'programa', '[]'::jsonb) || '["Plano Inteligente","Plano Gênio"]'::jsonb) t where t <> '' and position(lower(t) in lower(coalesce(c.produto, ''))) > 0)
      and not exists (select 1 from jsonb_array_elements_text(coalesce(k.d->'validade'->'maratonaTrechos', '[]'::jsonb)) t where t <> '' and position(lower(t) in lower(coalesce(c.produto, ''))) > 0)
      and (c.pedido like 'manual-%' or c.created_at is null or c.created_at + make_interval(months => coalesce((k.d->'validade'->>'programaMeses')::int, 6)) > now())))
$$;
revoke all on function public.chat_participa(uuid) from public, anon, authenticated;

-- eu posso escrever pra esta pessoa agora? (os dois no Programa e ninguém bloqueou ninguém)
create function public.chat_pode(outro uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and outro is not null and outro <> (select auth.uid())
    and public.chat_participa((select auth.uid())) and public.chat_participa(outro)
    and not exists (select 1 from public.mi_chat_bloqueios b where (b.de = (select auth.uid()) and b.quem = outro) or (b.de = outro and b.quem = (select auth.uid())))
$$;

-- 3) O QUE A TELA PEDE
create function public.chat_estado() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('pode', public.chat_participa((select auth.uid())),
    'novas', (select count(*) from public.mi_chat m where m.para = (select auth.uid()) and m.lido_em is null and m.apagada_em is null
              and not exists (select 1 from public.mi_chat_bloqueios b where b.de = m.para and b.quem = m.de)))
$$;

-- pessoas: só nome e se é o professor. Nunca e-mail nem telefone. Quem já conversou comigo aparece mesmo depois de sair do Programa, com pode = false.
create function public.chat_pessoas() returns table (user_id uuid, nome text, plano text, prof boolean, pode boolean) language plpgsql stable security definer set search_path = '' as $$
declare eu uuid := auth.uid(); pr uuid := public.professor_id();
begin
  if not public.chat_participa(eu) then return; end if;
  return query
    select u.id,
      coalesce(nullif(btrim(p.nome), ''), nullif(btrim(u.raw_user_meta_data->>'full_name'), ''), nullif(btrim(u.raw_user_meta_data->>'name'), ''), 'Aluno'),
      p.plano, u.id = pr, z.pode
    from auth.users u left join public.mi_perfis p on p.user_id = u.id
    cross join lateral (select public.chat_participa(u.id) as pode) z
    where u.id <> eu and (z.pode or exists (select 1 from public.mi_chat m where (m.de = eu and m.para = u.id) or (m.para = eu and m.de = u.id)))
    order by 2 limit 1000;
end $$;

-- lista de conversas: a última mensagem de cada uma e quantas faltam ler
create function public.chat_lista() returns table (com uuid, id bigint, minha boolean, tipo text, texto text, criado_em timestamptz, lido_em timestamptz, apagada boolean, novas bigint) language sql stable security definer set search_path = '' as $$
  with m as (select case when x.de = (select auth.uid()) then x.para else x.de end com, x.* from public.mi_chat x where x.de = (select auth.uid()) or x.para = (select auth.uid()))
  select distinct on (m.com) m.com, m.id, m.de = (select auth.uid()), m.tipo, left(m.texto, 90), m.criado_em, m.lido_em, m.apagada_em is not null,
    (select count(*) from public.mi_chat n where n.de = m.com and n.para = (select auth.uid()) and n.lido_em is null and n.apagada_em is null)
  from m order by m.com, m.id desc
$$;

create function public.chat_mandar(p_para uuid, p_tipo text, p_texto text default null, p_midia text default null, p_prop real default null, p_responde bigint default null) returns public.mi_chat language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); s text; r public.mi_chat;
begin
  if eu is null then raise exception 'sem login'; end if;
  if not public.chat_participa(eu) then raise exception 'chat_plano'; end if;
  if not public.chat_pode(p_para) then raise exception 'chat_nao_pode'; end if;
  if (select count(*) from public.mi_chat where de = eu and criado_em > now() - interval '1 minute') >= 40 then raise exception 'chat_rapido'; end if;   -- freio contra enxurrada
  s := least(eu::text, p_para::text) || '_' || greatest(eu::text, p_para::text);
  if p_tipo = 'gif' and coalesce(p_midia, '') !~ '^[a-z0-9-]{3,60}$' then raise exception 'chat_midia'; end if;
  if p_tipo = 'img' and (coalesce(p_midia, '') !~ ('^' || s || '/' || eu::text || '/[a-z0-9-]{8,60}\.(webp|jpg)$')
     or not exists (select 1 from storage.objects o where o.bucket_id = 'chat' and o.name = p_midia)) then raise exception 'chat_midia'; end if;
  if p_responde is not null and not exists (select 1 from public.mi_chat where id = p_responde and sala = s) then p_responde := null; end if;
  insert into public.mi_chat (de, para, tipo, texto, midia, prop, responde)
  values (eu, p_para, p_tipo, nullif(btrim(p_texto), ''), case when p_tipo = 'texto' then null else p_midia end, case when p_tipo = 'texto' then null else p_prop end, p_responde) returning * into r;
  return r;
end $$;

create function public.chat_ler(com uuid) returns void language sql security definer set search_path = '' as $$
  update public.mi_chat set lido_em = now(), mudou_em = now() where para = (select auth.uid()) and de = com and lido_em is null
$$;

create function public.chat_reagir(msg bigint, emoji text) returns void language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); m public.mi_chat;
begin
  select * into m from public.mi_chat where id = msg and eu in (de, para) and apagada_em is null for update;
  if not found then raise exception 'chat_nao_pode'; end if;
  if not public.chat_pode(case when m.de = eu then m.para else m.de end) then raise exception 'chat_nao_pode'; end if;
  if char_length(coalesce(emoji, '')) > 16 or emoji ~ '[A-Za-z<>&"]' then raise exception 'chat_midia'; end if;
  update public.mi_chat set mudou_em = now(), reacoes = case when coalesce(emoji, '') = '' then reacoes - eu::text else reacoes || jsonb_build_object(eu::text, emoji) end where id = msg;
end $$;

-- apagar pra todos: só a própria mensagem. Some o texto, a foto e as reações; fica só o aviso de que foi apagada.
create function public.chat_apagar(msg bigint) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.mi_chat set apagada_em = now(), mudou_em = now(), texto = null, midia = null, prop = null, reacoes = '{}'::jsonb, responde = null where id = msg and de = auth.uid() and apagada_em is null;
end $$;

create function public.chat_bloquear(p_quem uuid, p_sim boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or p_quem = auth.uid() then raise exception 'chat_nao_pode'; end if;
  if p_sim then insert into public.mi_chat_bloqueios (de, quem) values (auth.uid(), p_quem) on conflict do nothing;
  else delete from public.mi_chat_bloqueios where de = auth.uid() and quem = p_quem; end if;
end $$;

do $$
declare f text;
begin
  foreach f in array array['chat_pode(uuid)', 'chat_estado()', 'chat_pessoas()', 'chat_lista()', 'chat_mandar(uuid,text,text,text,real,bigint)', 'chat_ler(uuid)', 'chat_reagir(bigint,text)', 'chat_apagar(bigint)', 'chat_bloquear(uuid,boolean)'] loop
    execute format('revoke all on function public.%s from public, anon', f); execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- 4) FOTOS: pasta privada, até 600 KB cada, só imagem. Caminho: a conversa / quem mandou / nome. O fundo escolhido por cada um fica em: o próprio id / fundo-....
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('chat', 'chat', false, 614400, array['image/webp', 'image/jpeg']);
create policy "chat le" on storage.objects for select to authenticated using (
  bucket_id = 'chat' and (select auth.uid())::text = any (string_to_array((storage.foldername(name))[1], '_')));
create policy "chat envia" on storage.objects for insert to authenticated with check (
  bucket_id = 'chat' and case
    when (storage.foldername(name))[1] = (select auth.uid())::text then name ~ '^[0-9a-f-]{36}/fundo-[a-z0-9]{6,20}\.(webp|jpg)$'
    when name ~ '^[0-9a-f-]{36}_[0-9a-f-]{36}/[0-9a-f-]{36}/[a-z0-9-]{8,60}\.(webp|jpg)$' and (storage.foldername(name))[2] = (select auth.uid())::text and (select auth.uid())::text = any (string_to_array((storage.foldername(name))[1], '_'))
      then public.chat_pode((case when split_part((storage.foldername(name))[1], '_', 1) = (select auth.uid())::text then split_part((storage.foldername(name))[1], '_', 2) else split_part((storage.foldername(name))[1], '_', 1) end)::uuid)
    else false end);
create policy "chat apaga a sua" on storage.objects for delete to authenticated using (
  bucket_id = 'chat' and ((storage.foldername(name))[1] = (select auth.uid())::text or ((storage.foldername(name))[2] = (select auth.uid())::text and (select auth.uid())::text = any (string_to_array((storage.foldername(name))[1], '_')))));

-- 5) AO VIVO: a mensagem chega sozinha pra quem pode ler (a regra de leitura acima vale aqui também)
alter publication supabase_realtime add table public.mi_chat;

notify pgrst, 'reload schema';
commit;

-- confere: 3 tabelas com acesso por linha e a pasta privada
select c.relname as tabela, c.relrowsecurity as acesso_por_linha, count(p.polname) as regras from pg_class c left join pg_policy p on p.polrelid = c.oid
where c.oid in ('public.mi_chat'::regclass, 'public.mi_chat_bloqueios'::regclass, 'public.mi_chat_gosto'::regclass) group by 1, 2
union all select 'pasta ' || id, not public, file_size_limit from storage.buckets where id = 'chat' order by 1;

-- Desfazer (apaga as conversas do chat novo; o resto da área não muda). As fotos da pasta "chat" saem antes, pelo painel do Storage:
-- alter publication supabase_realtime drop table public.mi_chat;
-- drop policy "chat le" on storage.objects; drop policy "chat envia" on storage.objects; drop policy "chat apaga a sua" on storage.objects;
-- drop function public.chat_estado(), public.chat_pessoas(), public.chat_lista(), public.chat_mandar(uuid,text,text,text,real,bigint), public.chat_ler(uuid), public.chat_reagir(bigint,text), public.chat_apagar(bigint), public.chat_bloquear(uuid,boolean), public.chat_pode(uuid), public.chat_participa(uuid);
-- drop table public.mi_chat, public.mi_chat_bloqueios, public.mi_chat_gosto;
