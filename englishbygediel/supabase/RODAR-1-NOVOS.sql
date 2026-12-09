-- PARTE 1 (rode primeiro) — comunidade, foto, mural, maratona, GIF/perfil. Projeto MEMBROS (jzdxcefnlwjgimymgsux). Pode rodar mais de uma vez.

-- ═══════ feed-foto.sql ═══════
-- FEED DA COMUNIDADE + FOTO DE PERFIL OBRIGATÓRIA
-- Rode UMA vez no Supabase → SQL Editor → New query → cole tudo → Run.
-- (Precisa da função public.is_admin() — já existe se você rodou o COLE-NO-SUPABASE.sql.)

-- 1) PERFIS (foto de cada aluno) ------------------------------------------------
create table if not exists public.mi_perfis (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nome text,
  foto text,                       -- foto 320x320 já comprimida (data URL)
  status text not null default 'ok',  -- ok | pendente (detector indisponível) | rejeitada
  motivo text,
  atualizado timestamptz default now()
);
alter table public.mi_perfis enable row level security;
drop policy if exists "perfis leitura" on public.mi_perfis;
create policy "perfis leitura" on public.mi_perfis for select to authenticated using (true);
drop policy if exists "perfis insere o seu" on public.mi_perfis;
create policy "perfis insere o seu" on public.mi_perfis for insert to authenticated
  with check (user_id = auth.uid() and status in ('ok','pendente'));
drop policy if exists "perfis atualiza o seu" on public.mi_perfis;
create policy "perfis atualiza o seu" on public.mi_perfis for update to authenticated
  using (user_id = auth.uid() and status <> 'rejeitada') with check (user_id = auth.uid() and status in ('ok','pendente'));
-- aluno reprovado: só troca a foto (volta para ok/pendente); a reprovação em si é do admin
drop policy if exists "perfis aluno refaz" on public.mi_perfis;
create policy "perfis aluno refaz" on public.mi_perfis for update to authenticated
  using (user_id = auth.uid() and status = 'rejeitada') with check (user_id = auth.uid() and status in ('ok','pendente'));
drop policy if exists "perfis admin" on public.mi_perfis;
create policy "perfis admin" on public.mi_perfis for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 2) FEED -----------------------------------------------------------------------
create table if not exists public.mi_feed_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nome text,
  texto text check (char_length(texto) <= 600),
  midia_url text,
  midia_tipo text check (midia_tipo in ('imagem','video','youtube')),
  criado timestamptz default now()
);
create index if not exists mi_feed_posts_criado on public.mi_feed_posts (criado desc);
alter table public.mi_feed_posts enable row level security;
drop policy if exists "feed le" on public.mi_feed_posts;
create policy "feed le" on public.mi_feed_posts for select to authenticated using (true);
drop policy if exists "feed posta" on public.mi_feed_posts;
create policy "feed posta" on public.mi_feed_posts for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "feed apaga" on public.mi_feed_posts;
create policy "feed apaga" on public.mi_feed_posts for delete to authenticated using (user_id = auth.uid() or public.is_admin());

create table if not exists public.mi_feed_likes (
  post_id uuid not null references public.mi_feed_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (post_id, user_id)
);
alter table public.mi_feed_likes enable row level security;
drop policy if exists "likes le" on public.mi_feed_likes;
create policy "likes le" on public.mi_feed_likes for select to authenticated using (true);
drop policy if exists "likes cria" on public.mi_feed_likes;
create policy "likes cria" on public.mi_feed_likes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "likes tira" on public.mi_feed_likes;
create policy "likes tira" on public.mi_feed_likes for delete to authenticated using (user_id = auth.uid());

