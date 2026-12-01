# API テスト結果: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/auth-errors.md`

## 実行

- コマンド: `npm test`
- 対象コミット: 0ac72dbadcc14fc4fa4d8093f1f1300b13ef09d3
- 実行日時: 2026-12-01 21:15

## 結果

| API | 試験 | 結果 |
|---|---|---|
| API-1 | API-1: 登録済みのタスクの一覧を 200 と Todo の配列で返す, API-1: タスクが無いとき 200 と空の配列を返す | 合格 |
| API-2 | API-2: 妥当な todoTitle で未完了のタスクを作成し 201 と Todo を返す, API-2: todoTitle が空のとき 400 と Error を返す, API-2: todoTitle が無いとき 400 と Error を返す, API-2: 要求本文が JSON でないとき 400 と Error を返す | 合格 |
| API-3 | API-3: 未完了のタスクを完了にして 200 と Todo を返す, API-3: 完了のタスクを未完了に戻して 200 と Todo を返す, API-3: 対象のタスクが無いとき 404 と Error を返す | 合格 |
| API-4 | API-4: 対象のタスクを削除して 204 を返し応答本文が無い, API-4: 対象のタスクが無いとき 404 と Error を返す | 合格 |
