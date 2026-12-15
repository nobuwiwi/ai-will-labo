# AI-Will-Labo

AIを使った個人開発ラボのサイト（Astro製）。

## コマンド
- `npm run dev` … 開発サーバー（http://localhost:4321）
- `npm run build` … `dist/` に静的サイトを出力
- `npm run preview` … ビルド結果を確認

## 更新方法
- ブログ記事: `src/content/blog/*.md` を追加（`draft: true` で非公開）
- プロダクト: `src/data/products.json` に追記（status: released / beta / developing / archived）
- サイト名・SNSリンク: `src/consts.ts`
- 公開URL: `astro.config.mjs` の `site`
