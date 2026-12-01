import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { listTodos } from "../services/todos.ts";

/** /todos のルート */
export function createTodoRoutes(db: DatabaseSync) {
  // GET /todos: タスク一覧の取得（API-1 / SEQ-1）
  return new Hono().get("/", (c) => {
    const todos = listTodos(db);
    return c.json(todos);
  });
}
