import { handle } from "@astrojs/cloudflare/handler";
import { purgeExpiredTelemetry } from "./lib/db/analyticsRepo";
import { runDb } from "./lib/db/runtime";

export default {
  fetch: handle,
  // Hourly cron (cloudflare.config.ts): raw events must go after 24 h even without traffic.
  async scheduled() {
    await runDb(purgeExpiredTelemetry());
  },
};
