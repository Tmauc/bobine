import { chromium } from "@playwright/test";
import { expect, it } from "vitest";
import { withGradeServer } from "./browser-server";

const enabled = process.env.RACCORD_GRADE_BROWSER === "1";

it.skipIf(!enabled)(
  "measures the real WebGL framebuffer and restores the context",
  async () => {
    await withGradeServer(async (url) => {
      const browser = await chromium.launch({
        args: ["--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
      });
      try {
        const page = await browser.newPage({ deviceScaleFactor: 3, reducedMotion: "reduce" });
        await page.exposeFunction("allowGradeMotion", () =>
          page.emulateMedia({ reducedMotion: "no-preference" }),
        );
        await page.goto(url);
        const result = await page.evaluate(async () => {
          type Grade = typeof import("../../../src/lib/grade") &
            typeof import("../../../src/lib/grade/storage");
          const { grade } = window as Window & { grade?: Grade };
          if (!grade) throw new Error("Missing browser grade module");
          const stored = grade.writeLook(grade.LOOK_PRESETS.warm);
          const storedTemperature = grade.readLook().temperature;
          localStorage.setItem("bobine.look.v1", '{"version":0}');
          const fallbackTemperature = grade.readLook().temperature;
          const output = document.createElement("canvas");
          output.style.cssText = "width:240px;height:120px";
          document.body.append(output);
          const source = document.createElement("canvas");
          source.width = 120;
          source.height = 60;
          const input = source.getContext("2d");
          if (!input) throw new Error("Missing source Canvas 2D context");
          input.fillStyle = "rgb(105, 94, 78)";
          input.fillRect(0, 0, source.width, source.height);
          const image = new Image();
          image.src = source.toDataURL();
          await image.decode();

          const canvases = {
            waveform: document.createElement("canvas"),
            parade: document.createElement("canvas"),
            vectorscope: document.createElement("canvas"),
            histogram: document.createElement("canvas"),
          };
          const paint = grade.createScopePainter(canvases);
          const choices = { input: grade.INPUT_PROFILES.sony, toneMap: "shoulder" } as const;
          const statuses: string[] = [];
          const failures: string[] = [];
          let receive: ((value: import("../../../src/lib/grade").ScopeFrame) => void) | undefined;
          let drawn = 0;
          const renderer = grade.createGradeRenderer(output, {
            ...choices,
            look: grade.LOOK_PRESETS.warm,
            onScopes(frame) {
              drawn++;
              if (!frame.sampleCount) return;
              paint(frame);
              receive?.(frame);
            },
            onContextChange(status) {
              statuses.push(status);
            },
            onError(error) {
              failures.push(String(error));
            },
          });
          function nextFrame() {
            return new Promise<import("../../../src/lib/grade").ScopeFrame>((resolve, reject) => {
              const timeout = setTimeout(() => {
                reject(new Error(failures.join(" / ") || "No frame"));
              }, 3000);
              receive = (frame) => {
                clearTimeout(timeout);
                receive = undefined;
                resolve(frame);
              };
            });
          }
          try {
            renderer.setSource(image);
            renderer.setSplit(0.5);
            const frame = await nextFrame();
            const expected = grade.createGradeTransform(
              grade.LOOK_PRESETS.warm,
              choices,
            )([105 / 255, 94 / 255, 78 / 255]);
            const bin = (plot: import("../../../src/lib/grade").DensityPlot, x: number) => {
              const counts = Array.from(
                { length: 256 },
                (_, level) => plot.counts[level * plot.width + x] ?? 0,
              );
              return counts.indexOf(Math.max(...counts));
            };
            const before = frame.parade.map((plot) => bin(plot, 3));
            const after = frame.parade.map((plot) => bin(plot, plot.width - 4));
            const errors = expected.map((value, i) =>
              Math.abs(Math.round(value * 255) - (after[i] ?? -255)),
            );
            const brightness = Object.entries(canvases).map(([name, canvas]) => {
              const pixels = canvas
                .getContext("2d")
                ?.getImageData(0, 0, canvas.width, canvas.height).data;
              if (!pixels) throw new Error("Missing plot pixels");
              let bright = 0;
              for (let i = 0; i < pixels.length; i += 4) {
                if (Math.max(pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0) > 160)
                  bright++;
              }
              return { name, ratio: bright / (canvas.width * canvas.height) };
            });

            renderer.setSource(source);
            const canvasFrame = await nextFrame();
            const gl = output.getContext("webgl2");
            const extension = gl?.getExtension("WEBGL_lose_context");
            const debug = gl?.getExtension("WEBGL_debug_renderer_info");
            if (!gl || !extension || !debug) throw new Error("Missing WebGL2 test extensions");
            const rasterizer = String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
            const lost = new Promise((resolve) => {
              output.addEventListener("webglcontextlost", resolve, { once: true });
            });
            extension.loseContext();
            await lost;
            await new Promise(requestAnimationFrame);
            const recovery = nextFrame();
            extension.restoreContext();
            const restored = await recovery;

            const video = document.createElement("video");
            video.muted = true;
            video.playsInline = true;
            const stream = source.captureStream(30);
            video.srcObject = stream;
            try {
              const playing = video.play();
              input.fillRect(0, 0, source.width, source.height);
              await playing;
              renderer.setSource(video);
              await nextFrame();
              const settled = drawn;
              for (let i = 0; i < 10; i++) {
                input.fillStyle = i % 2 ? "#ac3c2b" : "#1caf63";
                input.fillRect(0, 0, source.width, source.height);
                await new Promise(requestAnimationFrame);
              }
              const framesInReducedMotion = drawn - settled;
              renderer.render();
              const manualFrame = await nextFrame();
              const { allowGradeMotion } = window as Window & {
                allowGradeMotion?: () => Promise<void>;
              };
              if (!allowGradeMotion) throw new Error("Missing browser motion control");
              const playback = nextFrame();
              await allowGradeMotion();
              for (let i = 0; i < 10; i++) {
                input.fillStyle = i % 2 ? "#7a933e" : "#3459b4";
                input.fillRect(0, 0, source.width, source.height);
                await new Promise(requestAnimationFrame);
              }
              const liveFrame = await playback;
              return {
                savedLook: [stored, storedTemperature, fallbackTemperature],
                rasterizer,
                after,
                before,
                brightness,
                errors,
                failures,
                statuses,
                framesInReducedMotion,
                size: [output.width, output.height],
                counts: [
                  frame.sampleCount,
                  canvasFrame.sampleCount,
                  restored.sampleCount,
                  manualFrame.sampleCount,
                  liveFrame.sampleCount,
                ],
              };
            } finally {
              stream.getTracks().forEach((track) => {
                track.stop();
              });
              video.srcObject = null;
            }
          } finally {
            renderer.destroy();
          }
        });
        expect(result.rasterizer).toContain("SwiftShader");
        expect(result.failures).toEqual([]);
        expect(result.counts).toEqual([32768, 32768, 32768, 32768, 32768]);
        expect(result.savedLook).toEqual([true, 0.24, 0]);
        expect(result.before).toEqual([105, 94, 78]);
        expect(result.after).not.toEqual(result.before);
        expect(Math.max(...result.errors)).toBeLessThanOrEqual(1);
        for (const { name, ratio } of result.brightness) {
          expect(ratio, name).toBeGreaterThan(0);
          expect(ratio, name).toBeLessThan(0.2);
        }
        expect(result.statuses).toEqual(["lost", "restored"]);
        expect(result.size).toEqual([480, 240]);
        expect(result.framesInReducedMotion).toBe(0);
      } finally {
        await browser.close();
      }
    });
  },
  20000,
);
