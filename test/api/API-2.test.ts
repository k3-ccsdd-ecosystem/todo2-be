import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

function appWithDb() {
  const db = openDatabase(":memory:");
  return { app: createApp({ db, corsOrigins: [] }), db };
}

function postTodo(body: unknown) {
  return new Request("http://localhost/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("API-2: タスクの作成", () => {
  it("API-2: 妥当な todoTitle で未完了のタスクを作成し 201 と Todo を返す", async () => {
    const { app, db } = appWithDb();
    const res = await app.request(postTodo({ todoTitle: "牛乳を買う" }));
    expect(res.status).toBe(201);
    expect(await contractErrors(res.clone(), "post", "/todos")).toEqual([]);
    expect(await res.json()).toEqual({
      todoId: 1,
      todoTitle: "牛乳を買う",
      todoCompleted: false,
    });
    // データベースにも保存されている
    const rows = db.prepare("SELECT todoTitle, todoCompleted FROM todos").all();
    expect(rows).toEqual([{ todoTitle: "牛乳を買う", todoCompleted: 0 }]);
  });

  it("API-2: todoTitle が空のとき 400 と Error を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request(postTodo({ todoTitle: "" }));
    expect(res.status).toBe(400);
    expect(await contractErrors(res.clone(), "post", "/todos")).toEqual([]);
    expect(await res.json()).toMatchObject({ code: "VALIDATION_ERROR" });
  });

  it("API-2: todoTitle が無いとき 400 と Error を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request(postTodo({}));
    expect(res.status).toBe(400);
    expect(await contractErrors(res.clone(), "post", "/todos")).toEqual([]);
    expect(await res.json()).toMatchObject({ code: "VALIDATION_ERROR" });
  });

  it("API-2: 要求本文が JSON でないとき 400 と Error を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request(
      new Request("http://localhost/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{",
      }),
    );
    expect(res.status).toBe(400);
    expect(await contractErrors(res.clone(), "post", "/todos")).toEqual([]);
    expect(await res.json()).toMatchObject({ code: "VALIDATION_ERROR" });
  });
});
