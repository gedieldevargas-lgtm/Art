-- RODAR 28 · fotos das propostas (28/12/2026). Pedido do Gediel por voz às 17h51: guardar no banco dele os prints de aulas individuais.
-- Só acrescenta: uma pasta de fotos e uma regra que vale só pra ela. Não mexe em pasta, regra ou dado que já existe.
-- Quem vê: a foto abre só pra quem tem o endereço dela, com nome sorteado. Listar, pôr, trocar e apagar: só o administrador.
-- Desfazer: esvaziar a pasta pelo painel (Storage), depois drop policy propostas_fotos_admin on storage.objects; e apagar a pasta.
begin;
do $$ begin
  if exists (select 1 from storage.buckets where id = 'propostas-fotos') then raise exception 'Já existe a pasta propostas-fotos. Parei sem criar nada.'; end if;
  if to_regprocedure('public.is_admin()') is null then raise exception 'Não achei a função is_admin. Parei sem criar nada.'; end if;
end $$;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('propostas-fotos', 'propostas-fotos', true, 400000, array['image/webp']);
create policy propostas_fotos_admin on storage.objects for all to authenticated
  using (bucket_id = 'propostas-fotos' and (select public.is_admin()))
  with check (bucket_id = 'propostas-fotos' and (select public.is_admin()));
commit;
