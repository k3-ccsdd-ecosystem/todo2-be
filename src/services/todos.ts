import type { DatabaseSync } from "node:sqlite";
import { findAllTodos, type Todo } from "../repositories/todos.ts";

/** タスクの一覧を返す（API-1 / SEQ-1） */
export function listTodos(db: DatabaseSync): Todo[] {
  return findAllTodos(db);
}
