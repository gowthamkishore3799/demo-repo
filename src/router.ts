import type { IncomingMessage, ServerResponse } from "node:http";

export interface RequestContext {
  method: string;
  path: string;
  query: Record<string, string>;
  body: string;
  req: IncomingMessage;
  res: ServerResponse;
}

export interface JsonResponse {
  status?: number;
  body: unknown;
}

export type Handler = (ctx: RequestContext) => JsonResponse | Promise<JsonResponse>;

export interface RouteKey {
  method: string;
  path: string;
}

export class Router {
  private routes = new Map<string, Handler>();

  private key(method: string, path: string): string {
    return `${method.toUpperCase()} ${path}`;
  }

  add(method: string, path: string, handler: Handler): this {
    this.routes.set(this.key(method, path), handler);
    return this;
  }

  get(path: string, handler: Handler): this {
    return this.add("GET", path, handler);
  }

  post(path: string, handler: Handler): this {
    return this.add("POST", path, handler);
  }

  match(method: string, path: string): Handler | undefined {
    return this.routes.get(this.key(method, path));
  }

  list(): RouteKey[] {
    return [...this.routes.keys()].map((k) => {
      const [method, path] = k.split(" ");
      return { method, path };
    });
  }
}
