# todo2-be

簡易 ToDo アプリ（個人の利用者が、タスクの追加・完了・削除・一覧の 4 機能で自分 1 人分のタスクをブラウザから管理する）の be リポジトリ。CCSDD エコシステム（Claude Code を前提にしたスペック駆動開発）の段階 4（API 契約）と段階 5（BE 設計・実装）の成果物、判定記録、コードを置く。[template-be](https://github.com/k3-ccsdd-ecosystem/template-be) から作り、[core](https://github.com/k3-ccsdd-ecosystem/core) の配布物（`.ccsdd/`、`.claude/`、`core.lock`）を持つ。入力の fe リポジトリは [todo2-fe](https://github.com/k3-ccsdd-ecosystem/todo2-fe)、spec リポジトリは [todo2-spec](https://github.com/k3-ccsdd-ecosystem/todo2-spec)。

この README の構成:

1. 依存の導入、起動、段階の進め方
2. ディレクトリとファイル
3. CI と ruleset
4. core への追従
5. ライセンス

段階の進め方と判定は `.ccsdd/docs/` にある（段階ごとの小項目は [`stages/`](./.ccsdd/docs/stages/)、判定の流れと完了条件は [`gates.md`](./.ccsdd/docs/gates.md)、gate-checker の使い方は [`gate-checker.md`](./.ccsdd/docs/gate-checker.md)、ID は [`ids.md`](./.ccsdd/docs/ids.md)）。コードの置き場、書き方、コマンド、ローカルでの起動の形（ポート、設定値）は [CLAUDE.md](./CLAUDE.md)（構成規約）。雛形で置いた暫定の決定（TB 系）は template-be の [docs/decisions-local.md](https://github.com/k3-ccsdd-ecosystem/template-be/blob/main/docs/decisions-local.md)。

## 1. 依存の導入、起動、段階の進め方

前提は git、gh（認証済み）、Node.js 24 以上、Claude Code。

1. 依存を入れる: `npm ci`
2. ローカルで起動する。ポートと設定値は [CLAUDE.md](./CLAUDE.md) の 7 節:

   ```bash
   npm start   # http://localhost:3000
   ```

3. 段階を進める。起動の前にローカルの main を最新にする:

   ```bash
   git switch main
   git pull --ff-only origin main
   bash .ccsdd/scripts/run-stage.sh 4 4-2 "k3-ccsdd-ecosystem/todo2-fe"
   ```

- 3: 段階 4 は、fe の GATE-3 の PR がマージされてから始める。小項目の順序と引数は [`.ccsdd/docs/stages/stage-04.md`](./.ccsdd/docs/stages/stage-04.md) の「作業の進め方」、段階 5 は [`stage-05.md`](./.ccsdd/docs/stages/stage-05.md) の「作業の進め方」。`run-stage.sh` は作業ツリーの `.claude/` の設定と skill で起動する

## 2. ディレクトリとファイル

配置の意味は [core の README の「構成」](https://github.com/k3-ccsdd-ecosystem/core#構成)と、`CLAUDE.md` の 2 節にある。この表は変更のしかたを示す。

| パス | 中身 | 変更のしかた |
|---|---|---|
| `src/` | アプリのコード | 実装ループが足す |
| `migrations/` | マイグレーション | 実装ループが足す |
| `test/api/` | API の試験 | 小項目 5-5 が作る |
| `docs/04-api/` | 段階 4 の成果物 | skill が作る |
| `docs/05-backend/` | 段階 5 の成果物 | skill が作る |
| `gates/` | 判定記録と機械チェックの結果 | skill と判定者 |
| `.ccsdd/` | core の配布物、実行記録（`runs/`）、入力の取り出し先（`inputs/`） | 手で変えない |
| `.claude/` | AI 設定 | 手で変えない |
| `core.lock` | 配布元の core のコミットとファイルの hash | 手で変えない |
| `CLAUDE.md` | 構成規約 | 雛形に合わせる |
| `package.json`、`package-lock.json`、`tsconfig.json`、`tsconfig.build.json`、`biome.json`、`vitest.config.ts` | 依存とビルド・試験・lint の設定 | 雛形に合わせる |
| `scripts/`、`test/contract.ts`、`test/fixtures/` | 契約の検証とモックサーバのコマンド、応答と契約の照合 | 雛形に合わせる |
| `.github/workflows/` | CI | 雛形に合わせる |
| `.github/rulesets/` | ruleset の定義 | 雛形に合わせる |

- `.ccsdd/`、`.claude/`、`core.lock` は core から配る。CI が手の変更を検出する（3 節）。直したい点は core へ Issue か PR を出す（D5）
- `src/` の骨組みは、アプリの組み立て（`app.ts`）、起動（`server.ts`）、設定値（`config.ts`）、データベースとマイグレーション（`db.ts`）、ヘルスチェック（`routes/health.ts`）
- `.gitignore` で、依存とビルドの出力、データベースのファイル（`data/`）、入力の取り出し先（`.ccsdd/inputs/`）、実行記録（`.ccsdd/runs/`）、秘密情報（`.env` 系）をコミットから外す
- 各ディレクトリの `.gitkeep` は、空のディレクトリを git に残すための空ファイル

## 3. CI と ruleset

| 名前 | 種類 | 内容 |
|---|---|---|
| `core-lock` | CI の job | 配布物と `core.lock` の一致 |
| `gate-check` | CI の job | 成果物と判定記録の検査 |
| `stage-issues` | CI の job | 段階の実装の Issue がすべて閉じている |
| `pr-body` | CI の job | 実装の PR の本文の検査 |
| `code-check` | CI の job | lint、型検査、単体試験と API の試験、ビルド |
| `contract` | CI の job | 契約の検証（OpenAPI の lint とモックサーバの起動） |
| `be-start` | CI の job | BE の起動 |
| `close-issues` | CI の job | 既定のブランチ以外へマージした PR の、本文の `Closes #<番号>` の Issue を閉じる |
| `main` | ruleset | 削除・force push の禁止、PR 必須、必須チェック |
| `stage` | ruleset | `stage-*` と `issue-*` の force push の禁止 |

PR の種類（[`gates.md`](./.ccsdd/docs/gates.md) の「PR ごとの検査」）ごとに動く job:

| job | 実装の PR | 判定の PR | その他の PR | main への push |
|---|---|---|---|---|
| `core-lock` | ○ | ○ | ○ | ○ |
| `gate-check` | 判定記録がある段階 | 判定記録がある段階と n | 判定記録がある段階 | 判定記録がある段階 |
| `stage-issues` | — | ○ | — | — |
| `pr-body` | ○ | — | — | — |
| `code-check` | ○ | ○ | ○ | ○ |
| `contract` | ○ | ○ | ○ | ○ |
| `be-start` | ○ | ○ | ○ | ○ |

- PR の種類: 実装の PR は `issue-<番号>` から、判定の PR は `stage-<n>` から、その他の PR（初期化の `init/todo2-be`、core への追従など）はそれ以外のブランチから出る
- `core-lock`: `core.lock` の `commit` の core を取得し、その `scripts/sync-core.sh --check --type be` で、`.ccsdd/` と `.claude/` の配布物（`runs/` と `inputs/` を除く）を `core.lock` と照合する
- `gate-check`: 判定記録 `gates/gate-<n>.md` がある段階と、判定の PR ならその段階 n で、`node .ccsdd/gate-checker/dist/gate-check.mjs --stage <n> --root . --record --no-write` を実行する。どちらも無ければ検査しない。入力記録の固定先は、認証情報なしで `https://github.com/<リポジトリ>.git` から取得する（TB21）
- `stage-issues`: ラベル `stage-<n>` の開いている Issue が 0 件であることを確かめる。段階 4 には実装の Issue が無く、0 件で合格になる
- `pr-body`: Issue（`issue-<番号>` の番号）を `gh issue view` で読み、Issue のラベル `stage-<n>` の段階で `gate-check --pr-body --issue` を実行する。workflow `pr-body` にあり、PR の本文を編集したときも動く（TB22）
- `code-check`: `npm ci` の後に `npm run lint`、`npm run typecheck`、`npm test`、`npm run build` を実行する
- `contract`: `npm run contract` を実行する。`docs/04-api/openapi.yaml` があれば、Redocly CLI の lint（recommended の規則）と、モックサーバの起動を確かめ、どちらかが不合格なら不合格になる。無ければ検証せずに合格になる（TB12、TB23）
- `be-start`: ローカルでの起動の形（`npm ci` → `npm start`）で、`PORT=3000`、`CORS_ORIGIN=http://localhost:5173` として起動し、`GET /health` が応答し、その送り元に `access-control-allow-origin` を返すことを確かめる
- `close-issues`: 実装の PR（`issue-<n>` → `stage-<n>`）のマージで、本文の closing keywords（`Closes #<番号>` など）の Issue を閉じる。GitHub は既定のブランチ以外へのマージでは closing keywords で Issue を閉じない（TB15）
- 判定の PR（`stage-<n>` → main）は、判定者が判定記録の「人の判定」を書くまで `gate-check` が不合格になる。書いて CI が合格したら、判定者がマージする
- ruleset `main` の必須チェックは、PR で動く job のすべて（`core-lock`、`gate-check`、`stage-issues`、`pr-body`、`code-check`、`contract`、`be-start`）。条件に当たらずに動かなかった job（skipped）は、GitHub が合格として扱う。承認の件数は 0（TB16）
- `stage-<n>` への実装の PR には必須チェックを置かない（作業ブランチには skill が直接 push する）。人が CI の合格を確かめてからマージし、判定の PR で同じ検査が必須になる
- `stage-<n>` と `issue-<n>` はマージ後に GitHub の自動削除（`delete_branch_on_merge`）で消える。ruleset `stage` は削除を禁止しない

## 4. core への追従

core を更新したら、このリポジトリに配り直す。手順は [template-be の README](https://github.com/k3-ccsdd-ecosystem/template-be) の「core への追従」。

## 5. ライセンス

LICENSE を置かない（全権利保留）。
