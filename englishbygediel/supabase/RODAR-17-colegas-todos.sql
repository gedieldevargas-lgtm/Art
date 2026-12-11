-- "Colegas" passa a listar TODO mundo que tem login na plataforma (não só quem já criou perfil).
-- Mostra só nome, foto e plano. Nunca e-mail. Rode no SQL Editor dos membros. Pode rodar mais de uma vez.
create or replace function public.colegas_lista()
returns table(user_id uuid, nome text, foto text, status text, plano text)
language sql stable security definer set search_path=public, auth as $$
  select u.id,
         coalesce(nullif(p.nome,''), nullif(u.raw_user_meta_data->>'full_name',''), nullif(u.raw_user_meta_data->>'name',''), initcap(split_part(u.email,'@',1))),
         p.foto, p.status, p.plano
  from auth.users u left join public.mi_perfis p on p.user_id = u.id
  where auth.uid() is not null
  order by 2
  limit 2000
$$;
grant execute on function public.colegas_lista() to authenticated;
