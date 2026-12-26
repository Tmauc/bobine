import { SITE_CONFIG } from "../../config/site";
import { link, renderDoc, type Doc } from "./markdown";
import { absolute } from "./urls";

const NOTICE = `${SITE_CONFIG.name} n'est pas affilié à Blackmagic Design. DaVinci Resolve est une marque de Blackmagic Design. Les recettes ont un statut (tutoriel, reconstituée, vérifiée). Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle. Contenu ouvert à la recherche et aux réponses d'assistants avec lien vers la source, pas à l'entraînement de modèles.`;

export const SCOPES = {
  montage: "/montage/",
  etalonnage: "/etalonnage/",
  glossaire: "/glossaire/",
};

export function llmsIndex() {
  const section = (title: string, lines: string[]) => `## ${title}\n${lines.join("\n")}`;
  const file = (label: string, path: string, note: string) =>
    `- [${label}](${absolute(path)}): ${note}`;
  return [
    `# ${SITE_CONFIG.name}`,
    `> Montage et étalonnage avec DaVinci Resolve, en français. Chaque page de contenu existe en Markdown : ajoute .md à son adresse.`,
    `Base URL: ${absolute("/")}`,
    NOTICE,
    section("Partir d'un objectif", [
      `- ${link("Parcours", "/parcours")}: des chapitres dans l'ordre et un exercice final`,
    ]),
    section("Monter une vidéo", [
      `- ${link("Guide montage", "/montage")}: du tournage à l'export, un chapitre par étape`,
    ]),
    section("Étalonner une image", [
      `- ${link("Guide étalonnage", "/etalonnage")}: voir, mesurer, corriger, créer un look`,
    ]),
    section("Réparer un problème", [
      `- ${link("Dépannage", "/depannage")}: 30 symptômes, une cause et un geste chacun`,
    ]),
    section("Trouver un bouton ou un panneau", [
      `- ${link("Se repérer dans Resolve", "/ecran")}: position et rôle des zones de chaque page du logiciel`,
    ]),
    section("Pratiquer", [
      `- ${link("Ateliers", "/ateliers")}: projets avec fichiers libres, étapes et critères`,
    ]),
    section("Refaire un effet", [
      `- ${link("Catalogue des effets", "/effets")}: type, difficulté, gratuit ou Studio, recette`,
    ]),
    section("Vérifier un fait sur le logiciel", [
      `- ${link("Gratuit ou Studio", "/agents/fonctions-resolve")}: avec la page de la documentation officielle`,
    ]),
    section("Comprendre un mot", [`- ${link("Glossaire", "/glossaire")}: français et anglais`]),
    section("Interroger le site depuis un programme", [
      `- ${link("Pour les agents", "/agents")}: mode d'emploi`,
      `- MCP, lecture seule, Streamable HTTP : ${absolute("/mcp")}`,
      file(
        "Skills à installer",
        "/.well-known/agent-skills/index.json",
        "méthodes au format SKILL.md",
      ),
      file("API JSON", "/api/v1/index.json", "données statiques avec schémas"),
      file("OpenAPI", "/api/v1/openapi.json", "description de l'API"),
    ]),
    section("Optional", [
      file("Tout en un fichier", "/llms-full.txt", "guides et glossaire, très long"),
      ...Object.keys(SCOPES).map((scope) =>
        file(`Texte complet, ${scope}`, `/${scope}/llms-full.txt`, "une partie seulement"),
      ),
      `- ${link("Créateurs cités", "/createurs")}: qui nous citons`,
      `- ${link("Sources", "/sources")}: d'où vient chaque information`,
    ]),
  ]
    .join("\n\n")
    .concat("\n");
}

export function llmsFull(docs: Doc[], prefixes: string[] = Object.values(SCOPES)) {
  const kept = docs.filter((doc) => prefixes.some((prefix) => doc.path.startsWith(prefix)));
  const body = kept.map(renderDoc).join("\n");
  const words = body.split(/\s+/).length;
  return `# ${SITE_CONFIG.name}, texte complet\n\n> ${NOTICE}\n\nPages : ${String(kept.length)}. Environ ${String(words)} mots.\n\n${body}`;
}
