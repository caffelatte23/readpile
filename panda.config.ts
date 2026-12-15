import { defineConfig } from "@pandacss/dev";

import { readpilePreset } from "@/foundations/preset";

export default defineConfig({
  presets: ["@pandacss/preset-base", "@pandacss/preset-panda", readpilePreset],
  preflight: true,
  include: ["./src/**/*.{js,jsx,ts,tsx}"],
  exclude: [],
  theme: {
    extend: {},
  },
  outdir: "styled-system",
  jsxFramework: "react",
});
