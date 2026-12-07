# ローカル実行手順: 個人用 ToDo アプリ

## 参照元

- `package.json`
- `src/config.ts`
- `src/server.ts`
- `CLAUDE.md`
- `docs/04-api/openapi.yaml`

## 前提

- ランタイム: Node.js 24（`package.json` の `engines.node` は `>=24`）。TypeScript 5.9 を型の除去で直接実行する。Node.js と npm のほかに要るものは無い
- 実行する場所: このリポジトリのクローンのルート。コマンドは bash（Git Bash など。`run-stage.sh` を実行する端末と同じ）で実行する

## 起動

| 手順 | コマンド |
|---|---|
| 依存を導入する | `npm ci` |
| 起動する | `npm start` |
| 止める | 起動した端末で Ctrl+C |

- 待ち受けるポート: `PORT`（既定値 `3000`）
- 基底の URL: `http://localhost:3000`

## API の呼び出し

BE を起動した端末とは別の端末で、クローンのルートから実行する。

- ヘルスチェック: `curl -s http://localhost:3000/health`（200 と `{"status":"ok"}` が返る）

| API | 操作 | コマンド |
|---|---|---|
| API-1 | GET /todos | `curl -s http://localhost:3000/todos` |
| API-2 | POST /todos | `curl -s -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"todoTitle":"牛乳を買う"}'` |
| API-3 | PATCH /todos/{todoId} | `curl -s -X PATCH http://localhost:3000/todos/1 -H "Content-Type: application/json" -d '{"todoCompleted":true}'` |
| API-4 | DELETE /todos/{todoId} | `curl -s -X DELETE http://localhost:3000/todos/1` |

- 認証: openapi.yaml の `security` は空（認証なし）のため、要求に認証の値を付けない

## 設定値

| 名前 | 用途 | 既定値 | 秘密情報 |
|---|---|---|---|
| `PORT` | 待ち受けるポート | `3000` | いいえ |
| `CORS_ORIGIN` | 要求を許可する送り元（カンマ区切りで複数） | `http://localhost:5173` | いいえ |
| `DATABASE_PATH` | データベースのファイル（`:memory:` はメモリ上で、停止すると消える） | `:memory:` | いいえ |

- 変え方: 起動のコマンドの前に `<名前>=<値>` を付ける（bash での書き方。例: `PORT=3001 npm start`。複数なら空白で区切って並べる）

## 依存ミドルウェア

該当なし（依存の定義にミドルウェアが無い。永続化は Node.js 組み込みの SQLite（`node:sqlite`）で、別に起動するミドルウェアは無い）。