-- 3) PASTA DE FOTOS E VÍDEOS DO FEED (pública para ler, cada um envia na sua pasta) ---------
insert into storage.buckets (id, name, public, file_size_limit)
values ('feed', 'feed', true, 31457280)       -- 30 MB por arquivo
on conflict (id) do update set public = true, file_size_limit = 31457280;
drop policy if exists "feed envia" on storage.objects;
create policy "feed envia" on storage.objects for insert to authenticated
  with check (bucket_id = 'feed' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "feed apaga arquivo" on storage.objects;
create policy "feed apaga arquivo" on storage.objects for delete to authenticated
  using (bucket_id = 'feed' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ═══════ mural-eom.sql ═══════
-- MURAL do English on Mission (recados: testemunhos, pedidos de oração, avisos). Só assinantes leem e escrevem. Pode rodar mais de uma vez.
create or replace function public.mural_acesso() returns boolean language sql stable security definer set search_path=public as
$$ select public.sou_admin() or public.tenho_tudo() or exists(
     select 1 from acesso a, jsonb_array_elements_text(coalesce(a.dados->'programa','[]'::jsonb)) t
     where a.id='cfg' and public.comprei(t)) or exists(
     select 1 from acesso a, jsonb_array_elements_text(coalesce(a.dados->'eom','["English on Mission"]'::jsonb)) t
     where a.id='cfg' and public.comprei(t)) or public.comprei('English on Mission') $$;

create table if not exists public.mi_mural (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.mi_mural(id) on delete cascade,   -- null = recado · preenchido = comentário
  user_id uuid not null default auth.uid(),
  user_name text,
  selo text not null default 'assinante',                             -- 'assinante' (verificado dourado) ou 'prof' (Gediel)
  body text not null check (char_length(body) between 1 and 1500),
  created_at timestamptz not null default now()
);
alter table public.mi_mural add column if not exists tipo text not null default 'recado';      -- recado | testemunho | oracao
alter table public.mi_mural add column if not exists imagem text;                              -- foto (data URL reduzida)
alter table public.mi_mural add column if not exists status text not null default 'ok';        -- ok | pendente (foto espera o Gediel aprovar)
create index if not exists mi_mural_ix on public.mi_mural(parent_id, created_at desc);

-- filtro de palavrão e ofensa (português e inglês). Ignora acento, maiúscula, letra repetida e troca de letra por número.
create or replace function public.mural_limpo(t text) returns boolean language sql immutable as $f$
  select not (regexp_replace(translate(lower(coalesce(t,'')),'áàâãäéèêëíìîïóòôõöúùûüçñ@$013457','aaaaaeeeeiiiiooooouuuucnasoieast'),'(.)\1+','\1','g') ~* '\m(arombada|arombado|ashole|babaca|bastard|bicha|bitch|bosta|buceta|cacete|carai|caralho|corna|corno|cretina|cretino|crioulo|cunt|cuzao|desgraca|desgracado|dick|dumbas|energumeno|escrota|escroto|estupida|estupido|fagot|fdp|foda|fodase|foder|fodido|fuck|fucked|fucker|fucking|idiot|idiota|imbecil|inutil|lixo|merda|miseravel|moron|nazista|niga|niger|nojenta|nojento|otaria|otario|piranha|piroca|pora|pqp|prostituta|punheta|pusy|puta|putaria|putinha|puto|retard|retardada|retardado|retarded|safada|safado|sapatao|shit|shity|slut|stfu|stupid|vagabunda|vagabundo|viadinho|viado|vsf|vtmnc|vtnc|whore|wtf|xoxota)(s|es)?\M')
$f$;

-- o selo, o dono e o status vêm do servidor (ninguém se passa por outro; foto só aparece depois de aprovada)
create or replace function public.mural_before() returns trigger language plpgsql security definer set search_path=public as $$
declare adm boolean := public.sou_admin();
begin
  if not public.mural_limpo(new.body) then raise exception 'Esse recado tem palavras que não combinam com a nossa comunidade.' using errcode='P0001'; end if;
  new.user_id:=auth.uid();
  new.selo:=case when adm then 'prof' else 'assinante' end;
  new.status:=case when new.imagem is not null and not adm then 'pendente' else 'ok' end;
  if new.imagem is not null and char_length(new.imagem)>400000 then raise exception 'Foto grande demais.' using errcode='P0001'; end if;
  return new;
end $$;
drop trigger if exists mural_before on public.mi_mural;
create trigger mural_before before insert on public.mi_mural for each row execute function public.mural_before();

alter table public.mi_mural enable row level security;
drop policy if exists mural_ler on public.mi_mural;
create policy mural_ler on public.mi_mural for select to authenticated using (public.mural_acesso() and (status='ok' or user_id=auth.uid() or public.sou_admin()));
drop policy if exists mural_escrever on public.mi_mural;
create policy mural_escrever on public.mi_mural for insert to authenticated with check (public.mural_acesso());
drop policy if exists mural_aprovar on public.mi_mural;
create policy mural_aprovar on public.mi_mural for update to authenticated using (public.sou_admin()) with check (public.sou_admin());
drop policy if exists mural_apagar on public.mi_mural;
create policy mural_apagar on public.mi_mural for delete to authenticated using (user_id=auth.uid() or public.sou_admin());

-- ═══════ maratona-inscricao.sql ═══════
-- MARATONA ABERTA · inscrição grátis pra quem está no Programa; o Gediel escolhe quem entra
-- Rode no SQL Editor do Supabase dos MEMBROS (depois do maratona-membros.sql). Pode rodar mais de uma vez.
-- Quem já estava na maratona continua 'aprovado' (valor padrão). Quem se inscreve entra como 'inscrito'.
alter table public.maratona_membros add column if not exists status text not null default 'aprovado';
alter table public.maratona_membros drop constraint if exists maratona_membros_status_chk;
alter table public.maratona_membros add constraint maratona_membros_status_chk check (status in ('inscrito','aprovado','recusado'));
alter table public.maratona_membros add column if not exists inscrito_em timestamptz;
alter table public.maratona_membros add column if not exists motivo text check (char_length(motivo) <= 300);

-- o aluno se inscreve sozinho (só como 'inscrito') e pode cancelar a própria inscrição enquanto não for escolhido
drop policy if exists maratona_inscrever on public.maratona_membros;
create policy maratona_inscrever on public.maratona_membros for insert to authenticated
  with check (lower(email) = public.meu_email() and status = 'inscrito');
drop policy if exists maratona_cancelar on public.maratona_membros;
create policy maratona_cancelar on public.maratona_membros for delete to authenticated
  using (lower(email) = public.meu_email() and status = 'inscrito');

-- só quem foi escolhido ('aprovado') pontua e aparece no ranking
drop policy if exists eventos_grava on public.maratona_eventos;
create policy eventos_grava on public.maratona_eventos for insert to authenticated
  with check (lower(email) = public.meu_email() and exists (select 1 from public.maratona_membros m where lower(m.email) = public.meu_email() and m.status = 'aprovado'));

create or replace function public.maratona_ranking(p_ciclo int, p_de date, p_ate date)
returns table (email text, nome text, pontos int, dias int, aulas int, marcos int, entregas int, comentarios int, quiz int, jogos int, posts int)
language sql stable security definer set search_path = public as $$
  with m as (select lower(mm.email) email, coalesce(nullif(mm.nome,''), split_part(mm.email,'@',1)) nome from maratona_membros mm where mm.status = 'aprovado' and not exists (select 1 from admins a where lower(a.email) = lower(mm.email))),
  ev as (select lower(e.email) email, e.tipo, e.ref, e.dia from maratona_eventos e where e.dia between p_de and p_ate),
  dd as (select ev.email, count(distinct ev.dia) n from ev where tipo='acesso' group by 1),
  au as (select ev.email, count(distinct ev.ref) n from ev where tipo='aula' group by 1),
  jg as (select x.email, sum(least(x.n,30)) n from (select ev.email, ev.dia, count(*) n from ev where tipo='jogo' group by 1,2) x group by 1),
  po as (select x.email, count(*) n from (select distinct ev.email, ev.dia from ev where tipo='post') x group by 1),
  co as (select lower(u.email) email, sum(least(c.n,3)) n from (select user_id, (created_at at time zone 'America/Sao_Paulo')::date d, count(*) n from mi_lesson_comments
          where (created_at at time zone 'America/Sao_Paulo')::date between p_de and p_ate group by 1,2) c join auth.users u on u.id = c.user_id group by 1),
  qz as (select lower(u.email) email, sum(q.score) n from mi_quiz_results q join auth.users u on u.id = q.user_id
          where (q.created_at at time zone 'America/Sao_Paulo')::date between p_de and p_ate group by 1),
  tf as (select lower(p.email) email,
           count(*) filter (where f.key like p_ciclo||'-%' and f.key <> p_ciclo||'-entrega') mc,
           count(*) filter (where f.key = p_ciclo||'-entrega') en
         from maratona_progresso p, jsonb_each(p.feitos) f where f.value = 'true'::jsonb group by 1)
  select m.email, m.nome,
    (coalesce(dd.n,0)*10 + coalesce(au.n,0)*10 + coalesce(tf.mc,0)*15 + coalesce(tf.en,0)*60 + coalesce(co.n,0)*5 + coalesce(qz.n,0)*2 + coalesce(jg.n,0) + coalesce(po.n,0)*20)::int,
    coalesce(dd.n,0)::int, coalesce(au.n,0)::int, coalesce(tf.mc,0)::int, coalesce(tf.en,0)::int, coalesce(co.n,0)::int, coalesce(qz.n,0)::int, coalesce(jg.n,0)::int, coalesce(po.n,0)::int
  from m left join dd using (email) left join au using (email) left join jg using (email) left join po using (email)
         left join co using (email) left join qz using (email) left join tf using (email)
  where public.sou_admin() or exists (select 1 from maratona_membros x where lower(x.email) = public.meu_email())
  order by 3 desc, 1;
$$;

-- ═══════ comunidade-gamificada.sql ═══════
-- COMUNIDADE GAMIFICADA — posts automáticos, estrelas por aula, foto de prova e pontos novos.
-- Rode UMA vez no Supabase → SQL Editor → New query → cole tudo → Run. (Pode rodar de novo sem medo.)

-- 1) Posts automáticos no mural
alter table public.mi_feed_posts add column if not exists tipo text not null default 'post';
alter table public.mi_feed_posts add column if not exists meta jsonb;
alter table public.mi_feed_posts add column if not exists pts int;

-- 2) Estrelas + feedback de cada aula (1 por aluno por aula)
create table if not exists public.mi_lesson_ratings (
  lesson_id uuid not null,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  estrelas int not null check (estrelas between 1 and 5),
  texto text check (char_length(texto) <= 600),
  criado timestamptz not null default now(),
  primary key (lesson_id, user_id)
);
alter table public.mi_lesson_ratings enable row level security;
drop policy if exists "rating le" on public.mi_lesson_ratings;
create policy "rating le" on public.mi_lesson_ratings for select to authenticated using (true);
drop policy if exists "rating grava" on public.mi_lesson_ratings;
create policy "rating grava" on public.mi_lesson_ratings for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "rating muda" on public.mi_lesson_ratings;
create policy "rating muda" on public.mi_lesson_ratings for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 3) Pontos novos (só maratona): feedback da aula 5 · foto de prova 10 · conquista/ofensiva 10
alter table public.maratona_eventos drop constraint if exists maratona_eventos_tipo_check;
alter table public.maratona_eventos add constraint maratona_eventos_tipo_check
  check (tipo in ('acesso','aula','jogo','post','feedback','prova','conquista'));

