-- Quem está no plano GRÁTIS vê a lista de devocionais, mas só o mais recente tem o vídeo liberado.
-- Rode no SQL Editor do projeto dos membros. Pode rodar mais de uma vez.
create or replace function public.devocionais_livre()
returns table(video_id text, titulo text, capa text, ordem int)
language sql stable security definer set search_path=public as $$
  select case when d.ordem = (select min(x.ordem) from public.devocionais x) then d.video_id else null end,
         d.titulo,
         case when d.ordem = (select min(x.ordem) from public.devocionais x) then d.capa else null end,
         d.ordem
  from public.devocionais d order by d.ordem
$$;
grant execute on function public.devocionais_livre() to authenticated;
