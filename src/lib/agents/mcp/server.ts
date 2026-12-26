import { PayloadTooLargeError, readJsonWithLimit } from "../../security/requestGuard";
import type { Read } from "./library";
import {
  failure,
  INSTRUCTIONS,
  isModern,
  negotiate,
  parseMessage,
  reply,
  RpcError,
  SERVER_INFO,
  SUPPORTED,
  type Message,
} from "./rpc";
import { callTool, listTools } from "./tools";

const MAX_BODY_BYTES = 16_384;
const CACHE = { ttlMs: 3_600_000, cacheScope: "public" };

async function dispatch(read: Read, message: Message, modern: boolean): Promise<object> {
  switch (message.method) {
    case "server/discover":
      return {
        supportedVersions: SUPPORTED,
        capabilities: { tools: {} },
        instructions: INSTRUCTIONS,
        ...CACHE,
      };
    case "initialize":
      return {
        protocolVersion: negotiate(message.params?.protocolVersion),
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      };
    case "ping":
      return {};
    case "tools/list":
      return { tools: listTools(), ...CACHE };
    case "tools/call": {
      const name = String(message.params?.name);
      const result = await callTool(read, name, message.params?.arguments ?? {});
      if (!result) throw new RpcError(-32602, "Unknown tool: " + name.slice(0, 80));
      return result;
    }
    default:
      throw new RpcError(-32601, "Method not found", modern ? 404 : 200);
  }
}

async function readMessage(request: Request) {
  try {
    return parseMessage(await readJsonWithLimit(request, MAX_BODY_BYTES));
  } catch (error) {
    if (error instanceof RpcError) throw error;
    if (error instanceof PayloadTooLargeError) throw new RpcError(-32600, error.message, 413);
    throw new RpcError(-32700, "Parse error", 400);
  }
}

/** A stateless, read-only MCP server over Streamable HTTP, for POST requests. */
export async function handleMcp(request: Request, read: Read): Promise<Response> {
  let id: Message["id"];
  try {
    const message = await readMessage(request);
    id = message.id;
    const modern = isModern(request.headers, message);
    // Notifications expect no answer.
    if (message.id === undefined) return new Response(null, { status: 202 });
    const result = await dispatch(read, message, modern);
    const stamp = modern
      ? { resultType: "complete", _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO } }
      : {};
    return reply(id, { result: { ...stamp, ...result } });
  } catch (error) {
    if (error instanceof RpcError) return failure(id, error);
    console.error("MCP request failed", error);
    return failure(id, new RpcError(-32603, "Internal error", 500));
  }
}
