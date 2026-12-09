-- Início e fim da mentoria (mês/ano). Rode no SQL Editor do Supabase.
alter table public.mi_mentorias add column if not exists inicio date;
alter table public.mi_mentorias add column if not exists fim date;
