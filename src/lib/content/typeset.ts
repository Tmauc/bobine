/** French spacing: keep double punctuation and quotes attached to their word. */
export function typeset(text: string): string {
  return text
    .replace(/ ([:;?»]|!(?!\[))(?![-:])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=(?:min|s|h|%|px|K|Go|Mo|i\/s)\b|%)/g, "$1\u00a0");
}
