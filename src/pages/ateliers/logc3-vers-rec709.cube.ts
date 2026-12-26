import type { APIRoute } from "astro";
import { INPUT_PROFILES, LOOK_PRESETS } from "../../lib/grade";
import { exportCube } from "../../lib/grade/cube";
export const prerender = true;

/** Reference conversion offered by the log workshop, built from the lab engine. */
export const GET: APIRoute = () =>
  new Response(
    exportCube(LOOK_PRESETS.neutral, {
      input: INPUT_PROFILES.arri,
      output: "rec709-gamma24",
      toneMap: "shoulder",
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
