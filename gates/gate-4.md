# GATE-4: 契約承認

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 入力記録 | `docs/04-api/inputs.md` | ea0694b5f118a28725e52d0332fd99b657b7c5ea |
| データモデル概形 | `docs/04-api/data-model.md` | ea0694b5f118a28725e52d0332fd99b657b7c5ea |
| 認証方式・エラー規約 | `docs/04-api/auth-errors.md` | ea0694b5f118a28725e52d0332fd99b657b7c5ea |
| openapi.yaml | `docs/04-api/openapi.yaml` | ea0694b5f118a28725e52d0332fd99b657b7c5ea |
| 検証結果 | `docs/04-api/contract-check.md` | ea0694b5f118a28725e52d0332fd99b657b7c5ea |

## 機械チェック結果

- 実行日時: 2026-12-01T07:59:18.229Z
- ツール: gate-checker 0.1.0
- 結果: 合格
- 生データ: `gates/gate-4.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 4-2 入力記録 docs/04-api/inputs.md | 合格 | なし |
| 4-3 データモデル概形 docs/04-api/data-model.md | 合格 | なし |
| 4-4 認証方式・エラー規約 docs/04-api/auth-errors.md | 合格 | なし |
| 4-5 openapi.yaml docs/04-api/openapi.yaml | 合格 | なし |
| 4-6 検証結果 docs/04-api/contract-check.md | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全データ要求にエンティティ | 合格 | なし |
| 全エンティティがデータ要求に対応 | 合格 | なし |
| 全データ要求に API | 合格 | なし |
| 全データ要求が対応表にある | 合格 | なし |
| 対応表と openapi.yaml の一致 docs/04-api/contract-check.md | 合格 | なし |

### AI レビューの所見

- [中] `docs/04-api/contract-check.md`: lint のコマンドに `redocly lint docs/04-api/openapi.yaml`、モックサーバのコマンドに `npm run contract` と別々のコマンドを記載。段階 4 文書と構成規約（CLAUDE.md 6 節）では、契約の検証は雛形の `npm run contract` の 1 回の実行で lint とモックサーバの両方を確かめる前提。実際に実行したコマンドと出所が食い違う可能性がある。
- [中] `docs/04-api/contract-check.md`: 対象コミットの一致。確認した結果、openapi.yaml の最新コミットは 597c584 で、検証結果の対象コミット（597c584）と一致しており問題なし。
- [低] `docs/04-api/openapi.yaml`: `servers` の `url: http://localhost` にポートが無く、既定ポート 3000 とずれる。モックサーバの動作には影響しない範囲。
- [低] `docs/04-api/data-model.md`・`docs/04-api/openapi.yaml`: 同一属性（`todoTitle` ほか）の description の表現がスキーマ間で揺れている。整合は取れており誤りではない。
- 成果物間の整合は取れている: DRQ-1〜4 がすべて ENT-1 に対応、API-1〜4 が各 DRQ に 1 対 1 で対応、スキーマ項目名（`todoId`・`todoTitle`・`todoCompleted`）が data-model・fe 画面仕様・openapi で一致、認証なし（CST-1 根拠）と `security: []` が一致、エラー規約（400・404）と openapi の応答・`Error` スキーマが一致。

## 人の判定

- 判定: Go
- 判定者: kokko333
- 日付: 2026-12-01
- 条件: なし
- 理由: PoC の自走のための事前一括承認（2026-11-30）。AI レビューの中程度の所見 2 件は、成果物と照らして問題でないことを確かめた（2026-12-01）

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| openapi.yaml | `docs/04-api/openapi.yaml` | 5-1 データフローとシーケンスの設計、5-5 API テスト、6-1 入力の固定 |
| データモデル概形 | `docs/04-api/data-model.md` | 5-1 データフローとシーケンスの設計、5-2 永続化の設計 |
