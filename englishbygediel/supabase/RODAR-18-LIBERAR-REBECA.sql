-- Rebeca sem aulas: acha ela, mostra o que falta e libera o Plano Inteligente na mão.
-- (liberação "manual-" não vence sozinha)

-- 1) quem é a Rebeca (tem que aparecer 1 linha; se aparecer mais, troque o e-mail no passo 3)
select id, email, created_at, last_sign_in_at,
       raw_user_meta_data->>'nome' as nome, raw_user_meta_data->>'origem' as origem
from auth.users
where email ilike '%rebec%' or raw_user_meta_data::text ilike '%rebec%';

-- 2) o que ela tem em "compras" hoje
select c.pedido, c.email, c.produto, c.created_at
from public.compras c
where c.email ilike '%rebec%' or lower(c.email) in
  (select lower(email) from auth.users where email ilike '%rebec%' or raw_user_meta_data::text ilike '%rebec%');

-- 3) libera o Plano Inteligente (só se ela ainda não tiver) — usa o e-mail do cadastro dela
insert into public.compras (pedido, email, produto)
select 'manual-' || extract(epoch from now())::bigint, lower(u.email), 'Plano Inteligente'
from auth.users u
where (u.email ilike '%rebec%' or u.raw_user_meta_data::text ilike '%rebec%')
  and not exists (
    select 1 from public.compras c
    where lower(c.email) = lower(u.email) and c.produto ilike '%Plano Inteligente%');

-- 4) confere: tem que mostrar a linha "Plano Inteligente"
select email, produto, pedido, created_at from public.compras
where lower(email) in (select lower(email) from auth.users where email ilike '%rebec%' or raw_user_meta_data::text ilike '%rebec%');
