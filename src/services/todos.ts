import type { DatabaseSync } from "node:sqlite";
import { findAllTodos, insertTodo, type Todo } from "../repositories/todos.ts";

/** タスクの一覧を返す（API-1 / SEQ-1） */
export function listTodos(db: DatabaseSync): Todo[] {
  return findAllTodos(db);
}

/** タスクを作成して返す（API-2 / SEQ-2） */
export function createTodo(db: DatabaseSync, todoTitle: string): Todo {
  return insertTodo(db, todoTitle);
}
