import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

function appWithDb() {
  const db = openDatabase(":memory:");
  return { app: createApp({ db, corsOrigins: [] }), db };
}

describe("API-1: タスク一覧の取得", () => {
  it("API-1: 登録済みのタスクがあるとき 200 と Todo の配列を返す", async () => {
    const { app, db } = appWithDb();
    db.prepare("INSERT INTO todos (todoTitle, todoCompleted) VALUES (?, ?)").run("牛乳を買う", 0);
    db.prepare("INSERT INTO todos (todoTitle, todoCompleted) VALUES (?, ?)").run(
      "資料を提出する",
      1,
    );
    const res = await app.request("/todos");
    expect(res.status).toBe(200);
    expect(await contractErrors(res, "get", "/todos")).toEqual([]);
  });

  it("API-1: タスクが無いとき 200 と空の配列を返す", async () => {
    const { app } = appWithDb();
    const res = await app.request("/todos");
    expect(res.status).toBe(200);
    expect(await contractErrors(res.clone(), "get", "/todos")).toEqual([]);
    expect(await res.json()).toEqual([]);
  });
});
