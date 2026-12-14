# acciiio/core

Node 26 · pnpm 12.29.0

```sh
pnpm install
pnpm dev
```

Open `/lab` on the development server. Changes in all three packages compile in watch mode.
The Lab and its form examples are private to this workspace. Production builds return 404 for Lab routes.

| Path | Import example |
| --- | --- |
| `packages/ui` | `import { Button } from "@acciiio/ui/button"` |
| `packages/hooks` | `import { useIsMobile } from "@acciiio/hooks/use-mobile"` |
| `packages/utils` | `import { isDateValue } from "@acciiio/utils/date"` |

Use a subpath for each module. Install each package the app imports directly.
Use React 19.3.1 or later within React 19 and the same version of React DOM.
Load the theme once in the app's Tailwind v4 stylesheet. It registers the compiled UI files for class detection.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/inter";
@import "@acciiio/ui/theme.css";
```

Mount `TooltipProvider`, `ModalHost` and `Toaster` once as in `apps/lab/src/app/entrypoint/providers.tsx`.

## Verify

- `pnpm lint` checks the workspace with Biome.
- `pnpm build` builds the three ESM packages and their TypeScript declarations, then the Next.js Lab.
- After the build, `pnpm --filter "./packages/*" pack` creates local archives with versioned dependencies.

## Local starter

Before the first GitHub Packages release, place this checkout at `../acciiio/core` relative to `bp`.
Run `pnpm build:packages` here, then `pnpm install` in `bp`. Repeat after package changes.
The starter temporarily overrides the three `@acciiio` dependencies in its `pnpm-workspace.yaml`.
After the packages are available, configure the scope for GitHub Packages, remove those overrides and run `pnpm install` in the starter.
