# 実行環境要件: 個人用 ToDo アプリ

## 参照元

- `package.json`
- `src/config.ts`
- `src/db.ts`
- `docs/05-backend/persistence.md`

## 実行環境要件

| 項目 | 要件 | 根拠 |
|---|---|---|
| ランタイム | Node.js 24 以上。TypeScript 5.9 を型の除去で直接実行する（起動は `node src/server.ts`）。Node.js と npm のほかに要るものは無い。 | `package.json`（`engines.node` が `>=24`、`type: module`、`scripts.start`） |
| ミドルウェア | 該当なし（永続化は Node.js 組み込みの `node:sqlite` を使い、外部のミドルウェア（データベースサーバ等）を立てない。HTTP は Hono をプロセス内で動かす）。 | `package.json`（`dependencies` に外部サーバが無い）、`docs/05-backend/persistence.md`（保存方式が `node:sqlite`） |
| 設定値・秘密情報 | 環境変数 `PORT`（既定 `3000`）、`CORS_ORIGIN`（既定 `http://localhost:5173`）、`DATABASE_PATH`（既定 `:memory:`）を読み込む。秘密情報は無い。 | `src/config.ts`（`loadConfig` が `process.env` から読む） |
| データ管理 | `DATABASE_PATH` のファイルに SQLite で保存する。既定の `:memory:` はメモリ上で停止すると消える。ファイルにするときは `data/` の下に置く。起動時に未適用のマイグレーション（`migrations/<4 桁の連番>-<名前>.sql`）をファイル名の順に適用する。 | `src/config.ts`（`databasePath`）、`src/db.ts`（`openDatabase`・`migrate`）、`docs/05-backend/persistence.md`（保存先とマイグレーションの方針） |
