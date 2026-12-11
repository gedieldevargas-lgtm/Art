-- Início, fim e WhatsApp da mentoria. Rode no SQL Editor do Supabase.
alter table public.mi_mentorias add column if not exists inicio date;
alter table public.mi_mentorias add column if not exists fim date;
alter table public.mi_mentorias add column if not exists whatsapp text;
