-- ÁREA NOVA (25/12): outros professores, cada um com o próprio login. Projeto dos MEMBROS (metodo-inteligente).
-- NÃO RODAR sem o sim do Gediel. Só cria o que não existe: não apaga nada e não muda o que os alunos e o administrador veem hoje.
-- Cada professor enxerga só as mentorias que o administrador passou pra ele. Vendas, senhas, logins e alunos dos outros continuam fechados no banco.
begin;

do $$
begin
  if to_regclass('public.professores') is not null or to_regclass('public.orcamentos') is not null then raise exception 'Já existe professores ou orcamentos. Parei sem criar nada.'; end if;
  if to_regprocedure('public.is_admin()') is null then raise exception 'Não achei a função is_admin. Parei sem criar nada.'; end if;
end $$;

-- 1) QUEM É PROFESSOR: só o administrador põe e tira
create table public.professores (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (char_length(btrim(nome)) between 2 and 60),
  whatsapp text check (whatsapp ~ '^[0-9]{10,15}$'),
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
alter table public.professores enable row level security;
revoke all on public.professores from anon, authenticated;
grant select, insert, update, delete on public.professores to authenticated;
create policy professores_admin on public.professores for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 2) DE QUEM É CADA MENTORIA (vazio = Gediel) e quem assinou a resposta
alter table public.mi_mentorias add column professor_id uuid references auth.users(id) on delete set null;
create index mi_mentorias_prof on public.mi_mentorias (professor_id) where professor_id is not null;
alter table public.mi_questions add column respondido_por text check (char_length(respondido_por) <= 60);

create function public.sou_professor() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.professores where user_id = (select auth.uid()) and ativo);
$$;
-- a mentoria é minha? (administrador: as dele e as sem professor)
create function public.prof_minha(p_id uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.mi_mentorias m where m.id = p_id and (
    (m.professor_id = (select auth.uid()) and public.sou_professor()) or
    (public.is_admin() and (m.professor_id is null or m.professor_id = (select auth.uid())))));
$$;
-- a pessoa é minha aluna? (administrador: todos, menos os que estão com outro professor)
create function public.prof_meu_aluno(p_user uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select case when public.is_admin() then not exists (
      select 1 from public.mi_mentorias m join auth.users u on lower(u.email) = any (m.emails)
      where u.id = p_user and m.ativo and m.professor_id is not null and m.professor_id <> (select auth.uid()))
    when public.sou_professor() then exists (
      select 1 from public.mi_mentorias m join auth.users u on lower(u.email) = any (m.emails)
      where u.id = p_user and m.ativo and m.professor_id = (select auth.uid()))
    else false end;
$$;

-- 3) O QUE O PROFESSOR LÊ E ESCREVE: só do que é dele (as regras do administrador e do aluno não mudam)
create policy prof_le on public.mi_mentorias for select to authenticated using (professor_id = (select auth.uid()) and public.sou_professor());
create policy prof_encontros on public.mi_mentoria_encontros for all to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id)) with check (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_notas on public.mi_mentoria_notas for all to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id)) with check (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_recados on public.mi_mentoria_recados for all to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id)) with check (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_gerados on public.mi_mentoria_rel_gerados for all to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id)) with check (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_docs on public.mi_mentoria_docs for select to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_rel_le on public.mi_mentoria_relatorios for select to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_rel_edita on public.mi_mentoria_relatorios for update to authenticated using (public.sou_professor() and public.prof_minha(mentoria_id)) with check (public.sou_professor() and public.prof_minha(mentoria_id));
create policy prof_estado on public.mi_estado for select to authenticated using (public.sou_professor() and public.prof_meu_aluno(user_id));
create policy prof_estado_hist on public.mi_estado_hist for select to authenticated using (public.sou_professor() and public.prof_meu_aluno(user_id));

-- 4) O PAINEL: tudo que o modo professor mostra, já filtrado aqui
create function public.prof_eu() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('professor', public.is_admin() or public.sou_professor(), 'admin', public.is_admin(),
    'nome', coalesce(p.nome, case when public.is_admin() then 'Gediel Vargas' end), 'whatsapp', p.whatsapp, 'foto', f.foto)
  from (select auth.uid() as id) e left join public.professores p on p.user_id = e.id and p.ativo
  left join public.mi_perfis f on f.user_id = e.id and f.status = 'ok';
