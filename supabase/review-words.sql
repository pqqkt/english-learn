begin;

create table if not exists public.review_words (
  user_id uuid not null references auth.users(id) on delete cascade,
  word text not null check (word ~ '^[a-z]{1,64}$'),
  reviewed boolean not null default false,
  primary key (user_id, word)
);

alter table public.review_words enable row level security;

revoke all on table public.review_words from public, anon, authenticated;
grant select, insert on table public.review_words to authenticated;
grant update (reviewed) on table public.review_words to authenticated;

drop policy if exists read_own_review_words on public.review_words;
create policy read_own_review_words on public.review_words
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists insert_own_review_words on public.review_words;
create policy insert_own_review_words on public.review_words
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists update_own_review_words on public.review_words;
create policy update_own_review_words on public.review_words
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
