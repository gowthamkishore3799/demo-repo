#!/usr/bin/env node
const [, , ...args] = process.argv;

function help(): void {
  console.log(`demo - a tiny TypeScript CLI

Usage:
  demo            Print a friendly greeting
  demo --help     Show this help
`);
}

function main(): void {
  if (args.includes("--help") || args.includes("-h")) {
    help();
    return;
  }
  console.log("Hello from demo-repo!");
}

main();
