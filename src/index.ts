#!/usr/bin/env node
import { greet } from "./greet.js";
import { parseArgs } from "./args.js";
import { getVersion } from "./version.js";

function help(): void {
  console.log(`demo - a tiny TypeScript CLI

Usage:
  demo greet [--name <name>] [--shout]   Print a greeting
  demo --version                          Print version
  demo --help                             Show this help
`);
}

function main(): number {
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
    default:
      console.error(`Unknown command: ${command}`);
      help();
      return 1;
  }
}

process.exit(main());
