import { createServer, type Server } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { apiPayloads } from "../../src/lib/agents/api";
import { buildDocs } from "../../src/lib/agents/docs";
import { loadLibrary } from "../../src/lib/agents/library";
import { renderDoc } from "../../src/lib/agents/markdown";
import { inputs } from "../../src/lib/agents/mcp/inputs";
import { getPage } from "../../src/lib/agents/mcp/lookup";
import { planGrade } from "../../src/lib/agents/mcp/plan";
import { rank } from "../../src/lib/agents/mcp/rank";
import { handleMcp } from "../../src/lib/agents/mcp/server";
import { markdownPath } from "../../src/lib/agents/urls";

// The published files, built from the real content and served over real HTTP.
const library = await loadLibrary();
const docs = buildDocs(library);
const files = new Map(docs.map((doc) => [markdownPath(doc.path), renderDoc(doc)]));
for (const [name, payload] of Object.entries(apiPayloads(library, docs)))
  files.set(`/api/v1/${name}.json`, JSON.stringify(payload));

let server: Server;
let base = "";
const read = async (path: string) => {
  const response = await fetch(base + path);
  return response.ok ? response.text() : null;
};

beforeAll(async () => {
  server = createServer((request, response) => {
    const body = files.get(request.url ?? "");
    response.writeHead(body === undefined ? 404 : 200).end(body);
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const address = server.address();
  base = `http://127.0.0.1:${String(typeof address === "object" ? address?.port : 0)}`;
});
afterAll(() => {
  server.close();
});

const meta = {
  "io.modelcontextprotocol/protocolVersion": "2026-07-28",
  "io.modelcontextprotocol/clientCapabilities": {},
};

interface Answer {
  status: number;
  result?: Record<string, unknown> & { content?: { text: string }[]; isError?: boolean };
  error?: { code: number };
}

async function send(body: unknown, headers: Record<string, string> = {}): Promise<Answer> {
  const payload = typeof body === "string" ? body : JSON.stringify(body);
  const request = new Request("https://bobine.test/mcp", {
    method: "POST",
    headers,
    body: payload,
  });
  const response = await handleMcp(request, read);
  const text = await response.text();
  return { status: response.status, ...(text ? (JSON.parse(text) as object) : {}) };
}

function modern(method: string, params: Record<string, unknown> = {}, extra = {}) {
  const headers = { "mcp-protocol-version": "2026-07-28", "mcp-method": method, ...extra };
  return send({ jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: meta } }, headers);
}

async function call(name: string, args: unknown) {
  const answer = await modern("tools/call", { name, arguments: args }, { "mcp-name": name });
  return { ...answer, text: answer.result?.content?.[0]?.text ?? "" };
}

describe("MCP protocol", () => {
  it("answers discovery and lists tools with strict input schemas", async () => {
    const discover = await modern("server/discover");
    expect(discover.result).toMatchObject({ resultType: "complete", cacheScope: "public" });
    const list = await modern("tools/list");
    const tools = list.result?.tools as { name: string; inputSchema: object }[];
    expect(tools.map(({ name }) => name)).toEqual(Object.keys(inputs));
    for (const tool of tools)
      expect(tool.inputSchema).toMatchObject({ type: "object", additionalProperties: false });
  });

  it("serves session-era clients without a session", async () => {
    const init = await send({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-06-18", capabilities: {} },
    });
    expect(init.result).toMatchObject({ protocolVersion: "2025-06-18" });
    expect(await send({ jsonrpc: "2.0", method: "notifications/initialized" })).toEqual({
      status: 202,
    });
    const list = await send({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    expect(list.status).toBe(200);
    expect(list.result).not.toHaveProperty("resultType");
  });

  it("rejects bad requests with the codes of the specification", async () => {
    const cases: [Answer, number, number][] = [
      [await send("{nope"), 400, -32700],
      [await send([{ jsonrpc: "2.0" }]), 400, -32600],
      [await send("x".repeat(20_000)), 413, -32600],
      [await modern("tools/list", {}, { "mcp-method": "tools/call" }), 400, -32020],
      [await modern("tools/call", { name: "search" }, { "mcp-name": "other" }), 400, -32020],
      [await modern("tools/list", {}, { "mcp-protocol-version": "2025-06-18" }), 400, -32020],
      [await modern("tools/call", { name: "search" }, { "mcp-name": "=?base64?*?=" }), 400, -32020],
      [await modern("nothing/here"), 404, -32601],
      [await modern("tools/call", { name: "rm" }, { "mcp-name": "rm" }), 200, -32602],
      [
        await send(
          { jsonrpc: "2.0", id: 1, method: "ping" },
          { "mcp-protocol-version": "1999-01-01" },
        ),
        400,
        -32022,
      ],
    ];
    for (const [answer, status, code] of cases)
      expect([answer.status, answer.error?.code]).toEqual([status, code]);
  });
});

describe("MCP tools", () => {
  it("finds pages, effects and Studio features", async () => {
    expect((await call("search", { query: "lire les scopes" })).text).toContain(
      "lire-les-scopes.md",
    );
    expect((await call("get_page", { page: "/montage/le-rythme" })).text).toContain("# Le rythme");
    const free = await call("find_effect", { intent: "rampe de vitesse", edition: "free" });
    expect(free.text).toContain("/effets/");
    expect(free.text).not.toContain(", Studio,");
    const feature = await call("get_resolve_feature", { name: "Magic Mask" });
    expect(feature.text).toMatch(/studio.*[\s\S]*p\. 3339/);
    expect((await call("get_resolve_feature", { name: "zzzz" })).text).toContain("N'en déduis pas");
  });

  it("answers an address that is not one of its pages", async () => {
    for (const page of ["http://[", "https://a//evil.example/x", "/nothing"])
      expect((await call("get_page", { page })).text, page).toContain("Page inconnue");
    const asked: string[] = [];
    await getPage((path) => Promise.resolve((asked.push(path), null)), {
      page: "https://a//evil.example/x",
    });
    expect(asked).toEqual(["/evil.example/x.md"]);
  });

  it("matches the start of words whatever the accents, plurals and small words", () => {
    const texts = ["Étalonner", "La\ncoupe en J", "Découper", "Mon ton"];
    const found = (query: string) => rank(texts, query, (text) => [[text, 1]]);
    expect(found("etalonner")).toEqual(["Étalonner"]);
    expect(found("les coupes")).toEqual(["La\ncoupe en J"]);
    expect(found("mon ton")).toEqual([]);
    expect(found("tons")).toEqual([]);
  });

  it("returns checklists written in the chapters", async () => {
    expect((await call("critique_checklist", { topic: "monter une interview" })).text).toContain(
      "- [ ]",
    );
  });

  it("only links a grading plan to chapters that exist", () => {
    for (const delivery of ["web", "social", "client", "festival", "hdr"] as const) {
      const plan = planGrade({
        footage: "phone",
        delivery,
        sources: "several_cameras",
        people: true,
        edition: "studio",
      });
      for (const [link] of plan.matchAll(/\/(?:montage|etalonnage)\/[a-z-]+\.md/g))
        expect(files.has(link), link).toBe(true);
    }
  });

  it("refuses extra, missing or oversized arguments", async () => {
    for (const args of [{ query: "a", extra: 1 }, {}, { query: "a".repeat(201) }]) {
      const answer = await call("search", args);
      expect(answer.result?.isError).toBe(true);
    }
  });
});
