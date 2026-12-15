import { definePreset, defineSemanticTokens, defineTextStyles, defineTokens } from "@pandacss/dev";

/**
 * readpile design system
 *
 *   tokens (primitive palette)  ->  semanticTokens (roles)  ->  recipes (components)
 *
 * App code and recipes use semantic tokens only. Primitives appear in this file
 * and nowhere else.
 *
 * Themes: dark is the default (`base`). `<html data-theme="light">` switches
 * every semantic color to its `_light` value. Recipes never branch on theme.
 */

const tokens = defineTokens({
  colors: {
    // Dark-theme neutrals, darkest first.
    gray: {
      950: { value: "#111315" },
      925: { value: "#15181B" },
      900: { value: "#181B1F" },
      850: { value: "#1F2328" },
      800: { value: "#22262B" },
      750: { value: "#2A2E34" },
      650: { value: "#4A5058" },
      400: { value: "#A3A9B0" },
      300: { value: "#C9CDD2" },
      200: { value: "#D4D1CA" },
      100: { value: "#ECE9E2" },
    },
    // Light-theme neutrals (warm, to match the dark theme's off-white text), lightest first.
    stone: {
      0: { value: "#FFFFFF" },
      50: { value: "#F6F5F2" },
      100: { value: "#F1EFEA" },
      150: { value: "#EFEDE8" },
      200: { value: "#E8E5DF" },
      300: { value: "#DDD9D1" },
      500: { value: "#8C877D" },
      600: { value: "#5C626A" },
      700: { value: "#3B4047" },
      800: { value: "#2A2D31" },
      900: { value: "#16181B" },
    },
    amber: {
      950: { value: "#1A1206" },
      900: { value: "#2A2218" },
      800: { value: "#4A3410" },
      700: { value: "#A35600" },
      600: { value: "#E08A1E" },
      500: { value: "#F0A040" },
      300: { value: "#FFC27A" },
      200: { value: "#FFD9A3" },
      150: { value: "#FFE2B3" },
      100: { value: "#FCEBD3" },
    },
    teal: {
      700: { value: "#1E7F7C" },
      400: { value: "#5BC0BE" },
    },
    red: {
      950: { value: "#221819" },
      800: { value: "#5A3A3A" },
      700: { value: "#B3261E" },
      300: { value: "#FF9B8F" },
      200: { value: "#E8B4AE" },
      50: { value: "#FDF0EE" },
    },
  },
  fonts: {
    // Set by next/font in app/layout.tsx (variable: "--font-sans" / "--font-mono").
    sans: { value: "var(--font-sans), 'IBM Plex Sans JP', system-ui, sans-serif" },
    mono: { value: "var(--font-mono), 'IBM Plex Mono', ui-monospace, monospace" },
  },
  fontSizes: {
    "2xs": { value: "11px" },
    xs: { value: "12px" },
    sm: { value: "13px" },
    md: { value: "14px" },
    base: { value: "15px" },
    lg: { value: "16px" },
    xl: { value: "17px" },
    "2xl": { value: "18px" },
    "3xl": { value: "28px" },
    "4xl": { value: "32px" },
    "5xl": { value: "40px" },
  },
  radii: {
    xs: { value: "4px" }, // tag
    sm: { value: "6px" }, // input, small button
    md: { value: "8px" }, // primary button, block inside a panel
    lg: { value: "10px" }, // card
    xl: { value: "12px" }, // panel, modal
  },
  sizes: {
    // Control heights. 44px is the touch-target minimum.
    control: {
      sm: { value: "36px" },
      md: { value: "44px" },
      lg: { value: "48px" },
    },
    content: {
      wide: { value: "1360px" }, // app shell
      article: { value: "720px" }, // reading column
      narrow: { value: "760px" }, // settings, onboarding
      form: { value: "400px" }, // sign-in
    },
  },
});

/** dark (base) / light pair */
const t = (dark: string, light: string) => ({ value: { base: dark, _light: light } });