$$;
create function public.prof_salvar_eu(p_nome text, p_whatsapp text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.sou_professor() then update public.professores set nome = btrim(p_nome), whatsapp = nullif(p_whatsapp, '') where user_id = auth.uid();
  elsif public.is_admin() then insert into public.professores (user_id, nome, whatsapp) values (auth.uid(), btrim(p_nome), nullif(p_whatsapp, ''))
    on conflict (user_id) do update set nome = excluded.nome, whatsapp = excluded.whatsapp, ativo = true;
  else raise exception 'Sem acesso'; end if;
end $$;
create function public.prof_painel() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  if not (public.is_admin() or public.sou_professor()) then raise exception 'Sem acesso'; end if;
  select jsonb_build_object(
    'alunos', coalesce((select jsonb_agg(to_jsonb(m) || jsonb_build_object('nivel', n.nivel, 'objetivo', n.objetivo, 'notas', n.notas, 'contas', coalesce((
        select jsonb_agg(jsonb_build_object('id', u.id, 'email', lower(u.email), 'created_at', u.created_at, 'last_sign_in_at', u.last_sign_in_at, 'foto', f.foto)) from auth.users u
        left join public.mi_perfis f on f.user_id = u.id and f.status = 'ok' where lower(u.email) = any (m.emails)), '[]')) order by m.nome)
      from public.mi_mentorias m left join public.mi_mentoria_notas n on n.mentoria_id = m.id where public.prof_minha(m.id)), '[]'),
    'enc', coalesce((select jsonb_agg(to_jsonb(e) order by e.inicio) from public.mi_mentoria_encontros e where public.prof_minha(e.mentoria_id)), '[]'),
    'duvidas', coalesce((select jsonb_agg(to_jsonb(q) - 'user_email') from (select * from public.mi_questions x where public.prof_meu_aluno(x.user_id) order by x.created_at desc limit 80) q), '[]'),
    'comentarios', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'user_id', c.user_id, 'user_name', c.user_name, 'body', c.body, 'created_at', c.created_at, 'aula', l.title,
        'resposta', (select r2.body from public.mi_lesson_comments r2 where r2.lesson_id = c.lesson_id and r2.is_admin and r2.created_at > c.created_at order by r2.created_at limit 1)))
      from (select * from public.mi_lesson_comments x where not x.is_admin and x.user_id <> auth.uid() and public.prof_meu_aluno(x.user_id) order by x.created_at desc limit 80) c
      left join public.mi_lessons l on l.id = c.lesson_id), '[]')) into r;
  return r;
end $$;
create function public.prof_responder(p_id bigint, p_texto text) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.mi_questions q set answer = btrim(p_texto), answered_at = now(), respondido_por = public.prof_eu() ->> 'nome'
    where q.id = p_id and char_length(btrim(p_texto)) between 1 and 4000 and (public.is_admin() or public.sou_professor()) and public.prof_meu_aluno(q.user_id);
  if not found then raise exception 'Sem acesso'; end if;
end $$;
create function public.prof_comentar(p_id bigint, p_texto text) returns void language plpgsql security definer set search_path = '' as $$
begin
  insert into public.mi_lesson_comments (lesson_id, user_id, user_name, body, is_admin)
    select c.lesson_id, auth.uid(), public.prof_eu() ->> 'nome', btrim(p_texto), true from public.mi_lesson_comments c
    where c.id = p_id and (public.is_admin() or public.sou_professor()) and public.prof_meu_aluno(c.user_id);
  if not found then raise exception 'Sem acesso'; end if;
