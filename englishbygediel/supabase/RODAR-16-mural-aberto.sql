-- MURAL do English on Mission aberto pra todo mundo que entrou (plano grátis incluído): ler e escrever.
-- Quem não assina ganha o selo 'membro'; o selo dourado 'assinante' continua só pra quem assina. Pode rodar mais de uma vez.
create or replace function public.mural_assinante() returns boolean language sql stable security definer set search_path=public as
$$ select public.sou_admin() or public.tenho_tudo() or exists(
     select 1 from acesso a, jsonb_array_elements_text(coalesce(a.dados->'programa','[]'::jsonb)) t
     where a.id='cfg' and public.comprei(t)) or exists(
     select 1 from acesso a, jsonb_array_elements_text(coalesce(a.dados->'eom','["English on Mission"]'::jsonb)) t
     where a.id='cfg' and public.comprei(t)) or public.comprei('English on Mission') $$;

create or replace function public.mural_acesso() returns boolean language sql stable security definer set search_path=public as
$$ select auth.uid() is not null $$;

create or replace function public.mural_before() returns trigger language plpgsql security definer set search_path=public as $$
declare adm boolean := public.sou_admin();
begin
  if not public.mural_limpo(new.body) then raise exception 'Esse recado tem palavras que não combinam com a nossa comunidade.' using errcode='P0001'; end if;
  new.user_id:=auth.uid();
  new.selo:=case when adm then 'prof' when public.mural_assinante() then 'assinante' else 'membro' end;
  new.status:=case when new.imagem is not null and not adm then 'pendente' else 'ok' end;
  if new.imagem is not null and char_length(new.imagem)>400000 then raise exception 'Foto grande demais.' using errcode='P0001'; end if;
  return new;
end $$;
