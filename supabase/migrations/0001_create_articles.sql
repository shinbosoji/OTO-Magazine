-- ============================================================
-- OTO Magazine — articles テーブル
-- Supabase SQL Editor またはマイグレーションツールで実行してください。
-- ============================================================

-- ── articles テーブル ────────────────────────────────────────
create table if not exists public.articles (
  id           uuid primary key default gen_random_uuid(),
  title        text        not null,
  slug         text        not null unique,
  excerpt      text,
  body         text        not null default '',
  genre        text        not null,
  author       text,
  published_at timestamptz not null default now(),
  cover_image  text,
  reading_time integer,
  created_at   timestamptz not null default now()
);

-- ── インデックス ─────────────────────────────────────────────
-- slug は getArticleBySlug で頻繁に使う
create index if not exists articles_slug_idx
  on public.articles (slug);

-- genre フィルタ用
create index if not exists articles_genre_idx
  on public.articles (genre);

-- 投稿日降順ソート用
create index if not exists articles_published_at_idx
  on public.articles (published_at desc);

-- ── Row Level Security (RLS) ─────────────────────────────────
-- 読み取り専用: 誰でも SELECT 可、INSERT/UPDATE/DELETE は不可
alter table public.articles enable row level security;

-- 匿名ユーザーも含め全員が SELECT できるポリシー
create policy "articles_select_public"
  on public.articles
  for select
  using (true);

-- ── コメント ─────────────────────────────────────────────────
comment on table  public.articles              is 'OTO Magazine の記事';
comment on column public.articles.slug        is 'URL スラッグ (一意)';
comment on column public.articles.genre       is '音楽ジャンル (Rap / Rock / Shoegaze など)';
comment on column public.articles.body        is '本文 (Markdown)';
comment on column public.articles.reading_time is '推定読了時間 (分)';
comment on column public.articles.published_at is '公開日時';
