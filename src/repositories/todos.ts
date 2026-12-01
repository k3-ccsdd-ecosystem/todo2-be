import type { DatabaseSync } from "node:sqlite";

/** タスク（ENT-1）。todoCompleted は真偽値で持つ（保存先は INTEGER の 0 / 1） */
export type Todo = {
  todoId: number;
  todoTitle: string;
  todoCompleted: boolean;
};

/** タスクの一覧を todoId の昇順で読み取る */
export function findAllTodos(db: DatabaseSync): Todo[] {
  const rows = db
    .prepare("SELECT todoId, todoTitle, todoCompleted FROM todos ORDER BY todoId")
    .all();
  return rows.map((row) => ({
    todoId: Number(row.todoId),
    todoTitle: String(row.todoTitle),
    todoCompleted: row.todoCompleted === 1,
  }));
}
