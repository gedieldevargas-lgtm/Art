-- "Aluno há X tempo" no perfil. Rode 1x no Supabase.
alter table mi_perfis add column if not exists aluno_desde date;
-- Antigos: ajuste a mão (troque o e-mail e a data):
-- insert into mi_perfis(user_id,aluno_desde) select id,'2024-03-15' from auth.users where email='fulano@email.com'
--   on conflict (user_id) do update set aluno_desde=excluded.aluno_desde;
-- Quem não tem data manual usa sozinho a 1ª compra, ou o dia do cadastro.

-- Moldura por plano (a plataforma grava sozinha o plano de cada aluno ao entrar)
alter table mi_perfis add column if not exists plano text;
