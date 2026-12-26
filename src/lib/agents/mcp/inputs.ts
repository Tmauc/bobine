import { Schema } from "effect";

const text = (max: number, description: string) =>
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(max)).annotate({ description });
const limit = Schema.optionalKey(Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 20 })));
const edition = Schema.optionalKey(
  Schema.Literals(["free", "studio"]).annotate({
    description: "free : version gratuite de Resolve. studio : version payante.",
  }),
);

export const inputs = {
  search: Schema.Struct({ query: text(200, "Mots cherchés, en français ou en anglais."), limit }),
  get_page: Schema.Struct({
    page: text(300, "Adresse ou chemin d'une page, par exemple /montage/le-rythme."),
  }),
  find_effect: Schema.Struct({
    intent: text(200, "Ce que tu veux obtenir à l'image ou au son."),
    maxDifficulty: Schema.optionalKey(
      Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 3 })),
    ),
    edition,
    limit,
  }),
  get_resolve_feature: Schema.Struct({ name: text(80, "Nom de la fonction de DaVinci Resolve.") }),
  plan_grade: Schema.Struct({
    footage: Schema.Literals(["log", "rec709", "raw", "hdr", "phone", "unknown"]).annotate({
      description: "Nature des images tournées.",
    }),
    delivery: Schema.optionalKey(
      Schema.Literals(["web", "social", "client", "festival", "hdr"]).annotate({
        description: "Destination du film.",
      }),
    ),
    sources: Schema.optionalKey(Schema.Literals(["one_camera", "several_cameras"])),
    people: Schema.optionalKey(Schema.Boolean.annotate({ description: "Des visages à l'image." })),
    edition,
  }),
  critique_checklist: Schema.Struct({
    topic: text(120, "Ce qui est à relire : interview, peau, rythme, vertical, export..."),
  }),
};
export type ToolName = keyof typeof inputs;
export type Input<N extends ToolName> = (typeof inputs)[N]["Type"];
