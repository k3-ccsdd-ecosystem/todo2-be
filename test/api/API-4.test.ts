import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

function appWithDb() {
  const db = openDatabase(":memory:");
  return { app: createApp({ db, corsOrigins: [] }), db };
}

/** タスクを 1 件挿入し、その todoId を返す */
function seedTodo(db: ReturnType<typeof openDatabase>, todoTitle: string) {
  const result = db
    .prepare("INSERT INTO todos (todoTitle, todoCompleted) VALUES (?, ?)")
    .run(todoTitle, 0);
  return Number(result.lastInsertRowid);
}

function deleteTodoRequest(todoId: number | string) {
  return new Request(`http://localhost/todos/${todoId}`, { method: "DELETE" });
}

describe("API-4: タスクの削除", () => {
  it("API-4: 対象のタスクを削除して 204 を返し応答本文が無い", async () => {
    const { app, db } = appWithDb();
    const todoId = seedTodo(db, "牛乳を買う");
    const res = await app.request(deleteTodoRequest(todoId));
    expect(res.status).toBe(204);
    expect(await contractErrors(res.clone(), "delete", "/todos/{todoId}")).toEqual([]);
    expect(await res.text()).toBe("");
    // データベースからも削除されている
    const rows = db.prepare("SELECT todoId FROM todos WHERE todoId = ?").all(todoId);
    expect(rows).toEqual([]);
  });

  it("API-4: 対象のタスクが無いとき 404 と Error を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request(deleteTodoRequest(999));
    expect(res.status).toBe(404);
    expect(await contractErrors(res.clone(), "delete", "/todos/{todoId}")).toEqual([]);
    expect(await res.json()).toMatchObject({ code: "NOT_FOUND" });
  });
});
