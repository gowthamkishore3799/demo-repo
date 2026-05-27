# demo-repo

A small TypeScript CLI demo.

## Install

```bash
npm install
npm run build
```

## Usage

```bash
npm run dev          # run from source
npm start            # run built output
npm test             # run tests
```

### Commands

```bash
demo greet                       # Hello, world!
demo greet --name Gowtham        # Hello, Gowtham!
demo greet --name Gowtham --shout
demo serve --port 3000           # Start HTTP server
demo --version
demo --help
```

### HTTP endpoints

When running `demo serve`:

```
GET  /health                     # { "status": "ok", ... }
GET  /version                    # { "version": "0.1.0" }
GET  /greet?name=Ada&shout=true  # { "message": "HELLO, ADA!" }
POST /greet  {"name":"Ada"}      # { "message": "Hello, Ada!" }
```
