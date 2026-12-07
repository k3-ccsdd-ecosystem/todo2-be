import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo } from "./todos.ts";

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
