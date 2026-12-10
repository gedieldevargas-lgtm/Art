-- GRUPOS DE MENTORIA + SALA PRÓPRIA NAS LIVES DE INTERAÇÃO. Pode rodar mais de uma vez.
-- live_id = id da live do menu Lives (a1a2, b1b2, series). A sala dessa mentoria vira a sala da live:
-- o professor entra pelo menu Mentoria e o aluno entra pelo menu Lives.
alter table public.mi_mentorias add column if not exists live_id text;

-- Quem tem qualquer compra/acesso (Plano Inteligente em diante) enxerga a sala das lives, sem precisar estar na lista de e-mails.
drop policy if exists mentorias_live on public.mi_mentorias;
create policy mentorias_live on public.mi_mentorias for select using (
  ativo and live_id is not null and auth.uid() is not null
  and exists (select 1 from public.compras c where lower(c.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
);
