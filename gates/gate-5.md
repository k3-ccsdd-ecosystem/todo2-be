# GATE-5: BE 完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 4-2 入力記録 | `docs/04-api/inputs.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |
| 5-1 シーケンス図・データフロー | `docs/05-backend/sequences.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |
| 5-2 永続化設計 | `docs/05-backend/persistence.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |
| 5-5 API テスト結果 | `docs/05-backend/api-test-results.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |
| 5-6 ローカル実行手順 | `docs/05-backend/local-run.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |
| 5-7 実行環境要件 | `docs/05-backend/runtime-requirements.md` | c0d3037aff9dba471bee935c62f0378d0cacf9e4 |

## 機械チェック結果

- 実行日時: 2026-12-07T17:46:01.646Z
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

重大度「高」の指摘はなし。重大度「中」の所見は次の 1 件。

- 重大度: 中。場所: `src/routes/todos.ts` の L20（POST の 400）、L35（PATCH の 404）、L46（DELETE の 404）。反する規則: 構成規約（`CLAUDE.md`）の 3「書き方」が「エラー応答は…本文を `src/errors.ts` の `errorBody` で作り、`c.json(errorBody(…), <ステータス>)` で返す」と定める。確かめた事実: 3 か所とも `errorBody(...)` を呼ばず、`{ code: "...", message: "..." }` のオブジェクトリテラルを直接 `c.json(...)` に渡している。`errorBody` は `{ code, message }` を返すため応答本文の形は同じで、API の試験（API-2、API-3、API-4）と `src/app.test.ts` は合格し判定材料は誤らない。`src/app.ts` の `notFound`（L19）と `onError`（L22）は `errorBody(...)` を使っており、ルートの 3 か所だけ生成の経路が規約と異なる。

整合・準拠の確認では、節構成はテンプレートに一致し記入欄の残りなし、シーケンス（SEQ-1〜SEQ-4）が全 API（API-1〜API-4）を網羅、永続化のスキーマ（todoId / todoTitle / todoCompleted、型 INTEGER / TEXT / INTEGER）がデータモデル概形の ENT-1 と `migrations/0001-create-todos.sql` に一致、API テスト結果の試験名と結果が `test/api/` の 4 ファイルと一致、設定値（`PORT`、`CORS_ORIGIN`、`DATABASE_PATH`）が `src/config.ts` の既定値と一致、API の試験（`test/api/API-<n>.test.ts`）と単体試験（試験名に `API-<n>` を付けない）の分担、未定義の経路（404）と想定外のエラー（500）を `src/app.test.ts` で確認、層の分離（routes / services / repositories）・`create<リソース>Routes(db)` の関数形・相対 import の `.ts` 拡張子・SQL のプレースホルダ（`?`）・enum / namespace の不使用、秘密情報の値の記載なし、を確認した。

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
