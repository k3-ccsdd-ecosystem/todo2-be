import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { createTodo, listTodos, updateTodo } from "../services/todos.ts";

/** /todos のルート */
export function createTodoRoutes(db: DatabaseSync) {
  return (
    new Hono()
      // GET /todos: タスク一覧の取得（API-1 / SEQ-1）
      .get("/", (c) => {
        const todos = listTodos(db);
        return c.json(todos);
      })
      // POST /todos: タスクの作成（API-2 / SEQ-2）
      .post("/", async (c) => {
        // 入力検証（todoTitle）。違反なら 400 Error（SEQ-2）
        const body = await c.req.json().catch(() => null);
        const todoTitle = (body as { todoTitle?: unknown } | null)?.todoTitle;
        if (typeof todoTitle !== "string" || todoTitle.trim() === "") {
          return c.json({ code: "VALIDATION_ERROR", message: "タスク名を入力してください" }, 400);
        }
        // 入力が妥当: サービス → リポジトリ → データベース
        const todo = createTodo(db, todoTitle);
        return c.json(todo, 201);
      })
      // PATCH /todos/{todoId}: タスクの完了状態の更新（API-3 / SEQ-3）
      .patch("/:todoId", async (c) => {
        const todoId = Number(c.req.param("todoId"));
        const body = await c.req.json().catch(() => null);
        const todoCompleted = (body as { todoCompleted?: unknown } | null)?.todoCompleted === true;
        // ルート → サービス → リポジトリ → データベース
        const todo = updateTodo(db, todoId, todoCompleted);
        // 対象なしなら 404、対象ありなら 200（SEQ-3）
        if (todo === null) {
          return c.json({ code: "NOT_FOUND", message: "指定されたタスクが見つかりません" }, 404);
        }
        return c.json(todo);
      })
  );
}
