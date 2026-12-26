import { still } from "../../../data/stills";
import { createGradeRenderer, createScopePainter } from "../../grade";
import { part, parts, readShared, writeShared } from "../dom";
import { EXERCISES, lookOf, readExercise, type Exercise } from "./exercises";
import { paintMarks } from "./marks";

/** The measured picture, cropped when the exercise looks at one area only. */
function draw(canvas: HTMLCanvasElement, image: HTMLImageElement, exercise: Exercise): void {
  const [x, y, width, height] = exercise.crop ?? [0, 0, 1, 1];
  const { naturalWidth, naturalHeight } = image;
  canvas.width = Math.round(naturalWidth * width);
  canvas.height = Math.round(naturalHeight * height);
  canvas
    .getContext("2d")
    ?.drawImage(
      image,
      naturalWidth * x,
      naturalHeight * y,
      canvas.width,
      canvas.height,
      0,
      0,
      canvas.width,
      canvas.height,
    );
}

export function mount(root: HTMLElement): void {
  const scope = (name: string) => part(root, `[data-scope=${name}]`, HTMLCanvasElement);
  const view = part(root, ".quiz-view", HTMLCanvasElement);
  const frame = part(root, ".quiz-frame", HTMLElement);
  const marks = part(root, ".quiz-marks", HTMLCanvasElement);
  const question = part(root, ".quiz-question", HTMLElement);
  const count = part(root, ".quiz-count", HTMLElement);
  const verdict = part(root, ".quiz-verdict", HTMLElement);
  const next = part(root, "[data-action=next]", HTMLButtonElement);
  const choices = parts(root, "[data-choice]");
  const source = document.createElement("canvas");
  const renderer = createGradeRenderer(view, {
    onScopes: createScopePainter({
      waveform: scope("waveform"),
      parade: scope("parade"),
      vectorscope: scope("vectorscope"),
    }),
  });
  let index = readExercise(readShared(root).get("exercice"));
  let ready: Promise<boolean>;
  let marking: AbortController | undefined;

  function current(): Exercise {
    const exercise = EXERCISES[index];
    if (!exercise) throw new RangeError("Unknown exercise");
    return exercise;
  }

  async function show(): Promise<boolean> {
    const exercise = current();
    delete root.dataset.answered;
    root.toggleAttribute("data-covered", exercise.hidden === true);
    count.textContent = `Exercice ${index + 1} sur ${EXERCISES.length}`;
    question.textContent = exercise.question;
    verdict.textContent = "";
    next.textContent = index === EXERCISES.length - 1 ? "Revenir au premier" : "Exercice suivant";
    choices.forEach((button, position) => {
      button.textContent = exercise.choices[position] ?? "";
      button.removeAttribute("data-result");
    });
    const { src, alt } = still(exercise.still);
    frame.setAttribute("aria-label", exercise.hidden ? "Image cachée" : alt);
    const image = new Image();
    image.src = src;
    await image.decode();
    if (exercise !== current()) return false;
    draw(source, image, exercise);
    renderer.setSource(source);
    renderer.setLook(lookOf(exercise));
    return true;
  }

  function reveal(exercise: Exercise): void {
    const { mark } = exercise;
    if (!mark || marking) return;
    const { signal } = (marking = new AbortController());
    void ready
      .then(async (loaded) => {
        if (!loaded || signal.aborted) return;
        if (await paintMarks(marks, source, lookOf(exercise), mark, signal))
          root.dataset.marked = "";
      })
      .catch((error: unknown) => {
        if (!signal.aborted) console.error("Cannot mark scope exercise pixels", error);
      });
  }

  function answer(button: HTMLElement): void {
    const exercise = current();
    const right = Number(button.dataset.choice) === exercise.answer;
    choices.forEach((choice, position) => {
      choice.removeAttribute("data-result");
      if (position === exercise.answer) choice.dataset.result = "right";
    });
    if (!right) button.dataset.result = "wrong";
    root.dataset.answered = "";
    root.removeAttribute("data-covered");
    frame.setAttribute("aria-label", still(exercise.still).alt);
    const legend = exercise.mark ? " Les pixels concernés sont peints en corail." : "";
    verdict.textContent =
      (right ? "Oui. " : `Non, la réponse est « ${exercise.choices[exercise.answer]} ». `) +
      exercise.why +
      legend;
    reveal(exercise);
  }

  const load = () => {
    marking?.abort();
    marking = undefined;
    root.removeAttribute("data-marked");
    ready = show().catch(() => {
      verdict.textContent = "L’image n’a pas pu être chargée. Recharge la page pour réessayer.";
      return false;
    });
  };
  root.addEventListener("click", ({ target }) => {
    const button = target instanceof Element ? target.closest("button") : null;
    if (button?.dataset.choice) answer(button);
    const step = button === next ? 1 : button?.dataset.action === "previous" ? -1 : 0;
    if (!step) return;
    index = (index + step + EXERCISES.length) % EXERCISES.length;
    writeShared(root, { exercice: String(index + 1) });
    load();
    // On a phone the answers sit far below: the next question starts from its picture.
    frame.scrollIntoView({ block: "nearest" });
  });
  load();
}