const semanticTokens = defineSemanticTokens({
  colors: {
    bg: {
      canvas: t("{colors.gray.950}", "{colors.stone.50}"), // page; inputs inside panels
      sidebar: t("{colors.gray.925}", "{colors.stone.150}"), // modal side column
      surface: t("{colors.gray.900}", "{colors.stone.0}"), // cards, panels, inputs on the page
      subtle: t("{colors.gray.850}", "{colors.stone.100}"), // block inside a panel
      raised: t("{colors.gray.800}", "{colors.stone.200}"), // tag, active item, avatar
      overlay: t("rgba(8, 9, 11, 0.72)", "rgba(22, 24, 27, 0.4)"), // behind a modal
    },
    fg: {
      DEFAULT: t("{colors.gray.100}", "{colors.stone.900}"),
      reading: t("{colors.gray.200}", "{colors.stone.800}"), // long-form summary text
      subtle: t("{colors.gray.300}", "{colors.stone.700}"), // tag text
      muted: t("{colors.gray.400}", "{colors.stone.600}"), // meta, captions, inactive nav
    },
    border: {
      DEFAULT: t("{colors.gray.750}", "{colors.stone.300}"),
      strong: t("{colors.gray.650}", "{colors.stone.500}"), // dashed "+ tag", hover
    },
    accent: {
      // Fill: solid buttons. Dark text sits on it in both themes.
      DEFAULT: t("{colors.amber.500}", "{colors.amber.500}"),
      hover: t("{colors.amber.300}", "{colors.amber.600}"),
      fg: t("{colors.amber.950}", "{colors.amber.950}"), // text on the fill
      // Lines, icons, links, focus ring: amber 500 is too light on white, so light uses 700.
      emphasis: t("{colors.amber.500}", "{colors.amber.700}"),
      subtle: t("{colors.amber.900}", "{colors.amber.100}"), // selected option background
    },
    highlight: {
      bg: t("{colors.amber.800}", "{colors.amber.150}"), // <mark>
      fg: t("{colors.amber.200}", "{colors.amber.800}"),
    },
    success: {
      fg: t("{colors.teal.400}", "{colors.teal.700}"),
    },
    danger: {
      fg: t("{colors.red.300}", "{colors.red.700}"),
      border: t("{colors.red.800}", "{colors.red.200}"),
      bg: t("{colors.red.950}", "{colors.red.50}"),
    },
  },
});

const textStyles = defineTextStyles({
  display: { value: { fontSize: "5xl", fontWeight: 700, lineHeight: 1.3 } }, // article page title
  heading: {
    lg: { value: { fontSize: "4xl", fontWeight: 700, lineHeight: 1.35 } }, // modal title, onboarding
    md: { value: { fontSize: "3xl", fontWeight: 700, lineHeight: 1.4 } }, // page h1
    sm: { value: { fontSize: "2xl", fontWeight: 700, lineHeight: 1.5 } }, // section h2
  },
  title: { value: { fontSize: "2xl", fontWeight: 500, lineHeight: 1.45 } }, // article row title
  body: {
    DEFAULT: { value: { fontSize: "base", lineHeight: 1.6 } },
    sm: { value: { fontSize: "md", lineHeight: 1.6 } },
  },
  reading: { value: { fontSize: "xl", lineHeight: 1.9 } }, // article summary
  caption: { value: { fontSize: "sm", lineHeight: 1.5 } },
  meta: { value: { fontFamily: "mono", fontSize: "xs", lineHeight: 1.5 } }, // "Zenn · 4時間前"
  label: {
    value: {
      fontFamily: "mono",
      fontSize: "xs",
      fontWeight: 500,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
  }, // "SOURCES", "MY NOTE"
});

export const readpilePreset = definePreset({
  name: "@readpile/preset",
  conditions: {
    extend: {
      light: "[data-theme=light] &",
    },
  },
  globalCss: {
    html: {
      bg: "bg.canvas",
      color: "fg",
      fontFamily: "sans",
      textStyle: "body",
      colorScheme: "dark",
      "&[data-theme=light]": { colorScheme: "light" },
    },
    a: { color: "inherit", textDecoration: "none" },
    mark: { bg: "highlight.bg", color: "highlight.fg", px: "2px", borderRadius: "2px" },
    "::selection": { bg: "highlight.bg", color: "highlight.fg" },
    ":focus-visible": {
      outline: "2px solid token(colors.accent.emphasis)",
      outlineOffset: "2px",
    },
  },
  theme: {
    extend: {
      tokens,
      semanticTokens,
      textStyles,
    },
  },
});

export default readpilePreset;
