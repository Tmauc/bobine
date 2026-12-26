import { LOOK_PRESETS, type Look } from "../grade";
import { isNeutral, onLook, saveLook } from "./state";
import type { Darkroom } from "./darkroom";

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
  document.querySelectorAll("img[data-gradable]").forEach((image) => {
    observer.observe(image);
  });

  const buttons = document.querySelectorAll<HTMLButtonElement>(".look-reset");
  for (const button of buttons)
    button.addEventListener("click", () => {
      saveLook(LOOK_PRESETS.neutral);
    });

  onLook((next) => {
    look = next;
    const off = isNeutral(look);
    for (const button of buttons) button.hidden = off;
    if (off)
      document.querySelectorAll(".still canvas.graded").forEach((copy) => {
        copy.remove();
      });
    else visible.forEach(develop);
  });
}
