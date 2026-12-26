const files = import.meta.glob<string>("../../diagrams/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});

export function diagram(name: string): string {
  const svg = files[`../../diagrams/${name}.svg`];
  if (!svg) throw Error("Unknown diagram: " + name);
  return svg;
}
