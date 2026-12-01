import type { DatabaseSync } from "node:sqlite";
import {
  deleteTodoById,
  findAllTodos,
  insertTodo,
  type Todo,
  updateTodoCompleted,
} from "../repositories/todos.ts";

/** タスクの一覧を返す（API-1 / SEQ-1） */
export function listTodos(db: DatabaseSync): Todo[] {
  return findAllTodos(db);
}

/** タスクを作成して返す（API-2 / SEQ-2） */
export function createTodo(db: DatabaseSync, todoTitle: string): Todo {
  return insertTodo(db, todoTitle);
}

/** タスクの完了状態を更新して返す。対象が無ければ null を返す（API-3 / SEQ-3） */
export function updateTodo(db: DatabaseSync, todoId: number, todoCompleted: boolean): Todo | null {
  return updateTodoCompleted(db, todoId, todoCompleted);
}

/** タスクを削除する。削除できたら true、対象が無ければ false を返す（API-4 / SEQ-4） */
export function deleteTodo(db: DatabaseSync, todoId: number): boolean {
  return deleteTodoById(db, todoId);
}
