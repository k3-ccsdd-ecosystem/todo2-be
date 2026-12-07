# GATE-5: BE 完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 4-2 入力記録 | `docs/04-api/inputs.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |
| 5-1 シーケンス図・データフロー | `docs/05-backend/sequences.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |
| 5-2 永続化設計 | `docs/05-backend/persistence.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |
| 5-5 API テスト結果 | `docs/05-backend/api-test-results.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |
| 5-6 ローカル実行手順 | `docs/05-backend/local-run.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |
| 5-7 実行環境要件 | `docs/05-backend/runtime-requirements.md` | a54d87607ef18d803f135f9a56231d1941cb4d26 |

## 機械チェック結果

- 実行日時: 2026-12-07T18:30:23.654Z
- ツール: gate-checker 0.1.0
- 結果: 合格
- 生データ: `gates/gate-5.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 4-2 入力記録 | 合格 | なし |
| 5-1 シーケンス図・データフロー | 合格 | なし |
| 5-2 永続化設計 | 合格 | なし |
| 5-5 API テスト結果 | 合格 | なし |
| 5-6 ローカル実行手順 | 合格 | なし |
| 5-7 実行環境要件 | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全 API にシーケンス | 合格 | なし |
| 全シーケンスが API を参照 | 合格 | なし |
| 全エンティティを読み書き | 合格 | なし |
| 全エンティティにスキーマ | 合格 | なし |
| 全 API に試験の結果 | 合格 | なし |
| 全 API に呼び出しの例 | 合格 | なし |

### AI レビューの所見

重大度「高」「中」の指摘はなし。重大度「低」の所見は次の 1 件。

- 重大度: 低。場所: `docs/05-backend/runtime-requirements.md` の「参照元」の節（L13〜14）。影響: 次の段階にも製品の振る舞いにも影響しない。確かめた事実: 参照元に `` `package.json` ``、`` `src/config.ts` ``、`` `src/db.ts` ``、`docs/05-backend/persistence.md` の 4 件が並ぶ。テンプレート（`.ccsdd/templates/be/05-backend/runtime-requirements.md`）の例示は `` `package.json` `` と `docs/05-backend/persistence.md` の 2 件だが、追加の 2 件は実行環境要件の根拠として実際に参照されており、`documents.md`（参照元に入力にした成果物のパスを書く）に沿う。対応は不要。

整合・準拠の確認では、節構成はテンプレートに一致し記入欄の残りなし、シーケンス（SEQ-1〜SEQ-4）が全 API（API-1〜API-4）の操作を網羅し、各シーケンスの処理（入力検証、404、201 / 200 / 204）が openapi.yaml の応答と一致、永続化のスキーマ項目（todoId / todoTitle / todoCompleted）がデータモデル概形の ENT-1 の属性とそろい `migrations/0001-create-todos.sql` の列定義と一致、API テスト結果の試験名と結果が `test/api/` の 4 ファイルと一致、設定値（`PORT`、`CORS_ORIGIN`、`DATABASE_PATH`）と既定値が `src/config.ts` と一致、API の試験（`test/api/API-<n>.test.ts`）が `createApp(...).request(...)` と `contractErrors(...)` で契約に照らし、単体試験（試験名に `API-<n>` を付けない）と役割を分担、未定義の経路（404）と想定外のエラー（500）を `src/app.test.ts` で確認、層の分離（routes / services / repositories）・エラー応答を `errorBody` で作り `c.json(errorBody(…), <ステータス>)` で返す形（例外で返さない）・相対 import の `.ts` 拡張子・SQL のプレースホルダ（`?`）・enum / namespace の不使用、秘密情報の値の記載なし、を確認した。

## 人の判定

- 判定: {{Go / 条件付き Go / 保留 / No-Go}}
- 判定者: {{GitHub アカウント}}
- 日付: {{YYYY-MM-DD}}
- 条件: {{条件付き Go の条件、なければ「なし」}}
- 理由: {{判定の理由}}

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| 動く BE（実装済みコード） | `.` | 6-1 入力の固定 |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 6-1 入力の固定 |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 段階 7 |
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 段階 7 |
