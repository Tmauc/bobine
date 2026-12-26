import { Effect, Result, Schema } from "effect";
import { SITE_CONFIG } from "../../../config/site";
import { API_VERSION } from "../api";

const MODERN = "2026-07-28";
const LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26"];
export const SUPPORTED = [MODERN, ...LEGACY];
const VERSION_KEY = "io.modelcontextprotocol/protocolVersion";
export const SERVER_INFO = { name: SITE_CONFIG.name, version: API_VERSION };
export const INSTRUCTIONS = `Lecture seule. Chapitres, effets, glossaire et fonctions de DaVinci Resolve, en français. Cite l'adresse des pages. Site indépendant de Blackmagic Design.`;

const Message = Schema.Struct({
  jsonrpc: Schema.Literal("2.0"),
  id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number])),
  method: Schema.String,
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
});
export type Message = typeof Message.Type;

export class RpcError extends Error {
  constructor(
    readonly code: number,
    message: string,
    readonly status = 200,
    readonly data?: unknown,
  ) {
    super(message);
  }
}

export function reply(id: Message["id"], body: object, status = 200) {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id: id ?? null, ...body }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export const failure = (id: Message["id"], { code, message, status, data }: RpcError) =>
  reply(id, { error: { code, message, data } }, status);

export function parseMessage(raw: unknown): Message {
  const decoded = Effect.runSync(Effect.result(Schema.decodeUnknownEffect(Message)(raw)));
  if (Result.isFailure(decoded)) throw new RpcError(-32600, "Invalid request", 400);
  return decoded.success;
}

function meta(message: Message): Record<string, unknown> {
  const value = message.params?._meta;
  return typeof value === "object" && value !== null ? { ...value } : {};
}

function unsupported(requested: string) {
  return new RpcError(-32022, "Unsupported protocol version", 400, {
    supported: SUPPORTED,
    requested,
  });
}

function decodeName(value: string | null) {
  const encoded = /^=\?base64\?(.*)\?=$/.exec(value ?? "")?.[1];
  if (encoded === undefined) return value;
  try {
    return atob(encoded);
  } catch {
    return null;
  }
}

function checkModern(headers: Headers, message: Message) {
  const version = meta(message)[VERSION_KEY];
  const mismatch = (name: string) =>
    new RpcError(-32020, `Header mismatch: ${name} is missing or differs from the body`, 400);
  if (typeof version !== "string" || !meta(message)["io.modelcontextprotocol/clientCapabilities"])
    throw new RpcError(-32602, "Missing required _meta fields", 400);
  if (headers.get("mcp-protocol-version") !== version) throw mismatch("MCP-Protocol-Version");
  if (version !== MODERN) throw unsupported(version);
  if (headers.get("mcp-method") !== message.method) throw mismatch("Mcp-Method");
  if (
    message.method === "tools/call" &&
    decodeName(headers.get("mcp-name")) !== message.params?.name
  )
    throw mismatch("Mcp-Name");
}

/** True for a 2026-07-28 request, false for a session-era one. Throws when neither is valid. */
export function isModern(headers: Headers, message: Message): boolean {
  const header = headers.get("mcp-protocol-version");
  if (meta(message)[VERSION_KEY] !== undefined || header === MODERN) {
    checkModern(headers, message);
    return true;
  }
  if (header !== null && !LEGACY.includes(header)) throw unsupported(header);
  return false;
}

export const negotiate = (requested: unknown) =>
  LEGACY.find((version) => version === requested) ?? LEGACY[0];
