# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Uses npm (`package-lock.json`).

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run format                      # prettier --write on all .ts/.tsx files
npx shadcn@latest add <component>   # add a UI component to components/ui
```

No test framework is configured.

## Architecture

Next.js 16 App Router app on React 19, still close to the shadcn/ui starter template. The `@/*` import alias maps to the repo root (there is no `src/`).

- **UI primitives are Base UI, not Radix.** `components.json` uses the `base-nova` style, so `components/ui/*` wraps `@base-ui/react`. Radix-based shadcn examples won't carry over directly; for example, Base UI composes with the `render` prop instead of `asChild`.
- **`cn` is an npm package** that replaces `clsx` + `tailwind-merge`. Generated components import it from `"cn"`; `lib/utils.ts` re-exports it as `@/lib/utils`.
- **Tailwind v4 is configured in CSS.** There is no `tailwind.config`. Theme tokens are CSS variables in `app/globals.css`: light values in `:root`, dark values in `.dark`, mapped to utilities under `@theme inline`. A new color token needs all three.
- **Theming** goes through `components/theme-provider.tsx` (`next-themes`, class-based, system default), which wraps the app in `app/layout.tsx`. It also registers a global `d` hotkey that toggles dark mode except when focus is in a text field, so avoid binding a bare `d` elsewhere.
- **Supabase** (`@supabase/ssr`, `@supabase/supabase-js`) is installed but not wired up: there are no clients, env vars, or auth code yet. Supabase examples that use `middleware.ts` need adapting, since this Next.js version deprecates that convention in favor of `proxy.ts`.

Prettier style is no semicolons, double quotes, and sorted Tailwind classes (including inside `cn()` and `cva()`).
