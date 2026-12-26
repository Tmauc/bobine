/** How many recipes were redone in Resolve, in plain words. */
export function triedLine(effects: readonly { recipeStatus: string }[]): string {
  const tried = effects.filter(({ recipeStatus }) => recipeStatus === "verified").length;
  if (tried === 0) return "Aucune recette n’a encore été essayée dans Resolve.";
  if (tried === effects.length) return "Toutes les recettes ont été essayées dans Resolve.";
  return `Recettes déjà essayées dans Resolve : ${String(tried)} sur ${String(effects.length)}. Elles portent la mention.`;
}
