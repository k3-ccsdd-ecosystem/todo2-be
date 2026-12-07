import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo, deleteTodo, updateTodo } from "./todos.ts";

describe("createTodo", () => {
  it("作成したタスクを未完了（todoCompleted が false）で返す", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    expect(todo).toEqual({ todoId: 1, todoTitle: "牛乳を買う", todoCompleted: false });
    db.close();
  });

  it("タスクを todos に未完了（todoCompleted が 0）で永続化する", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    const rows = db.prepare("SELECT todoId, todoTitle, todoCompleted FROM todos").all();
    expect(rows).toEqual([{ todoId: todo.todoId, todoTitle: "牛乳を買う", todoCompleted: 0 }]);
    db.close();
  });
});

describe("updateTodo", () => {
  it("対象のタスクの完了状態を更新し、更新後のタスクを返す", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    const updated = updateTodo(db, todo.todoId, true);
    expect(updated).toEqual({ todoId: todo.todoId, todoTitle: "牛乳を買う", todoCompleted: true });
    db.close();
  });

  it("更新した完了状態を todos に 0 / 1 で永続化する", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    updateTodo(db, todo.todoId, true);
    const rows = db.prepare("SELECT todoId, todoTitle, todoCompleted FROM todos").all();
    expect(rows).toEqual([{ todoId: todo.todoId, todoTitle: "牛乳を買う", todoCompleted: 1 }]);
    db.close();
  });

  it("対象のタスクが無ければ null を返す", () => {
    const db = openDatabase(":memory:");
    const updated = updateTodo(db, 999, true);
    expect(updated).toBeNull();
    db.close();
  });
});

describe("deleteTodo", () => {
  it("対象のタスクを削除して true を返す", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    const deleted = deleteTodo(db, todo.todoId);
    expect(deleted).toBe(true);
    db.close();
  });

  it("削除したタスクを todos から取り除く", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    deleteTodo(db, todo.todoId);
    const rows = db.prepare("SELECT todoId FROM todos").all();
    expect(rows).toEqual([]);
    db.close();
  });

  it("対象のタスクが無ければ false を返す", () => {
    const db = openDatabase(":memory:");
    const deleted = deleteTodo(db, 999);
    expect(deleted).toBe(false);
    db.close();
  });
});
