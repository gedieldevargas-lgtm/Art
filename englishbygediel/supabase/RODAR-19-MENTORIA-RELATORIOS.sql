-- MENTORIAS: resumos do Meet, relatórios de evolução, recados, documentos do aluno e ligação com a Agenda.
-- RODE NO PROJETO DA ÁREA DE MEMBROS ("metodo-inteligente") → SQL Editor → cole tudo → Run. Pode rodar mais de uma vez.
-- Só cria tabelas e colunas novas. Não apaga nem muda nada que já existe.

-- 1) Ligação com a Agenda e com a pasta do Drive ---------------------------------------------
alter table public.mi_mentorias add column if not exists evento_cal text;      -- id da série do evento na Agenda
alter table public.mi_mentorias add column if not exists pasta_drive text;     -- link da pasta do aluno no Drive
alter table public.mi_mentoria_encontros add column if not exists evento_id text;   -- id do evento na Agenda
alter table public.mi_mentoria_encontros add column if not exists meet_url text;
alter table public.mi_mentoria_encontros add column if not exists fim timestamptz;
-- Concluir mentoria: nota de conversação (1 a 10) e comentário do professor; só "Concluir" gera o relatório
alter table public.mi_mentoria_encontros add column if not exists nota_conv smallint check (nota_conv between 1 and 10);
alter table public.mi_mentoria_encontros add column if not exists comentario_conv text check (char_length(comentario_conv) <= 400);
alter table public.mi_mentoria_encontros add column if not exists concluido_em timestamptz;
create unique index if not exists mi_mentoria_encontros_evento_uk on public.mi_mentoria_encontros (evento_id);  -- vazio não conta como repetido

-- 2) Resumos do Meet (Anotações do Gemini), um por encontro -----------------------------------
create table if not exists public.mi_mentoria_relatorios (
  id          uuid primary key default gen_random_uuid(),
  mentoria_id uuid references public.mi_mentorias(id) on delete cascade,
  data        timestamptz not null,
  titulo      text,
  resumo      text,
  proximos    text,
  texto       text,
  assuntos    text[] not null default '{}',
  doc_url     text,
  drive_id    text unique,              -- id do documento no Drive (não duplica)
  evento_id   text,
  fonte       text not null default 'gemini',
  created_at  timestamptz not null default now()
);
alter table public.mi_mentoria_relatorios add column if not exists nota_prof text;      -- recado do professor nesse relatório
alter table public.mi_mentoria_relatorios add column if not exists edicao jsonb;         -- textos que o professor corrigiu
alter table public.mi_mentoria_relatorios add column if not exists duracao_min int;
create index if not exists mi_mentoria_relatorios_m_idx on public.mi_mentoria_relatorios (mentoria_id, data desc);
alter table public.mi_mentoria_relatorios enable row level security;
drop policy if exists rel_admin on public.mi_mentoria_relatorios;
create policy rel_admin on public.mi_mentoria_relatorios for all using (public.is_admin()) with check (public.is_admin());

-- 3) Relatórios de evolução gerados pelo professor (editáveis; o aluno vê quando "enviado") ---
create table if not exists public.mi_mentoria_rel_gerados (
  id          uuid primary key default gen_random_uuid(),
  mentoria_id uuid not null references public.mi_mentorias(id) on delete cascade,
  de          date not null,
  ate         date not null,
  titulo      text,
  dados       jsonb not null default '{}'::jsonb,
  nota_prof   text,
  enviado     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists mi_mentoria_rel_gerados_m_idx on public.mi_mentoria_rel_gerados (mentoria_id, created_at desc);
alter table public.mi_mentoria_rel_gerados enable row level security;
drop policy if exists relg_admin on public.mi_mentoria_rel_gerados;
create policy relg_admin on public.mi_mentoria_rel_gerados for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists relg_aluno on public.mi_mentoria_rel_gerados;
create policy relg_aluno on public.mi_mentoria_rel_gerados for select using (
  enviado and exists (select 1 from public.mi_mentorias m where m.id = mentoria_id and lower(coalesce(auth.jwt() ->> 'email', '')) = any(m.emails)));

-- 4) Recados do professor pro aluno --------------------------------------------------------
create table if not exists public.mi_mentoria_recados (
  id          uuid primary key default gen_random_uuid(),
  mentoria_id uuid not null references public.mi_mentorias(id) on delete cascade,
  texto       text not null check (char_length(texto) between 1 and 4000),
  lido_em     timestamptz,
  created_at  timestamptz not null default now()
);
alter table public.mi_mentoria_recados enable row level security;
drop policy if exists rec_admin on public.mi_mentoria_recados;
create policy rec_admin on public.mi_mentoria_recados for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists rec_aluno_le on public.mi_mentoria_recados;
create policy rec_aluno_le on public.mi_mentoria_recados for select using (
  exists (select 1 from public.mi_mentorias m where m.id = mentoria_id and lower(coalesce(auth.jwt() ->> 'email', '')) = any(m.emails)));
-- o aluno só marca como lido (a função abaixo), não edita o texto
create or replace function public.mentoria_recado_lido(p_id uuid) returns void
language sql security definer set search_path = public as $$
  update mi_mentoria_recados r set lido_em = coalesce(r.lido_em, now())
  where r.id = p_id and exists (select 1 from mi_mentorias m where m.id = r.mentoria_id and lower(coalesce(auth.jwt() ->> 'email', '')) = any(m.emails));
$$;
grant execute on function public.mentoria_recado_lido(uuid) to authenticated;

-- 5) Documentos do aluno (contrato, certificado, outros) -----------------------------------
create table if not exists public.mi_mentoria_docs (
  id          uuid primary key default gen_random_uuid(),
  mentoria_id uuid not null references public.mi_mentorias(id) on delete cascade,
  tipo        text not null default 'outro' check (tipo in ('contrato','certificado','outro')),
  titulo      text not null check (char_length(titulo) between 1 and 160),
  url         text,                   -- link do contrato (Drive/PDF)
  dados       jsonb not null default '{}'::jsonb,   -- certificado: horas, período, nível
  visivel     boolean not null default true,
  created_at  timestamptz not null default now()
);
alter table public.mi_mentoria_docs enable row level security;
drop policy if exists docs_admin on public.mi_mentoria_docs;
create policy docs_admin on public.mi_mentoria_docs for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists docs_aluno on public.mi_mentoria_docs;
create policy docs_aluno on public.mi_mentoria_docs for select using (
  visivel and exists (select 1 from public.mi_mentorias m where m.id = mentoria_id and lower(coalesce(auth.jwt() ->> 'email', '')) = any(m.emails)));

-- 6) O professor lê o progresso, vocabulário e quizzes de todos (o relatório usa) -----------
-- (mi_estado, mi_estado_hist e mi_quiz_results já deixam o admin ler; mi_vocab usa sou_admin)
do $$ begin
  if to_regclass('public.mi_vocab') is not null then
    drop policy if exists mi_vocab_ler on public.mi_vocab;
    create policy mi_vocab_ler on public.mi_vocab for select to authenticated using (user_id = auth.uid() or public.is_admin());
  end if;
end $$;

-- confere
select 'ok' as pronto,
  (select count(*) from public.mi_mentoria_relatorios) as resumos_meet,
  (select count(*) from public.mi_mentoria_rel_gerados) as relatorios,
  (select count(*) from public.mi_mentoria_docs) as documentos;
