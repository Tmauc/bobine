import { LOOK_PRESETS, type Look } from "../grade/look";
import { isNeutral, onSiteLook, shareLook } from "./state";
import type { Darkroom } from "./darkroom";

/** Lessons on colour keep their pictures as they are, whatever the visitor chose. */
const GRADABLE = 'body:not([data-section="etalonnage"]) img[data-gradable]:not([data-lesson] *)';

/** Apply the visitor's look to every still, one at a time, only when it comes on screen. */
export function followLook(): void {
  let look: Look = LOOK_PRESETS.neutral;
  let darkroom: Promise<Darkroom> | undefined;
  const visible = new Set<HTMLImageElement>();

  function develop(image: HTMLImageElement): void {
    darkroom ??= import("./darkroom").then((module) => module.openDarkroom());
    void darkroom.then((room) => {
      room.develop(image, look);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!(target instanceof HTMLImageElement)) continue;
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
        if (isIntersecting && !isNeutral(look)) develop(target);
      }
    },
    { rootMargin: "50%" },
  );
  const bar = document.querySelector<HTMLElement>(".look-bar");
  bar?.querySelector("button")?.addEventListener("click", () => {
    shareLook(false);
    document.querySelector<HTMLElement>(".logo")?.focus();
  });

  onSiteLook((next) => {
    const wasOff = isNeutral(look);
    look = next;
    const off = isNeutral(look);
    if (bar) bar.hidden = off;
    if (off && !wasOff) {
      observer.disconnect();
      visible.clear();
      document.querySelectorAll(".still canvas.graded").forEach((copy) => {
        copy.remove();
      });
    }
    if (off) return;
    if (wasOff) {
      document.querySelectorAll(GRADABLE).forEach((image) => {
        observer.observe(image);
      });
    } else visible.forEach(develop);
  });
}
