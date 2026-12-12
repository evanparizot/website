// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://evan.parizot.dev",
  // Pages build to <page>/index.html, which nginx serves with `try_files $uri $uri/`.
  build: { format: "directory" },
});
