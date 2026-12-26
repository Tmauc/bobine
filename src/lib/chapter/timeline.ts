/** Where the reader looks: a third of the way down the screen. */
const EYE = 0.35;
const DRAG_PX = 4;

/** The reading timeline: the playhead follows the scroll, and scrubbing it scrolls the page. */
export function mountTimeline(): void {
  const root = document.querySelector<HTMLElement>("#timeline");
  const strip = root?.querySelector<HTMLElement>(".timeline-clips");
  const now = root?.querySelector<HTMLElement>(".timeline-now");
  if (!root || !strip || !now) return;
  const pairs = Array.from(strip.querySelectorAll("a")).flatMap((clip) => {
    const part = document.getElementById(clip.hash.slice(1));
    return part ? [{ clip, part }] : [];
  });
  let frame = 0;

  function follow(): void {
    frame = 0;
    const eye = innerHeight * EYE;
    const found = pairs.findLastIndex(({ part }) => part.getBoundingClientRect().top <= eye);
    const index = Math.max(0, found);
    const current = pairs[index];
    if (!current || !strip || !now) return;
    const box = current.part.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (eye - box.top) / box.height));
    const { offsetLeft, offsetWidth } = current.clip;
    strip.style.setProperty("--at", `${offsetLeft + offsetWidth * progress}px`);
    if (current.clip.hasAttribute("aria-current")) return;
    for (const { clip } of pairs) clip.removeAttribute("aria-current");
    current.clip.setAttribute("aria-current", "location");
    now.textContent = current.clip.textContent.trim();
  }
  function schedule(): void {
    frame ||= requestAnimationFrame(follow);
  }

  function scrub(clientX: number): void {
    const hit =
      pairs.find(({ clip }) => clientX <= clip.getBoundingClientRect().right) ?? pairs.at(-1);
    if (!hit) return;
    const clip = hit.clip.getBoundingClientRect();
    const part = hit.part.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (clientX - clip.left) / clip.width));
    const top = scrollY + part.top + part.height * progress - innerHeight * EYE;
    scrollTo({ top, behavior: "instant" });
  }

  let origin: number | undefined;
  let dragged = false;
  strip.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    origin = event.clientX;
    dragged = false;
  });
  strip.addEventListener("pointermove", (event) => {
    if (origin === undefined) return;
    if (!dragged && Math.abs(event.clientX - origin) < DRAG_PX) return;
    if (!dragged) strip.setPointerCapture(event.pointerId);
    dragged = true;
    scrub(event.clientX);
  });
  for (const type of ["pointerup", "pointercancel"])
    strip.addEventListener(type, () => {
      origin = undefined;
    });
  strip.addEventListener("click", (event) => {
    if (dragged) event.preventDefault();
    dragged = false;
  });
  strip.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  const contents = root.querySelector<HTMLElement>("#contents");
  contents?.addEventListener("click", ({ target }) => {
    if (target instanceof Element && target.closest("a")) contents.hidePopover();
  });

  addEventListener("scroll", schedule, { passive: true });
  new ResizeObserver(schedule).observe(document.body);
  follow();
}
