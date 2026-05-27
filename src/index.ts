#!/usr/bin/env node
import { greet } from "./greet.js";
import { parseArgs } from "./args.js";
import { getVersion } from "./version.js";
import { startServer } from "./server.js";

function help(): void {
  console.log(`demo - a tiny TypeScript CLI

Usage:
  demo greet [--name <name>] [--shout]    Print a greeting
  demo serve [--port <port>] [--host <h>] Start HTTP server
  demo --version                          Print version
  demo --help                             Show this help
`);
}

async function main(): Promise<number> {
  const argv = process.argv.slice(2);

  if (argv.includes("--help") || argv.includes("-h")) {
    help();
    return 0;
  }
  if (argv.includes("--version") || argv.includes("-v")) {
    console.log(getVersion());
    return 0;
  }

  const { command, flags } = parseArgs(argv);

  switch (command) {
    case "":
    case "greet": {
      const name = typeof flags.name === "string" ? flags.name : undefined;
      const shout = flags.shout === true;
      console.log(greet({ name, shout }));
      return 0;
    }
    case "serve": {
      const port = typeof flags.port === "string" ? Number(flags.port) : 3000;
      const host = typeof flags.host === "string" ? flags.host : "127.0.0.1";
      if (!Number.isInteger(port) || port <= 0 || port > 65535) {
        console.error(`Invalid port: ${flags.port}`);
        return 1;
      }
      await startServer(port, host);
      console.log(`Listening on http://${host}:${port}`);
      return 0;
    }
    default:
      console.error(`Unknown command: ${command}`);
      help();
      return 1;
  }
}

main().then((code) => {
  if (code !== 0) process.exit(code);
});
