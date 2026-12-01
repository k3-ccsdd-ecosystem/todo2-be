# 検証結果: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/inputs.md`
- （入力）3-9 データ要求一覧

## lint

- lint のコマンド: redocly lint docs/04-api/openapi.yaml
- lint の結果: 合格
- 対象コミット: 597c5840c7cbfeebb8e85b16ff4f47720cc516f7
- lint の指摘: なし

## モックサーバ

- モックサーバのコマンド: npm run contract（@scalar/mock-server で docs/04-api/openapi.yaml を起動し、応答を確かめる）
- モックサーバの結果: 合格
- モックサーバの指摘: なし

## 画面と API の対応

| データ要求 | 画面 | API |
|---|---|---|
| DRQ-1 | SCR-1 | API-1 |
| DRQ-2 | SCR-1 | API-2 |
| DRQ-3 | SCR-1 | API-3 |
| DRQ-4 | SCR-1 | API-4 |
