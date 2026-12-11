-- Curtidas do professor nos comentários das aulas
create table if not exists public.mi_comment_likes (
  comment_id bigint not null references public.mi_lesson_comments(id) on delete cascade,
  user_id    uuid   not null default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);
alter table public.mi_comment_likes enable row level security;
drop policy if exists "todos leem curtidas de comentario" on public.mi_comment_likes;
create policy "todos leem curtidas de comentario" on public.mi_comment_likes for select to authenticated using (true);
drop policy if exists "curtir comentario" on public.mi_comment_likes;
create policy "curtir comentario" on public.mi_comment_likes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "descurtir comentario" on public.mi_comment_likes;
create policy "descurtir comentario" on public.mi_comment_likes for delete to authenticated using (user_id = auth.uid());
