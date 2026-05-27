import { greet } from "./greet.js";
import { getVersion } from "./version.js";
import { Router, type Handler, type JsonResponse } from "./router.js";

const health: Handler = () => ({
  status: 200,
  body: { status: "ok", uptime: process.uptime() },
});

const version: Handler = () => ({
  status: 200,
  body: { version: getVersion() },
});

const greetHandler: Handler = ({ query, body, method }) => {
  let name = query.name;
  let shout = query.shout === "true" || query.shout === "1";

  if (method === "POST" && body) {
    try {
      const parsed = JSON.parse(body) as { name?: unknown; shout?: unknown };
      if (typeof parsed.name === "string") name = parsed.name;
      if (typeof parsed.shout === "boolean") shout = parsed.shout;
    } catch {
      return { status: 400, body: { error: "Invalid JSON body" } };
    }
  }

  return { status: 200, body: { message: greet({ name, shout }) } };
};

export function buildRouter(): Router {
  const router = new Router();
  router.get("/health", health);
  router.get("/version", version);
  router.get("/greet", greetHandler);
  router.post("/greet", greetHandler);
  return router;
}

export const notFound: JsonResponse = {
  status: 404,
  body: { error: "Not Found" },
};
