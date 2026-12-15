import { lint } from "@caffelatte23/oxc-config";
import { defineConfig } from "oxlint";

const config = defineConfig({
  extends: [lint],
  plugins: ["nextjs", "react", "jsx-a11y", "import"],
  categories: {
    correctness: "error",
  },
});

export default config;
