# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server
npm run build     # type-check + production build
npm run lint      # ESLint
npm run preview   # preview production build
```

## Architecture

Single-page React app — all logic lives in `src/App.tsx`. No routing, no external state library.

**Tailwind setup:** v4 via `@tailwindcss/vite` plugin (registered in `vite.config.ts`). No `tailwind.config.js` needed — content is auto-detected. Global styles in `src/index.css` use `@import "tailwindcss"`.

**Todo state shape:**
```ts
interface Todo { id: number; text: string; done: boolean }
```
State is in-memory only (no persistence). `id` is `Date.now()` for new todos.

update @CLAUDE.md file after each major change and keep it up to date