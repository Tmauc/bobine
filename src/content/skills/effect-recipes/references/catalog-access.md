# Chercher dans le catalogue

Avec le serveur MCP `{{site}}/mcp` : outil `find_effect` (intention, difficulté maximale, version gratuite ou Studio), puis `get_page` sur la fiche.

Sans MCP :

```sh
curl -s {{site}}/api/v1/effects.json | jq -r '.items[]
  | select(.studioOnly | not)
  | select((.name + " " + .summary) | test("vitesse"; "i"))
  | "\(.name) | \(.difficulty)/3 | \(.recipeStatus) | \(.markdownUrl)"'
```

Champs utiles : `name`, `nameEn`, `type`, `summary`, `when`, `shooting`, `steps`, `avoid`, `difficulty` (1 à 3), `studioOnly`, `recipeStatus`, `tutorials` et `examples` (auteur, adresse, temps).

Cherche en français puis en anglais (`nameEn`) si rien ne sort.
