import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { stripTypeScriptTypes } from "node:module";

export async function withGradeServer(run: (url: string) => Promise<void>): Promise<void> {
  const root = new URL("../../../src/lib/grade/", import.meta.url);
  const server = createServer((request, response) => {
    const path = request.url ?? "";
    if (path === "/") {
      response.setHeader("content-type", "text/html");
      response.end(`<!doctype html><meta charset=utf-8><title>Grade</title>
          <script type="module">import * as grade from "/index.ts"; import * as storage from "/storage.ts"; window.grade = { ...grade, ...storage };</script>`);
    } else if (/^\/[a-z-]+(?:\.ts)?$/.test(path)) {
      const file = new URL(path.slice(1).replace(/(?:\.ts)?$/, ".ts"), root);
      void readFile(file, "utf8")
        .then((source) => {
          response.setHeader("content-type", "text/javascript");
          response.end(stripTypeScriptTypes(source));
        })
        .catch(() => {
          response.writeHead(404).end();
        });
    } else {
      response.writeHead(404).end();
    }
  });
  await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
  try {
    const address = server.address();
    if (typeof address !== "object" || !address)
      throw new Error("Missing browser test server address");
    await run(`http://127.0.0.1:${String(address.port)}`);
  } finally {
    await new Promise<void>((close) => {
      server.close(() => {
        close();
      });
    });
  }
}
