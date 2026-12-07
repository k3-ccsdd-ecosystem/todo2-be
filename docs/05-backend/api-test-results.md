# API テスト結果: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/auth-errors.md`

## 実行

- コマンド: `npm test`
- 対象コミット: db18a6e2087aec4485ff99b7df80a9766b882cc8
- 実行日時: 2026-12-08 03:23

## 結果

| API | 試験 | 結果 |
|---|---|---|
| API-1 | API-1: 登録済みのタスクがあるとき 200 と Todo の配列を返す, API-1: タスクが無いとき 200 と空の配列を返す | 合格 |
| API-2 | API-2: 妥当な todoTitle のとき 201 と Todo を返す, API-2: todoTitle が空のとき 400 と Error を返す, API-2: todoTitle が無いとき 400 と Error を返す, API-2: 要求本文が JSON でないとき 400 と Error を返す | 合格 |
| API-3 | API-3: 未完了のタスクを完了にして 200 と Todo を返す, API-3: 完了のタスクを未完了に戻して 200 と Todo を返す, API-3: 対象のタスクが無いとき 404 と Error を返す | 合格 |
| API-4 | API-4: 対象のタスクを削除して 204 を返し応答本文が無い, API-4: 対象のタスクが無いとき 404 と Error を返す | 合格 |
