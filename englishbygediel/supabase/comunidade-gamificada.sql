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
