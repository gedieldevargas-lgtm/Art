-- PRESENÇA NAS AULAS: a sala grava quem entrou, a que horas e por quanto tempo.
-- RODE NO PROJETO DA ÁREA DE MEMBROS ("metodo-inteligente"). Pode rodar mais de uma vez.
-- Só o admin (is_admin()) lê e grava. A sala grava sozinha quando o Gediel dá a aula logado como admin.

create table if not exists public.mi_presencas (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  sala       text not null check (sala ~ '^[a-z0-9-]{1,40}$'),   -- mesmo nome da sala da mentoria
  nome       text not null check (char_length(nome) between 1 and 80),
  entrou     timestamptz not null,
  saiu       timestamptz not null
);
create index if not exists mi_presencas_sala_ix on public.mi_presencas (sala, entrou desc);

alter table public.mi_presencas enable row level security;
drop policy if exists presencas_admin on public.mi_presencas;
create policy presencas_admin on public.mi_presencas for all
  using (public.is_admin()) with check (public.is_admin());

notify pgrst, 'reload schema';
