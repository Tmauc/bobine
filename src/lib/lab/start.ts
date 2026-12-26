type Mount = (root: HTMLElement) => void | Promise<void>;

/** Each module loads on its own, the first time it comes close to the screen. */
const modules: Partial<Record<string, () => Promise<{ mount: Mount }>>> = {
  grade: () => import("./mount"),
  trim: () => import("./trim/mount"),
  "sound-cut": () => import("./sound/mount"),
  rhythm: () => import("./rhythm/mount"),
  scopes: () => import("./scopes/mount"),
  match: () => import("./match/mount"),
  calculators: () => import("./calculators/mount"),
};

function start(root: HTMLElement): void {
  const load = modules[root.dataset.tool ?? ""];
  load?.()
    .then(({ mount }) => mount(root))
    .then(() => {
      root.dataset.ready = "";
    })
    .catch((error: unknown) => {
      console.error(`Lab ${root.dataset.tool ?? ""} failed`, error);
      root.dataset.unavailable = "";
    });
}

/** Safe to call once per component on the page: a module already claimed is left alone. */
export function startTools(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        start(target);
      }
    },
    { rootMargin: "50%" },
  );
  document.querySelectorAll<HTMLElement>("[data-tool]:not([data-claimed])").forEach((root) => {
    root.dataset.claimed = "";
    observer.observe(root);
  });
}
