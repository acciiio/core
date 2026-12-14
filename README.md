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

## Tests

After `pnpm install`, install the matching Chromium binary once with `pnpm exec playwright install chromium --only-shell`. On Linux CI use `--with-deps` as well.

- `pnpm test` runs the utility suite in Node and the React suites in headless Chromium. Run `pnpm test:watch` while editing.
- `pnpm test:coverage` checks the thresholds and writes `coverage/index.html`. Run `node tests/coverage-summary.ts` for package totals.
- `pnpm typecheck` checks the tests and their imports. Package builds also check declarations.
- `pnpm test:e2e` builds the packages and starts a temporary Lab on 127.0.0.1 port 3917. Stop any other Lab dev server for this checkout first.

Tests live under each package's `tests/` directory, outside the published `dist/` tree. Add cases there for public behavior, including failure paths. The Playwright suite in `e2e/` exercises built packages through the Lab. Only Vitest contributes to the coverage percentages.

| Scope | Lines | Branches | Functions | Statements |
| --- | ---: | ---: | ---: | ---: |
| Utils and hooks, each | 100% | 100% | 100% | 100% |
| UI and overall, each | 95% | 90% | 95% | 95% |

The **Core checks** workflow runs on pushes, pull requests, published GitHub releases and manual dispatch. The run summary shows weighted package totals. Download the coverage artifact within 14 days for the HTML report. Failed browser traces are available for 7 days.

A future publishing workflow can call `./.github/workflows/checks.yml` as a reusable job and make publication depend on its success. The release event runs after publication. These checks do not publish packages.

## Local starter

Before the first GitHub Packages release, place this checkout at `../acciiio/core` relative to `bp`.
Run `pnpm build:packages` here, then `pnpm install` in `bp`. Repeat after package changes.
The starter temporarily overrides the three `@acciiio` dependencies in its `pnpm-workspace.yaml`.
After the packages are available, configure the scope for GitHub Packages, remove those overrides and run `pnpm install` in the starter.
