-- PROVA DE PRIVACIDADE (tudo desfeito no fim pelo próprio erro). Esperado: mensagem "PROVA ok".
do $$
declare a uuid := gen_random_uuid(); b uuid := gen_random_uuid(); c uuid := gen_random_uuid(); g uuid := gen_random_uuid(); m uuid := gen_random_uuid(); v uuid := gen_random_uuid(); pr uuid := public.professor_id();
  r public.mi_chat; n int; s text; ok text := ''; ruim text := ''; k record;
begin
  insert into auth.users(id, email, raw_user_meta_data) select x.i, x.e, jsonb_build_object('full_name', x.e) from (values (a,'prova-a@exemplo.invalid'),(b,'prova-b@exemplo.invalid'),(c,'prova-c@exemplo.invalid'),(g,'prova-g@exemplo.invalid'),(m,'prova-m@exemplo.invalid'),(v,'prova-v@exemplo.invalid')) x(i,e);
  insert into public.compras(pedido, email, produto, created_at) values ('prova-1','prova-a@exemplo.invalid','Plano Inteligente',now()),('prova-2','prova-b@exemplo.invalid','Plano Gênio',now()),('prova-3','prova-c@exemplo.invalid','Programa em Grupo',now()),('prova-4','prova-m@exemplo.invalid','English on Mission',now()),('prova-5','prova-v@exemplo.invalid','Plano Inteligente',now() - interval '7 months');
  s := least(a::text, b::text) || '_' || greatest(a::text, b::text);
  set local role authenticated;
  -- A escreve pra B
  perform set_config('request.jwt.claims', jsonb_build_object('sub', a, 'role', 'authenticated', 'email', 'prova-a@exemplo.invalid')::text, true), set_config('request.jwt.claim.sub', a::text, true), set_config('request.jwt.claim.email', 'prova-a@exemplo.invalid', true);
  r := public.chat_mandar(b, 'texto', 'segredo'); if r.id is null then ruim := ruim || ' mandar;'; end if;
  insert into storage.objects(bucket_id, name) values ('chat', s || '/' || a || '/11111111-foto.webp');
  perform public.chat_mandar(b, 'img', null, s || '/' || a || '/11111111-foto.webp', 1);
  select count(*) into n from public.chat_pessoas() where user_id in (b, c); if n <> 2 then ruim := ruim || ' pessoas=' || n; end if;
  select count(*) into n from public.chat_pessoas() where user_id in (g, m, v); if n <> 0 then ruim := ruim || ' lista fora do Programa;'; end if;
  -- o que A não pode
  begin insert into public.mi_chat(de, para, tipo, texto) values (a, b, 'texto', 'x'); ruim := ruim || ' grava direto;'; exception when insufficient_privilege then null; end;
  begin update public.mi_chat set texto = 'x'; ruim := ruim || ' muda direto;'; exception when insufficient_privilege then null; end;
  begin delete from public.mi_chat; ruim := ruim || ' apaga direto;'; exception when insufficient_privilege then null; end;
  begin perform public.chat_participa(b); ruim := ruim || ' participa aberta;'; exception when insufficient_privilege then null; end;
  for k in select * from (values (g,'gratis'),(m,'mission'),(v,'vencido')) z(i,t) loop begin perform public.chat_mandar(k.i, 'texto', 'oi'); ruim := ruim || ' manda pra ' || k.t || ';'; exception when raise_exception then null; end; end loop;
  begin insert into storage.objects(bucket_id, name) values ('chat', s || '/' || b || '/22222222-foto.webp'); ruim := ruim || ' foto em nome do outro;'; exception when insufficient_privilege then null; end;
  begin insert into storage.objects(bucket_id, name) values ('chat', least(b::text, c::text) || '_' || greatest(b::text, c::text) || '/' || a || '/22222222-foto.webp'); ruim := ruim || ' foto na conversa alheia;'; exception when insufficient_privilege then null; end;
  begin perform public.chat_mandar(b, 'img', null, 'x/y/11111111-foto.webp', 1); ruim := ruim || ' foto de fora;'; exception when raise_exception then null; end;
  -- C, do Programa mas fora da conversa
  perform set_config('request.jwt.claims', jsonb_build_object('sub', c, 'role', 'authenticated', 'email', 'prova-c@exemplo.invalid')::text, true), set_config('request.jwt.claim.sub', c::text, true), set_config('request.jwt.claim.email', 'prova-c@exemplo.invalid', true);
  select count(*) into n from public.mi_chat where de = a; if n <> 0 then ruim := ruim || ' C LEU ' || n; end if;
  select count(*) into n from public.chat_lista(); if n <> 0 then ruim := ruim || ' C lista;'; end if;
  select count(*) into n from storage.objects where bucket_id = 'chat'; if n <> 0 then ruim := ruim || ' C VIU FOTO;'; end if;
  begin perform public.chat_reagir(r.id, '👍'); ruim := ruim || ' C reage;'; exception when raise_exception then null; end;
  perform public.chat_apagar(r.id); perform public.chat_ler(a);
  -- o professor também não lê conversa dos outros
  perform set_config('request.jwt.claims', jsonb_build_object('sub', pr, 'role', 'authenticated', 'email', (select 'x'))::text, true), set_config('request.jwt.claim.sub', pr::text, true);
  select count(*) into n from public.mi_chat where de = a; if n <> 0 then ruim := ruim || ' professor leu;'; end if; select count(*) into n from storage.objects where bucket_id = 'chat' and name like s || '%'; if n <> 0 then ruim := ruim || ' professor viu foto;'; end if;
  perform public.chat_mandar(a, 'texto', 'oi do professor');
  -- Grátis, Mission e vencido
  for k in select * from (values (g,'gratis','prova-g@exemplo.invalid'),(m,'mission','prova-m@exemplo.invalid'),(v,'vencido','prova-v@exemplo.invalid')) z(i,t,e) loop
    perform set_config('request.jwt.claims', jsonb_build_object('sub', k.i, 'role', 'authenticated', 'email', k.e)::text, true), set_config('request.jwt.claim.sub', k.i::text, true), set_config('request.jwt.claim.email', k.e, true);
    begin perform public.chat_mandar(a, 'texto', 'oi'); ruim := ruim || ' ' || k.t || ' mandou;'; exception when raise_exception then null; end;
    begin perform public.chat_mandar(pr, 'texto', 'oi'); ruim := ruim || ' ' || k.t || ' mandou pro professor;'; exception when raise_exception then null; end;
    select count(*) into n from public.chat_pessoas(); if n <> 0 then ruim := ruim || ' ' || k.t || ' ve pessoas;'; end if; select count(*) into n from public.mi_chat; if n <> 0 then ruim := ruim || ' ' || k.t || ' leu;'; end if;
    if (public.chat_estado()->>'pode')::boolean then ruim := ruim || ' ' || k.t || ' pode;'; end if;
  end loop;
  -- B lê, vê a foto, reage e bloqueia
  perform set_config('request.jwt.claims', jsonb_build_object('sub', b, 'role', 'authenticated', 'email', 'prova-b@exemplo.invalid')::text, true), set_config('request.jwt.claim.sub', b::text, true), set_config('request.jwt.claim.email', 'prova-b@exemplo.invalid', true);
  if (public.chat_estado()->>'novas')::int <> 2 then ruim := ruim || ' novas=' || (public.chat_estado()->>'novas'); end if;
  select count(*) into n from public.mi_chat where de = a and texto = 'segredo' and apagada_em is null and lido_em is null; if n <> 1 then ruim := ruim || ' B nao leu (ou C mexeu);'; end if;
  select count(*) into n from storage.objects where bucket_id = 'chat'; if n <> 1 then ruim := ruim || ' B sem foto;'; end if;
  perform public.chat_ler(a); perform public.chat_reagir(r.id, '❤️'); perform public.chat_apagar(r.id);
  select count(*) into n from public.mi_chat where id = r.id and apagada_em is null and reacoes ->> b::text = '❤️' and lido_em is not null; if n <> 1 then ruim := ruim || ' reacao, leitura ou apagou a do outro;'; end if;
  perform public.chat_bloquear(a, true);
  perform set_config('request.jwt.claims', jsonb_build_object('sub', a, 'role', 'authenticated', 'email', 'prova-a@exemplo.invalid')::text, true), set_config('request.jwt.claim.sub', a::text, true), set_config('request.jwt.claim.email', 'prova-a@exemplo.invalid', true);
  begin perform public.chat_mandar(b, 'texto', 'ei'); ruim := ruim || ' bloqueio furado;'; exception when raise_exception then null; end;
  begin insert into storage.objects(bucket_id, name) values ('chat', s || '/' || a || '/33333333-foto.webp'); ruim := ruim || ' foto com bloqueio;'; exception when insufficient_privilege then null; end;
  select count(*) into n from public.mi_chat_bloqueios; if n <> 0 then ruim := ruim || ' A ve quem bloqueou;'; end if;
  perform public.chat_apagar(r.id); select count(*) into n from public.mi_chat where id = r.id and texto is null and apagada_em is not null; if n <> 1 then ruim := ruim || ' apagar;'; end if;
  -- sem login
  reset role; set local role anon; begin select count(*) into n from public.mi_chat; ruim := ruim || ' anonimo le;'; exception when insufficient_privilege then null; end;
  begin perform public.chat_pessoas(); ruim := ruim || ' anonimo lista;'; exception when insufficient_privilege then null; end; select count(*) into n from storage.objects where bucket_id = 'chat'; if n <> 0 then ruim := ruim || ' anonimo ve foto;'; end if;
  reset role;
  if ruim = '' then raise exception 'PROVA ok (nada ficou gravado)'; else raise exception 'PROVA FALHOU:%', ruim; end if;
end $$;
