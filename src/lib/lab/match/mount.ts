import { still } from "../../../data/stills";
import {
  analyzeScopes,
  createGradeRenderer,
  createGradeTransform,
  createScopePainter,
  LOOK_PRESETS,
  type Look,
  type RGB,
} from "../../grade";
import { part, parts, press, readShared, writeShared } from "../dom";
import { mountPanel } from "../panel";
import {
  AREAS,
  average,
  describeGap,
  describeMatch,
  FAULTS,
  gap,
  solve,
  type Patch,
} from "./model";

const PATCHES = ["grey", "water"] as const satisfies readonly Patch[];

async function load(id: "river" | "rocks") {
  const image = new Image();
  image.src = still(id).src;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("No 2D canvas");
  context.drawImage(image, 0, 0);
  return context;
}

function pixelsOf(context: CanvasRenderingContext2D, area: (typeof AREAS.target)[Patch]): RGB[] {
  const { width, height } = context.canvas;
  const { data } = context.getImageData(
    Math.round(area[0] * width),
    Math.round(area[1] * height),
    Math.round(area[2] * width),
    Math.round(area[3] * height),
  );
  const pixels: RGB[] = [];
  // One pixel in seven is plenty for a mean and keeps the reading live under the hand.
  for (let i = 0; i < data.length; i += 28)
    pixels.push([(data[i] ?? 0) / 255, (data[i + 1] ?? 0) / 255, (data[i + 2] ?? 0) / 255]);
  return pixels;
}

/** Faults never mix channels, so one table per channel spoils the picture at once. */
function spoil(context: CanvasRenderingContext2D, original: ImageData, fault: Look): void {
  const grade = createGradeTransform(fault);
  const table = Array.from({ length: 256 }, (_, value) =>
    grade([value / 255, value / 255, value / 255]).map((channel) => Math.round(channel * 255)),
  );
  const image = new ImageData(original.width, original.height);
  original.data.forEach((value, index) => {
    image.data[index] = index % 4 === 3 ? value : (table[value]?.[index % 4] ?? value);
  });
  context.putImageData(image, 0, 0);
}

const css = (colour: RGB) => `rgb(${colour.map((value) => Math.round(value * 255)).join(" ")})`;

async function start(root: HTMLElement): Promise<void> {
  const parade = (name: string) => part(root, `[data-scope=${name}]`, HTMLCanvasElement);
  const [reference, target] = await Promise.all([load("river"), load("rocks")]);
  const { width, height } = target.canvas;
  const original = target.getImageData(0, 0, width, height);
  const wanted = {
    grey: average(pixelsOf(reference, AREAS.reference.grey)),
    water: average(pixelsOf(reference, AREAS.reference.water)),
  };
  const untouched = {
    grey: average(pixelsOf(target, AREAS.target.grey)),
    water: average(pixelsOf(target, AREAS.target.water)),
  };
  createScopePainter({ parade: parade("reference") })(
    analyzeScopes(
      reference.getImageData(0, 0, reference.canvas.width, reference.canvas.height).data,
      reference.canvas.width,
      reference.canvas.height,
    ),
  );
  const renderer = createGradeRenderer(part(root, ".match-view", HTMLCanvasElement), {
    onScopes: createScopePainter({ parade: parade("target") }),
  });
  const cases = parts(root, "[data-case]");
  let samples: Record<Patch, RGB[]> = { grey: [], water: [] };
  let current = 0;

  function show(look: Look): void {
    panel.show(look);
    renderer.setLook(look);
    for (const patch of PATCHES) {
      const row = part(root, `[data-patch=${patch}]`, HTMLElement);
      const colour = average(samples[patch], look);
      row.style.setProperty("--wanted", css(wanted[patch]));
      row.style.setProperty("--current", css(colour));
      part(row, "b", HTMLElement).textContent = describeMatch(
        wanted[patch],
        colour,
        untouched[patch],
      );
      part(row, "small", HTMLElement).textContent =
        "Écart entre les plans d’origine : " +
        describeGap(gap(wanted[patch], untouched[patch])).toLowerCase();
    }
  }
  const panel = mountPanel(root, show);

  function choose(index: number): void {
    current = index;
    const fault = FAULTS[index];
    if (!fault) return;
    press(cases, (button) => Number(button.dataset.case) === index);
    spoil(target, original, fault.look);
    samples = {
      grey: pixelsOf(target, AREAS.target.grey),
      water: pixelsOf(target, AREAS.target.water),
    };
    renderer.setSource(target.canvas);
    show(LOOK_PRESETS.neutral);
  }

  root.addEventListener("click", ({ target: clicked }) => {
    const button = clicked instanceof Element ? clicked.closest("button") : null;
    const fault = FAULTS[current];
    if (button?.dataset.case) {
      choose(Number(button.dataset.case));
      writeShared(root, { cas: String(current + 1) });
    }
    if (button?.dataset.action === "reset") show(LOOK_PRESETS.neutral);
    if (button?.dataset.action === "solve" && fault) show(solve(fault.look));
  });
  const shared = Number(readShared(root).get("cas") ?? 1) - 1;
  choose(shared in FAULTS ? shared : 0);
}

export function mount(root: HTMLElement): Promise<void> {
  return start(root);
}
