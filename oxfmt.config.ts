import { defineConfig } from "oxfmt";

const config = defineConfig({
  endOfLine: "lf",
  tabWidth: 2,
  sortImports: true,
  semi: true,
});

export default config;
