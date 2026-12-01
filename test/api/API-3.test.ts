import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

function appWithDb() {
  const db = openDatabase(":memory:");
  return { app: createApp({ db, corsOrigins: [] }), db };
}

/** 完了状態 completed のタスクを 1 件挿入し、その todoId を返す */
function seedTodo(db: ReturnType<typeof openDatabase>, todoTitle: string, completed: boolean) {
  const result = db
    .prepare("INSERT INTO todos (todoTitle, todoCompleted) VALUES (?, ?)")
    .run(todoTitle, completed ? 1 : 0);
  return Number(result.lastInsertRowid);
}

function patchTodo(todoId: number | string, body: unknown) {
  return new Request(`http://localhost/todos/${todoId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("API-3: タスクの完了状態の更新", () => {
  it("API-3: 未完了のタスクを完了にして 200 と Todo を返す", async () => {
    const { app, db } = appWithDb();
    const todoId = seedTodo(db, "牛乳を買う", false);
    const res = await app.request(patchTodo(todoId, { todoCompleted: true }));
    expect(res.status).toBe(200);
    expect(await contractErrors(res.clone(), "patch", "/todos/{todoId}")).toEqual([]);
    expect(await res.json()).toEqual({
      todoId,
      todoTitle: "牛乳を買う",
      todoCompleted: true,
    });
    // データベースにも反映されている
    const rows = db.prepare("SELECT todoCompleted FROM todos WHERE todoId = ?").all(todoId);
    expect(rows).toEqual([{ todoCompleted: 1 }]);
  });

  it("API-3: 完了のタスクを未完了に戻して 200 と Todo を返す", async () => {
    const { app, db } = appWithDb();
    const todoId = seedTodo(db, "資料を提出する", true);
    const res = await app.request(patchTodo(todoId, { todoCompleted: false }));
    expect(res.status).toBe(200);
    expect(await contractErrors(res.clone(), "patch", "/todos/{todoId}")).toEqual([]);
    expect(await res.json()).toEqual({
      todoId,
      todoTitle: "資料を提出する",
      todoCompleted: false,
    });
    // データベースにも反映されている
    const rows = db.prepare("SELECT todoCompleted FROM todos WHERE todoId = ?").all(todoId);
    expect(rows).toEqual([{ todoCompleted: 0 }]);
  });

  it("API-3: 対象のタスクが無いとき 404 と Error を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request(patchTodo(999, { todoCompleted: true }));
    expect(res.status).toBe(404);
    expect(await contractErrors(res.clone(), "patch", "/todos/{todoId}")).toEqual([]);
    expect(await res.json()).toMatchObject({ code: "NOT_FOUND" });
  });
});
