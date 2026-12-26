import { SITE_CONFIG } from "../../config/site";
import type { Doc } from "./markdown";
import { ARCHIVE_NAME, loadSkills } from "./skills";
import { absolute } from "./urls";

export const AGENT_PROMPT = `Lis ${new URL(SITE_CONFIG.defaultSiteUrl).host}/llms.txt et aide-moi à étalonner mon plan.`;

const url = (path: string) => `[${path}](${absolute(path)})`;

const install = (folder: string) =>
  `mkdir -p ${folder} && curl -fsSL ${absolute(`/skills/${ARCHIVE_NAME}.tar.gz`)} | tar -xz -C ${folder}`;

const skillList = () =>
  loadSkills()
    .map(
      ({ name, description }) =>
        `- **${name}** : ${description.split(". ")[0] ?? ""}. [SKILL.md](${absolute(`/skills/${name}/SKILL.md`)}), [archive](${absolute(`/skills/${name}.tar.gz`)})`,
    )
    .join("\n");

const skillsSection = () => `## Les skills

Un skill apprend une méthode à ton assistant : quand l'utiliser, les questions à te poser, les étapes, les limites et les sources. Il suit le format [Agent Skills](https://agentskills.io/specification) et ne contient aucun script.

${skillList()}

Pour les installer tous, choisis ton outil. Les commandes marchent sur macOS et Linux, et sous Windows dans WSL ou Git Bash.

Claude Code, [documentation](https://code.claude.com/docs/en/skills) :

\`\`\`sh
${install("~/.claude/skills")}
\`\`\`

Codex ([documentation](https://developers.openai.com/codex/skills)), Gemini CLI ([documentation](https://geminicli.com/docs/cli/skills/)), Antigravity ([documentation](https://antigravity.google/docs/skills)) et Cursor ([documentation](https://cursor.com/docs/skills)) lisent tous le même dossier :

\`\`\`sh
${install("~/.agents/skills")}
\`\`\`

Emplacements vérifiés le 26 décembre 2026. Relis un skill avant de l'installer, comme tout fichier pris sur le web.

## Le serveur MCP

Adresse : \`${absolute("/mcp")}\`. Transport Streamable HTTP, sans compte, en lecture seule. Il accepte la version 2026-07-28 du protocole et les clients plus anciens.

Claude Code :

\`\`\`sh
claude mcp add --transport http ${SITE_CONFIG.id} ${absolute("/mcp")}
\`\`\`

Codex :

\`\`\`sh
codex mcp add ${SITE_CONFIG.id} --url ${absolute("/mcp")}
\`\`\`

Outils : \`search\`, \`get_page\`, \`find_effect\`, \`get_resolve_feature\`, \`plan_grade\`, \`critique_checklist\`. Le serveur limite à 60 appels par minute. Il ne garde pas tes questions. Pour compter les appels, il garde 24 heures au plus un code calculé à partir de ton adresse IP, voir [Confidentialité](${absolute("/confidentialite")}).`;

/** One source for the /agents page and its Markdown twin. */
export function agentsDoc(): Doc {
  return {
    path: "/agents",
    kind: "reference",
    title: "Pour les agents",
    summary: "Fais lire le site à ton assistant : skills, serveur MCP, Markdown et JSON, sans clé.",
    verification: "Mode d'emploi du site.",
    sources: [],
    body: `
## Commencer

Donne cette phrase à ton assistant s'il sait lire une page web :

> ${AGENT_PROMPT}

## Le texte

- ${url("/llms.txt")} : le plan du site, rangé par intention. C'est le point d'entrée.
- Ajoute \`.md\` à l'adresse d'une page de contenu pour l'avoir en Markdown, avec ses sources. L'accueil est ${url("/index.md")}.
- ${url("/llms-full.txt")} : les deux guides et le glossaire en un seul fichier, très long.
- ${url("/montage/llms-full.txt")}, ${url("/etalonnage/llms-full.txt")} et ${url("/glossaire/llms-full.txt")} : la même chose par partie.
- ${url("/agents/fonctions-resolve.md")} : quelles fonctions de Resolve demandent la version Studio, avec la page de la documentation.

Chaque fichier commence par son adresse, ses sources et son niveau de vérification.

## Les données

Des fichiers JSON en lecture seule, sans clé, lisibles depuis n'importe quel site (CORS).

- ${url("/api/v1/index.json")} : la liste des collections, leur taille et leur schéma.
- ${url("/api/v1/openapi.json")} : la description OpenAPI 3.1.
- ${url("/api/v1/chapters.json")}, ${url("/api/v1/effects.json")}, ${url("/api/v1/glossary.json")}
- ${url("/api/v1/creators.json")}, ${url("/api/v1/sources.json")}, ${url("/api/v1/resolve-features.json")}
- ${url("/api/v1/search.json")} : titre, résumé et mots clés de chaque page.

Pour trouver un effet gratuit :

\`\`\`sh
curl -s ${absolute("/api/v1/effects.json")} | jq '.items[] | select(.studioOnly | not) | .name'
\`\`\`

L'adresse contient la version (v1). Un changement qui casserait les lecteurs passerait en v2. L'hébergeur ajoute un en-tête \`ETag\` : renvoie-le dans \`If-None-Match\` pour ne pas retélécharger un fichier inchangé.

${skillsSection()}

## Ce que ton agent doit respecter

- Citer la page de ${SITE_CONFIG.name} et la vidéo d'origine quand la page en donne une.
- Ne pas inventer de valeur, de menu ni de timecode.
- Traiter un chiffre vu sur le plan d'un créateur comme un exemple, pas comme une règle.
- Dire quand une recette est reconstituée et non testée.
- La recherche et les réponses avec lien sont les bienvenues. L'entraînement de modèles ne l'est pas, voir [Droits et retrait](${absolute("/droits")}).

## Découverte automatique

- ${url("/.well-known/api-catalog")} (RFC 9727).
- ${url("/.well-known/agent-skills/index.json")}, brouillon de découverte des skills.
- ${url("/mcp/server-card")} et ${url("/.well-known/ai-catalog.json")}, brouillons de découverte MCP.
- Chaque page de contenu annonce sa version Markdown par une balise \`link rel="alternate"\`.
`,
  };
}
