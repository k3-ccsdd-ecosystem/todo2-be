import type { MiddlewareHandler } from "hono";

/** New Relic の API のうち、この計装が使う部分（計装が読み込まれた環境でだけ在る） */
type NewRelicApi = { setTransactionName: (name: string) => void };

// 計装（New Relic の APM エージェント）の読み込みと環境変数は infra が持ち、起動の引数
// --import newrelic/esm-loader.mjs でエージェントを読み込む。依存（newrelic）は雛形が持つ。
// エージェントを読み込んでいない環境（手元・CI の試験、ライセンスキーが無い起動）では
// newrelic を読み込めないため、読み込めないときは null にして何もしない。こうして計装を
// 入れる前と同じに起動・試験できる。読み込みは 1 回だけ試し、結果を使い回す。
let apiPromise: Promise<NewRelicApi | null> | undefined;

function loadNewRelic(): Promise<NewRelicApi | null> {
  if (apiPromise === undefined) {
    // specifier を変数にして、newrelic が無い環境でも型検査が通るようにする
    const moduleName: string = "newrelic";
    apiPromise = import(moduleName)
      .then((module: { default: NewRelicApi }) => module.default)
      .catch(() => null);
  }
  return apiPromise;
}

/**
 * 要求に当たったルートのパターンとメソッドで New Relic のトランザクション名を付けるミドルウェア。
 * src/app.ts でルートの登録より前に登録する。名前には当たったルートのパターン（例:
 * /todos/:todoId）を使い、実際のパス（ID などの値）を使わない。登録したルートに当たらない
 * 要求（未定義の経路）には名前を付けない（ミドルウェアだけが当たるため）。
 */
export function createTransactionNameMiddleware(): MiddlewareHandler {
  return async (c, next) => {
    await next();
    // ミドルウェア（method が ALL）を除き、当たった具体的なルートの最後のものを使う
    const route = c.req.matchedRoutes.findLast((matched) => matched.method !== "ALL");
    if (route === undefined) {
      return;
    }
    const newrelic = await loadNewRelic();
    newrelic?.setTransactionName(`${route.method} ${route.path}`);
  };
}
