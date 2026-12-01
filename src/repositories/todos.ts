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

/** タスクを未完了（0）で書き込み、作成したタスクを返す */
export function insertTodo(db: DatabaseSync, todoTitle: string): Todo {
  const result = db
    .prepare("INSERT INTO todos (todoTitle, todoCompleted) VALUES (?, ?)")
    .run(todoTitle, 0);
  return {
    todoId: Number(result.lastInsertRowid),
    todoTitle,
    todoCompleted: false,
  };
}

/** タスクの完了状態を更新し、更新後のタスクを返す。対象が無ければ null を返す */
export function updateTodoCompleted(
  db: DatabaseSync,
  todoId: number,
  todoCompleted: boolean,
): Todo | null {
  const result = db
    .prepare("UPDATE todos SET todoCompleted = ? WHERE todoId = ?")
    .run(todoCompleted ? 1 : 0, todoId);
  if (result.changes === 0) {
    return null;
  }
  const row = db
    .prepare("SELECT todoId, todoTitle, todoCompleted FROM todos WHERE todoId = ?")
    .get(todoId) as { todoId: number; todoTitle: string; todoCompleted: number };
  return {
    todoId: Number(row.todoId),
    todoTitle: String(row.todoTitle),
    todoCompleted: row.todoCompleted === 1,
  };
}

/** タスクを削除する。削除できたら true、対象が無ければ false を返す */
export function deleteTodoById(db: DatabaseSync, todoId: number): boolean {
  const result = db.prepare("DELETE FROM todos WHERE todoId = ?").run(todoId);
  return result.changes > 0;
}
