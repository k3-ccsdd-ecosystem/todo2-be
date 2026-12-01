# シーケンス図・データフロー: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/data-model.md`
- `docs/04-api/auth-errors.md`

## シーケンス

### SEQ-1: タスク一覧の取得

- API: API-1

```mermaid
sequenceDiagram
    participant クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース
    クライアント->>ルート: GET /todos
    ルート->>サービス: listTodos()
    サービス->>リポジトリ: タスクの一覧を読み取る
    リポジトリ->>データベース: タスクを読み取る
    データベース-->>リポジトリ: タスクの行
    リポジトリ-->>サービス: タスクの一覧
    サービス-->>ルート: タスクの一覧
    ルート-->>クライアント: 200 Todo の配列
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 読み取り |

### SEQ-2: タスクの作成

- API: API-2

```mermaid
sequenceDiagram
    participant クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース
    クライアント->>ルート: POST /todos（TodoCreate）
    ルート->>ルート: 入力検証（todoTitle）
    alt 入力検証の違反
        ルート-->>クライアント: 400 Error
    else 入力が妥当
        ルート->>サービス: createTodo(todoTitle)
        サービス->>リポジトリ: タスクを作成する
        リポジトリ->>データベース: タスクを書き込む
        データベース-->>リポジトリ: 作成したタスクの行
        リポジトリ-->>サービス: 作成したタスク
        サービス-->>ルート: 作成したタスク
        ルート-->>クライアント: 201 Todo
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 作成 |

### SEQ-3: タスクの完了状態の更新

- API: API-3

```mermaid
sequenceDiagram
    participant クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース
    クライアント->>ルート: PATCH /todos/{todoId}（TodoUpdate）
    ルート->>サービス: updateTodo(todoId, todoCompleted)
    サービス->>リポジトリ: タスクの完了状態を更新する
    リポジトリ->>データベース: タスクを更新する
    データベース-->>リポジトリ: 更新の結果
    リポジトリ-->>サービス: 更新したタスク / 対象なし
    alt 対象が無い
        サービス-->>ルート: 対象なし
        ルート-->>クライアント: 404 Error
    else 対象あり
        サービス-->>ルート: 更新したタスク
        ルート-->>クライアント: 200 Todo
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 更新 |

### SEQ-4: タスクの削除

- API: API-4

```mermaid
sequenceDiagram
    participant クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース
    クライアント->>ルート: DELETE /todos/{todoId}
    ルート->>サービス: deleteTodo(todoId)
    サービス->>リポジトリ: タスクを削除する
    リポジトリ->>データベース: タスクを削除する
    データベース-->>リポジトリ: 削除の結果
    リポジトリ-->>サービス: 削除した / 対象なし
    alt 対象が無い
        サービス-->>ルート: 対象なし
        ルート-->>クライアント: 404 Error
    else 対象あり
        サービス-->>ルート: 削除完了
        ルート-->>クライアント: 204（応答本文なし）
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 削除 |
