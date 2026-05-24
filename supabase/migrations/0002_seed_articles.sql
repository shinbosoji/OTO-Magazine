-- ============================================================
-- OTO Magazine — articles シードデータ
-- ダミーデータを Supabase に流し込む際に使用してください。
-- 実行前に 0001_create_articles.sql が適用済みであること。
-- ============================================================

insert into public.articles
  (title, slug, excerpt, body, genre, author, published_at, reading_time)
values
(
  'My Bloody Valentine『Loveless』再考 ― 30年後に聴くシューゲイザーの意味',
  'mbv-loveless-revisited',
  '1991年にリリースされた問題作を、現代の音響技術と批評言語で読み直す試み。',
  'ケヴィン・シールズがギターを持つとき、それはもはや「演奏」ではない。

## 音の物理学

1991年、My Bloody Valentineが『Loveless』をリリースしたとき、評論家たちはその「壁のような音」を語るための言語を持っていなかった。

## ノイズの中の静寂

『Sometimes』における8分間は、現代の耳で聴いても異様なほど静かだ。',
  'Shoegaze',
  'Tanaka Rei',
  '2025-04-18T00:00:00Z',
  12
),
(
  'Kendrick Lamarのリリシズム ― ポエトリーとしてのラップ',
  'kendrick-lamar-lyricism',
  '『DAMN.』から『Mr. Morale』へ。言葉の彫刻家としてのケンドリックを、文学批評の文脈で再評価する。',
  'ラップが文学であるという主張は、もはや挑発的ですらない。

## 語り手という装置

Kendrick Lamarの作品における最も重要な技法は、語り手の多重性にある。',
  'Rap',
  'Yoshida Mao',
  '2025-04-10T00:00:00Z',
  9
),
(
  'Aphex Twin『Selected Ambient Works Vol. II』とその沈黙',
  'aphex-twin-ambient-silence',
  '音楽における「何も起こらないこと」の価値。存在するだけで意味を持つ音のテクスチャーについて。',
  '音楽は何かを「する」必要があるのか。

## 何も起こらないということ

1994年の『Selected Ambient Works Volume II』は、タイトルの大半が無題だ。',
  'Ambient',
  'Yoshida Mao',
  '2025-03-05T00:00:00Z',
  11
)
on conflict (slug) do nothing;
