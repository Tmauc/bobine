// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { mountProgress } from "../../src/lib/path/mount";
import { readDone, setDone } from "../../src/lib/path/progress";

it("keeps what another tab ticked since this one opened", () => {
  document.body.innerHTML = `<div data-route="demo">
    <p id="route-count"></p><button id="route-clear"></button>
    <input type="checkbox" value="a" /><input type="checkbox" value="b" />
  </div>`;
  mountProgress();
  const [a, b] = document.querySelectorAll<HTMLInputElement>("input");

  // The other tab shares this storage only.
  setDone("demo", "a", true);
  b?.click();
  expect(readDone("demo")).toEqual(["a", "b"]);

  window.dispatchEvent(new Event("storage"));
  expect(a?.checked).toBe(true);
  expect(document.querySelector("#route-count")?.textContent).toBe("2 sur 2 chapitres lus");
});
