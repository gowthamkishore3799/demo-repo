import { describe, it, before, after } from "node:test";
import { strict as assert } from "node:assert";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { createApp } from "./server.js";

let server: Server;
let baseUrl: string;

before(async () => {
  server = createApp();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

after(() => {
  server.close();
});

describe("HTTP server", () => {
  it("GET /health returns ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { status: string };
    assert.equal(body.status, "ok");
  });

  it("GET /version returns version string", async () => {
    const res = await fetch(`${baseUrl}/version`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { version: string };
    assert.equal(typeof body.version, "string");
  });

  it("GET /greet defaults to world", async () => {
    const res = await fetch(`${baseUrl}/greet`);
    const body = (await res.json()) as { message: string };
    assert.equal(body.message, "Hello, world!");
  });

  it("GET /greet with name and shout query", async () => {
    const res = await fetch(`${baseUrl}/greet?name=Ada&shout=true`);
    const body = (await res.json()) as { message: string };
    assert.equal(body.message, "HELLO, ADA!");
  });

  it("POST /greet with JSON body", async () => {
    const res = await fetch(`${baseUrl}/greet`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Gowtham", shout: false }),
    });
    const body = (await res.json()) as { message: string };
    assert.equal(body.message, "Hello, Gowtham!");
  });

  it("POST /greet rejects invalid JSON", async () => {
    const res = await fetch(`${baseUrl}/greet`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "not json",
    });
    assert.equal(res.status, 400);
  });

  it("unknown route returns 404", async () => {
    const res = await fetch(`${baseUrl}/nope`);
    assert.equal(res.status, 404);
  });
});
