<h1 align="center">Readpile</h1>

<p align="center">
  <strong>A focused web feed reader and reading-note workspace.</strong><br>
  Built with Next.js 16, React 19, Ark UI, and a strict token-driven Panda CSS design system.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000.svg" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg" alt="React 19">
  <img src="https://img.shields.io/badge/Styling-Panda%20CSS-FDE047.svg" alt="Styling: Panda CSS">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6.svg" alt="TypeScript 5">
</p>

---

Readpile is a web application for following technical feeds, filtering unread and annotated articles, and keeping structured reading notes alongside your feed stream.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **UI Primitives**: [Ark UI](https://ark-ui.com/)
- **Styling**: [Panda CSS](https://panda-css.com/) with `strictTokens` and a custom 3-layer token/semantic-token/recipe foundation
- **Linting & Formatting**: [Oxlint](https://oxc.rs/) & [Oxfmt](https://oxc.rs/) via `@caffelatte23/oxc-config`
- **Tooling**: `pnpm`, `mise`, and `hk` Git hooks

## Design System

Readpile uses a strict 3-layer design system under `src/foundations/`:

1. **Tokens** — Primitive palette and scale values
2. **Semantic Tokens** — Role-based surface, foreground, and accent tokens that switch cleanly between dark (default) and light (`data-theme="light"`) modes with ≥ 4.5:1 contrast
3. **Recipes** — Accessible UI component recipes (`button`, `iconButton`, `chip`, `tag`, `input`, `statusDot`, `navLink`, `card`, `panel`, `alert`, `field`)

See [src/foundations/README.md](src/foundations/README.md) for full design system documentation.

## Getting Started

### Prerequisites

- **Node.js 20+** and **pnpm 12**
- **[mise](https://mise.jdx.dev/)** (optional, for `hk` Git hooks)

### Install & Run

```sh
git clone https://github.com/caffelatte23/readpile.git
cd readpile
pnpm install     # Runs `panda codegen` via prepare script
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```sh
pnpm build
pnpm start
```

## Project Structure

| Path | Description |
| --- | --- |
| `src/app/` | Next.js App Router pages, layout, and global CSS layers |
| `src/foundations/` | Custom Panda CSS preset, tokens, semantic tokens, and recipes |
| `panda.config.ts` | Panda CSS configuration with `strictTokens: true` |
| `oxlint.config.ts` / `oxfmt.config.ts` | Oxc linter and formatter configuration |
