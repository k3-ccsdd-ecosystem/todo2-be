import { Hono } from "hono";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createTransactionNameMiddleware } from "./instrumentation.ts";

// newrelic は雛形の依存で、手元・CI では読み込めないことがある。付けた名前を確かめるため、
// ここではモックして、ミドルウェアが setTransactionName に渡す値だけを見る。
const { setTransactionName } = vi.hoisted(() => ({ setTransactionName: vi.fn() }));
vi.mock("newrelic", () => ({ default: { setTransactionName } }));

afterEach(() => {
  vi.clearAllMocks();
});

describe("トランザクション名のミドルウェア", () => {
  it("要求に当たったルートのパターンとメソッドで名前を付ける（パスの値を使わない）", async () => {
    const app = new Hono();
    app.use("*", createTransactionNameMiddleware());
    app.get("/todos/:todoId", (c) => c.text("ok"));

    await app.request("/todos/123");

    expect(setTransactionName).toHaveBeenCalledTimes(1);
    expect(setTransactionName).toHaveBeenCalledWith("GET /todos/:todoId");
  });

  it("別のメソッドとパターンでも、そのパターンとメソッドで名前を付ける", async () => {
    const app = new Hono();
    app.use("*", createTransactionNameMiddleware());
    app.post("/todos", (c) => c.body(null, 201));

    await app.request("/todos", { method: "POST" });

    expect(setTransactionName).toHaveBeenCalledWith("POST /todos");
  });

  it("登録したルートに当たらない要求には名前を付けない", async () => {
    const app = new Hono();
    app.use("*", createTransactionNameMiddleware());
    app.get("/todos/:todoId", (c) => c.text("ok"));

    await app.request("/unknown/999");

    expect(setTransactionName).not.toHaveBeenCalled();
  });
});
