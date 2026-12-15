import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { errorBody } from "./errors.ts";
import { createTransactionNameMiddleware } from "./instrumentation.ts";
import { createHealthRoutes } from "./routes/health.ts";
import { createTodoRoutes } from "./routes/todos.ts";

export type AppOptions = {
  db: DatabaseSync;
  corsOrigins: string[];
};

/** Hono のアプリを組み立てる（CORS、ルートの登録、未定義の経路と想定外のエラーのエラー応答） */
export function createApp({ db, corsOrigins }: AppOptions) {
  const app = new Hono();
  app.use("*", cors({ origin: corsOrigins }));
  // ルートの登録より前に、トランザクション名を付ける計装のミドルウェアを登録する
  app.use("*", createTransactionNameMiddleware());
  app.route("/health", createHealthRoutes(db));
  app.route("/todos", createTodoRoutes(db));
  app.notFound((c) => c.json(errorBody("NOT_FOUND", "指定された経路はありません"), 404));
  app.onError((error, c) => {
    console.error(error);
    return c.json(errorBody("INTERNAL_ERROR", "想定外のエラーが起きました"), 500);
  });
  return app;
}
