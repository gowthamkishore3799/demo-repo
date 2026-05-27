import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { buildRouter, notFound } from "./handlers.js";
import type { JsonResponse, RequestContext } from "./router.js";

const MAX_BODY_BYTES = 1024 * 1024;

function parseQuery(url: string): { path: string; query: Record<string, string> } {
  const [path, search = ""] = url.split("?");
  const query: Record<string, string> = {};
  if (search) {
    for (const pair of search.split("&")) {
      if (!pair) continue;
      const [k, v = ""] = pair.split("=");
      query[decodeURIComponent(k)] = decodeURIComponent(v);
    }
  }
  return { path, query };
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function send(res: ServerResponse, response: JsonResponse): void {
  const status = response.status ?? 200;
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(response.body));
}

export function createApp(): Server {
  const router = buildRouter();

  return createServer(async (req, res) => {
    try {
      const method = req.method ?? "GET";
      const { path, query } = parseQuery(req.url ?? "/");
      const handler = router.match(method, path);

      if (!handler) {
        send(res, notFound);
        return;
      }

      const body = method === "GET" || method === "HEAD" ? "" : await readBody(req);
      const ctx: RequestContext = { method, path, query, body, req, res };
      const result = await handler(ctx);
      send(res, result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Internal error";
      send(res, { status: 500, body: { error: message } });
    }
  });
}

export function startServer(port: number, host = "127.0.0.1"): Promise<Server> {
  const server = createApp();
  return new Promise((resolve) => {
    server.listen(port, host, () => resolve(server));
  });
}
