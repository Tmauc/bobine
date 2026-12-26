import { mountQuiz } from "./quiz";

/** The zone named in the address lights up on its map, as its entry does in the list. */
function followAddress(): void {
  const mark = () => {
    for (const zone of document.querySelectorAll(".map-zone"))
      zone.toggleAttribute("data-on", zone.getAttribute("href") === location.hash);
  };
  addEventListener("hashchange", mark);
  mark();
}

export function mountScreens(): void {
  followAddress();
  document.querySelectorAll<HTMLElement>(".screen").forEach(mountQuiz);
}
