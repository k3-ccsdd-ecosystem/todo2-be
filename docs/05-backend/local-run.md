# ローカル実行手順: 個人用 ToDo アプリ

## 参照元

- `package.json`
- `src/config.ts`
- `src/server.ts`
- `CLAUDE.md`

## 前提

- ランタイム: Node.js 24 以上（`package.json` の `engines.node` が `>=24`）。TypeScript 5.9 は型の除去で直接実行する。Node.js と npm のほかに要るものは無い。

## 起動

| 手順 | コマンド |
|---|---|
| 依存の導入 | `npm ci` |
| 起動 | `npm start` |
| 起動（ファイルの変更で再起動） | `npm run dev` |

- 待ち受けるポート: 設定値 `PORT`（既定値 `3000`）。`GET /health` が 200 と `{"status":"ok"}` を返す。

## 設定値

| 名前 | 用途 | 既定値 | 秘密情報 |
|---|---|---|---|
| `PORT` | 待ち受けるポート | `3000` | いいえ |
| `CORS_ORIGIN` | 要求を許可する送り元（カンマ区切りで複数） | `http://localhost:5173` | いいえ |
| `DATABASE_PATH` | データベースのファイル（`:memory:` はメモリ上で、停止すると消える） | `:memory:` | いいえ |

## 依存ミドルウェア

該当なし（依存の定義にミドルウェアが無い。SQLite は `node:sqlite` の組み込みで、別のサーバを立てない）。
