-- RESUMO DA ÚLTIMA AULA na aba Mentoria. Pode rodar mais de uma vez.
-- O aluno já lê a linha da própria mentoria (policy mentorias_aluno), então enxerga o resumo; só o admin edita.
alter table public.mi_mentorias add column if not exists resumo text;
alter table public.mi_mentorias add column if not exists resumo_em timestamptz;
