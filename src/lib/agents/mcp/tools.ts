import { Effect, Result, Schema } from "effect";
import { critiqueChecklist } from "./checklist";
import { inputs, type ToolName } from "./inputs";
import type { Read } from "./library";
import { findEffect, getPage, getResolveFeature, search } from "./lookup";
import { planGrade } from "./plan";

/** Ties a schema to its function, so that only decoded arguments ever reach it. */
function define<A>(
  schema: Schema.Codec<A>,
  description: string,
  run: (read: Read, input: A) => string | Promise<string>,
) {
  const call = async (read: Read, args: unknown) => {
    const decoded = Effect.runSync(
      Effect.result(Schema.decodeUnknownEffect(schema)(args, { onExcessProperty: "error" })),
    );
    if (Result.isFailure(decoded))
      return { text: "Arguments invalides. " + decoded.failure.message, isError: true };
    return { text: await run(read, decoded.success), isError: false };
  };
  return { schema, description, call };
}

interface Tool {
  schema: Schema.Top;
  description: string;
  call: (read: Read, args: unknown) => Promise<{ text: string; isError: boolean }>;
}

const tools: Record<ToolName, Tool> = {
  search: define(inputs.search, "Cherche dans les chapitres, effets et glossaire.", search),
  get_page: define(inputs.get_page, "Lit une page du site en Markdown, avec ses sources.", getPage),
  find_effect: define(
    inputs.find_effect,
    "Trouve un effet par intention, difficulté et version (gratuite ou Studio).",
    findEffect,
  ),
  get_resolve_feature: define(
    inputs.get_resolve_feature,
    "Dit si une fonction de DaVinci Resolve demande Studio, avec la page citée.",
    getResolveFeature,
  ),
  plan_grade: define(
    inputs.plan_grade,
    "Propose l'ordre des étapes d'un étalonnage, avec les chapitres à lire.",
    (_, input) => planGrade(input),
  ),
  critique_checklist: define(
    inputs.critique_checklist,
    "Donne les listes de contrôle du site pour relire un travail.",
    critiqueChecklist,
  ),
};

const isTool = (name: string): name is ToolName => Object.hasOwn(tools, name);

export function listTools() {
  return Object.entries(tools).map(([name, { schema, description }]) => ({
    name,
    description,
    inputSchema: {
      ...Schema.toJsonSchemaDocument(schema).schema,
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }));
}

/** Null when no tool has this name. */
export async function callTool(read: Read, name: string, args: unknown) {
  if (!isTool(name)) return null;
  const { text, isError } = await tools[name].call(read, args);
  return { content: [{ type: "text", text }], isError };
}