end $$;
create function public.prof_salvar_aluno(p_id uuid, p_nivel text, p_objetivo text, p_notas text, p_resumo text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.prof_minha(p_id) then raise exception 'Sem acesso'; end if;
  insert into public.mi_mentoria_notas (mentoria_id, nivel, objetivo, notas) values (p_id, nullif(btrim(p_nivel), ''), nullif(btrim(p_objetivo), ''), nullif(btrim(p_notas), ''))
    on conflict (mentoria_id) do update set nivel = excluded.nivel, objetivo = excluded.objetivo, notas = excluded.notas;
  update public.mi_mentorias set resumo = nullif(btrim(p_resumo), ''), resumo_em = case when nullif(btrim(p_resumo), '') is null then null else now() end
    where id = p_id and coalesce(resumo, '') <> coalesce(btrim(p_resumo), '');
end $$;
-- o aluno vê o nome e a foto do professor dele (só quando não é o Gediel)
create function public.meus_professores() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('mentoria', m.id, 'nome', p.nome, 'foto', f.foto)), '[]')
  from public.mi_mentorias m join auth.users u on u.id = auth.uid() and lower(u.email) = any (m.emails)
  join public.professores p on p.user_id = m.professor_id and p.ativo left join public.mi_perfis f on f.user_id = p.user_id and f.status = 'ok'
  where m.ativo and not exists (select 1 from public.admins a where lower(a.email) = (select lower(x.email) from auth.users x where x.id = p.user_id));
$$;

-- 5) ADMINISTRADOR: transformar um login em professor
create function public.prof_criar(p_email text, p_nome text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Sem acesso'; end if;
  insert into public.professores (user_id, nome) select id, btrim(p_nome) from auth.users where lower(email) = lower(btrim(p_email))
    on conflict (user_id) do update set nome = excluded.nome, ativo = true;
  if not found then raise exception 'Esse e-mail ainda não tem login'; end if;
end $$;

-- 6) ORÇAMENTOS: link curto. Quem tem o link lê só aquele; a lista cada professor vê a sua
create table public.orcamentos (
  id text primary key default substr(replace(gen_random_uuid()::text, '-', ''), 1, 20),
  professor_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  dados jsonb not null check (octet_length(dados::text) <= 3000),
  mentoria_id uuid references public.mi_mentorias(id) on delete set null,
  criado_em timestamptz not null default now(),
  visto_em timestamptz
);
create index orcamentos_prof on public.orcamentos (professor_id, criado_em desc);
alter table public.orcamentos enable row level security;
revoke all on public.orcamentos from anon, authenticated;
grant select, delete on public.orcamentos to authenticated;
grant insert (dados, mentoria_id) on public.orcamentos to authenticated;
create policy orc_ler on public.orcamentos for select to authenticated using (professor_id = (select auth.uid()));
create policy orc_criar on public.orcamentos for insert to authenticated with check (professor_id = (select auth.uid()) and (public.is_admin() or public.sou_professor()) and (mentoria_id is null or public.prof_minha(mentoria_id)));
create policy orc_apagar on public.orcamentos for delete to authenticated using (professor_id = (select auth.uid()));
create function public.orcamento_ver(p_id text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare r jsonb;
begin
  update public.orcamentos set visto_em = now() where id = p_id and visto_em is null and professor_id is distinct from auth.uid();
  select o.dados || jsonb_build_object('d', to_char(o.criado_em at time zone 'America/Sao_Paulo', 'YYYY-MM-DD'), 'pr', coalesce(p.nome, 'Gediel Vargas'), 'w', p.whatsapp, 'fo', f.foto,
      'g', (exists (select 1 from public.admins a join auth.users u on lower(u.email) = lower(a.email) where u.id = o.professor_id))::int) into r
    from public.orcamentos o left join public.professores p on p.user_id = o.professor_id left join public.mi_perfis f on f.user_id = o.professor_id and f.status = 'ok' where o.id = p_id;
  return r;
end $$;

-- 7) ninguém sem login chama nada disso, a não ser abrir um orçamento pelo link
revoke all on function public.sou_professor(), public.prof_minha(uuid), public.prof_meu_aluno(uuid), public.prof_eu(), public.prof_salvar_eu(text, text), public.prof_painel(), public.prof_responder(bigint, text),
  public.prof_comentar(bigint, text), public.prof_salvar_aluno(uuid, text, text, text, text), public.meus_professores(), public.prof_criar(text, text), public.orcamento_ver(text) from public, anon;
grant execute on function public.sou_professor(), public.prof_minha(uuid), public.prof_meu_aluno(uuid), public.prof_eu(), public.prof_salvar_eu(text, text), public.prof_painel(), public.prof_responder(bigint, text),
  public.prof_comentar(bigint, text), public.prof_salvar_aluno(uuid, text, text, text, text), public.meus_professores(), public.prof_criar(text, text) to authenticated;
grant execute on function public.orcamento_ver(text) to anon, authenticated;
commit;
