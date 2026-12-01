# GATE-5: BE 完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 4-2 入力記録 | `docs/04-api/inputs.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |
| 5-1 シーケンス図・データフロー | `docs/05-backend/sequences.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |
| 5-2 永続化設計 | `docs/05-backend/persistence.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |
| 5-5 API テスト結果 | `docs/05-backend/api-test-results.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |
| 5-6 ローカル実行手順 | `docs/05-backend/local-run.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |
| 5-7 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 1d3dc9ced2574edeb23e2c8b5ebde9e891247d94 |

## 機械チェック結果

- 実行日時: 2026-12-01T12:23:28.316Z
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

### AI レビューの所見

重大度「高」「中」の指摘はなし。重大度「低」の所見は次の 3 件。

- `docs/05-backend/local-run.md` の「参照元」に、テンプレート既定の `package.json`・`CLAUDE.md` に加えて `src/config.ts`・`src/server.ts` がある。設定値の根拠として挙げたもので内容は妥当。機械チェックの合否には影響しない。
- `docs/05-backend/runtime-requirements.md` の「参照元」に、テンプレート既定の `package.json`・`docs/05-backend/persistence.md` に加えて `src/config.ts`・`src/db.ts` がある。表の「根拠」列と対応しており内容は妥当。
- `docs/05-backend/sequences.md` で SEQ-2（POST）のみ入力検証（400）の分岐を持ち、SEQ-3（PATCH）は持たない。openapi.yaml が POST に 400 を定義し PATCH に定義しないことと整合しており、誤りではない。

整合・準拠の確認では、節構成はテンプレートに一致し記入欄の残りなし、シーケンス（SEQ-1〜4）が全 API（API-1〜4）を網羅、永続化のスキーマがデータモデル概形の ENT-1 と実マイグレーションに一致、API テスト結果の試験名が実コードと一致、設定値が `src/config.ts` の既定値と一致、秘密情報の値の記載なし、を確認した。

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