drop function if exists public.maratona_ranking(int, date, date);
create or replace function public.maratona_ranking(p_ciclo int, p_de date, p_ate date)
returns table (email text, nome text, pontos int, dias int, aulas int, marcos int, entregas int, comentarios int, quiz int, jogos int, posts int)
language sql stable security definer set search_path = public as $$
  with m as (select lower(mm.email) email, coalesce(nullif(mm.nome,''), split_part(mm.email,'@',1)) nome from maratona_membros mm where not exists (select 1 from admins a where lower(a.email) = lower(mm.email))),
  ev as (select lower(e.email) email, e.tipo, e.ref, e.dia from maratona_eventos e where e.dia between p_de and p_ate),
  dd as (select ev.email, count(distinct ev.dia) n from ev where tipo='acesso' group by 1),
  au as (select ev.email, count(distinct ev.ref) n from ev where tipo='aula' group by 1),
  jg as (select x.email, sum(least(x.n,30)) n from (select ev.email, ev.dia, count(*) n from ev where tipo='jogo' group by 1,2) x group by 1),
  po as (select x.email, count(*) n from (select distinct ev.email, ev.dia from ev where tipo='post') x group by 1),
  fb as (select ev.email, count(distinct ev.ref) n from ev where tipo='feedback' group by 1),
  pr as (select x.email, count(*) n from (select distinct ev.email, ev.dia from ev where tipo='prova') x group by 1),
  cq as (select ev.email, count(distinct ev.ref) n from ev where tipo='conquista' group by 1),
  co as (select lower(u.email) email, sum(least(c.n,3)) n from (select user_id, (created_at at time zone 'America/Sao_Paulo')::date d, count(*) n from mi_lesson_comments
          where (created_at at time zone 'America/Sao_Paulo')::date between p_de and p_ate group by 1,2) c join auth.users u on u.id = c.user_id group by 1),
  qz as (select lower(u.email) email, sum(q.score) n from mi_quiz_results q join auth.users u on u.id = q.user_id
          where (q.created_at at time zone 'America/Sao_Paulo')::date between p_de and p_ate group by 1),
  tf as (select lower(p.email) email,
           count(*) filter (where f.key like p_ciclo||'-%' and f.key <> p_ciclo||'-entrega') mc,
           count(*) filter (where f.key = p_ciclo||'-entrega') en
         from maratona_progresso p, jsonb_each(p.feitos) f where f.value = 'true'::jsonb group by 1)
  select m.email, m.nome,
    (coalesce(dd.n,0)*10 + coalesce(au.n,0)*10 + coalesce(tf.mc,0)*15 + coalesce(tf.en,0)*60 + coalesce(co.n,0)*5 + coalesce(qz.n,0)*2 + coalesce(jg.n,0) + coalesce(po.n,0)*20
      + coalesce(fb.n,0)*5 + coalesce(pr.n,0)*10 + coalesce(cq.n,0)*10)::int,
    coalesce(dd.n,0)::int, coalesce(au.n,0)::int, coalesce(tf.mc,0)::int, coalesce(tf.en,0)::int, coalesce(co.n,0)::int, coalesce(qz.n,0)::int, coalesce(jg.n,0)::int, coalesce(po.n,0)::int
  from m left join dd using (email) left join au using (email) left join jg using (email) left join po using (email)
         left join co using (email) left join qz using (email) left join tf using (email)
         left join fb using (email) left join pr using (email) left join cq using (email)
  where public.sou_admin() or exists (select 1 from maratona_membros x where lower(x.email) = public.meu_email())
  order by 3 desc, 1;
$$;
grant execute on function public.maratona_ranking(int, date, date) to authenticated;

-- ═══════ aluno-desde.sql ═══════
-- "Aluno há X tempo" no perfil. Rode 1x no Supabase.
alter table mi_perfis add column if not exists aluno_desde date;
-- Antigos: ajuste a mão (troque o e-mail e a data):
-- insert into mi_perfis(user_id,aluno_desde) select id,'2024-03-15' from auth.users where email='fulano@email.com'
--   on conflict (user_id) do update set aluno_desde=excluded.aluno_desde;
-- Quem não tem data manual usa sozinho a 1ª compra, ou o dia do cadastro.
