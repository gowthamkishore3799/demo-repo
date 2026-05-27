import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { greet } from "./greet.js";
import { parseArgs } from "./args.js";

describe("greet", () => {
  it("defaults to 'world'", () => {
    assert.equal(greet(), "Hello, world!");
  });

  it("accepts a custom name", () => {
    assert.equal(greet({ name: "Gowtham" }), "Hello, Gowtham!");
  });

  it("shouts when shout=true", () => {
    assert.equal(greet({ name: "Gowtham", shout: true }), "HELLO, GOWTHAM!");
  });
});

describe("parseArgs", () => {
  it("extracts a string flag value", () => {
    const { command, flags } = parseArgs(["greet", "--name", "Ada"]);
    assert.equal(command, "greet");
    assert.equal(flags.name, "Ada");
  });

  it("treats a bare flag as boolean true", () => {
    const { flags } = parseArgs(["greet", "--shout"]);
    assert.equal(flags.shout, true);
  });
});
