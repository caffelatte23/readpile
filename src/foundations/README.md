# readpile デザインシステム（Panda CSS プリセット）

Panda CSS 2.x 用のプリセットです（2.7.0 で `codegen` と `cssgen` の通過を確認済み）。デザインキャンバスの見た目をトークンとレシピにしたもので、ダークとライトの2テーマを持ちます。

## ファイル

| パス | 内容 |
| --- | --- |
| `src/preset.ts` | トークン、セマンティックトークン、テキストスタイル、グローバル CSS、`light` 条件 |
| `src/recipes.ts` | レシピ7個とスロットレシピ4個 |
| `panda.config.ts` | プリセットの読み込み順と `strictTokens` |
| `app/layout.tsx` | `next/font` でのフォント読み込みと `data-theme` の付与 |
| `app/globals.css` | Panda のレイヤー宣言 |

## 導入

```sh
npm i -D @pandacss/dev @pandacss/preset-base @pandacss/preset-panda
npx panda codegen
```

`package.json` の `prepare` に `panda codegen` を入れ、PostCSS か CLI で CSS を生成します。

## 3層の構造

```
tokens（素の値）           gray.950 / stone.50 / amber.500 …
   ↓ 参照
semanticTokens（役割）     bg.canvas / fg.muted / accent.emphasis …   ← テーマで値が切り替わる
   ↓ 参照
recipes（部品）            button / chip / card …
```

- アプリのコードとレシピは**セマンティックトークンだけ**を使います。`gray.950` のような素の値を書かないでください。
- `strictTokens: true` なので、トークンにない値（`#fff`、`13px` など）は型エラーになります。
- プリセットは Panda 既定のカラーパレットを置き換えます。`blue.500` なども型エラーです。spacing や breakpoints は既定のものを使います。

## テーマ

- 既定はダークです。`<html data-theme="light">` でライトに切り替わります。
- テーマごとに値が変わるのはセマンティックトークンだけです。レシピはテーマを意識しません。
- アクセントは用途で2つに分かれています。
  - `accent`：塗り（主ボタン）。上に乗る文字は `accent.fg`。
  - `accent.emphasis`：線・アイコン・選択中の枠・フォーカスリング。ライトでは `amber.500` だと白地で読めないため、`amber.700` に切り替えます。
- 本文と背景の組み合わせは両テーマとも 4.5:1 以上です（`fg.muted` は最も暗い面でもダーク 6.4:1、ライト 4.9:1）。

## レシピ

| 名前 | 用途 | 主な variant |
| --- | --- | --- |
| `button` | 文字ボタン、ボタン風リンク | `variant`: solid / outline / danger、`size`: sm / md / lg |
| `iconButton` | アイコンだけのボタン（`aria-label` 必須） | `size`: sm / md、`active`、`round`（アバター） |
| `chip` | 絞り込みのトグル | `fill`。選択状態は `aria-pressed="true"` / `aria-current` / `data-selected` |
| `tag` | `#rsc` などのタグ | `variant`: solid / outline / add |
| `input` | input / select / textarea | `surface`: canvas / panel、`mono`、`size`: lg |
| `statusDot` | 未読・取得状態の丸 | `tone`: unread / ok / error / none |
| `navLink` | ヘッダーのナビ | 現在のページに `aria-current="page"` |
| `card` | メモカード | slots: root / meta / body / footer、`interactive` |
| `panel` | 設定などの枠付きセクション | slots: root / header / row、`filled`、`tone`: danger |
| `alert` | 一覧やフォームの下のメッセージ | slots: root / title / action、`tone`: danger / success |
| `field` | ラベル＋入力＋補足 | slots: root / label / hint / error |

選択状態を variant ではなく属性で持たせているのは、`<Link>` と `<button>` のどちらでも同じ見た目にでき、アクセシビリティ属性と見た目がずれないためです。

## 使い方

```tsx
import { css } from "@/styled-system/css";
import { button, chip, card } from "@/styled-system/recipes";

<h1 className={css({ textStyle: "heading.md" })}>今日のフィード</h1>

<Link href="?filter=unread" className={chip()} aria-current={filter === "unread"}>未読</Link>

<button className={button({ variant: "solid", size: "lg" })}>追加して取得を開始</button>

const c = card({ interactive: true });
<Link href={`/articles/${id}`} className={c.root}>
  <div className={c.meta}><span>#cache</span><span>10/07</span></div>
  <p className={c.body}>{body}</p>
  <div className={c.footer}>{articleTitle}</div>
</Link>
```

## テキストスタイル

| 名前 | 大きさ / 太さ | 用途 |
| --- | --- | --- |
| `display` | 40px / 700 | 記事ページのタイトル |
| `heading.lg` | 32px / 700 | モーダルのタイトル、初回画面 |
| `heading.md` | 28px / 700 | ページの h1 |
| `heading.sm` | 18px / 700 | セクションの h2 |
| `title` | 18px / 500 | 一覧の記事タイトル |
| `body` / `body.sm` | 15px / 14px | 本文 |
| `reading` | 17px、行間 1.9 | 記事の要約 |
| `caption` | 13px | 補足 |
| `meta` | 等幅 12px | 「Zenn · 4時間前」 |
| `label` | 等幅 12px、大文字、字間 0.08em | 「SOURCES」などの見出しラベル |
