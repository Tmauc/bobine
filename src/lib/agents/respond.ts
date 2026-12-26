export function textResponse(body: string, type: "markdown" | "plain") {
  return new Response(body, { headers: { "Content-Type": `text/${type}; charset=utf-8` } });
}

export function jsonResponse(body: unknown, type = "application/json") {
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": `${type}; charset=utf-8` },
  });
}
