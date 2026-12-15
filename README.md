# acciiio/core

Node 26 · pnpm 12.29.0

```sh
pnpm install
pnpm dev
```

Open `/lab` on the development server. Changes in all three packages compile in watch mode.
The Lab and its form examples are private to this workspace. Production builds return 404 for Lab routes.

The packages are published on npm. Install the ones an app imports:

```sh
pnpm add @acciiio/ui @acciiio/hooks @acciiio/utils
```

| Path | Import example |
| --- | --- |
| `packages/ui` | `import { Button } from "@acciiio/ui/button"` |
| `packages/hooks` | `import { useIsMobile } from "@acciiio/hooks/use-mobile"` |
| `packages/utils` | `import { isDateValue } from "@acciiio/utils/date"` |

Use a subpath for each module. Install each package the app imports directly.
Use React 19.3.1 or later within React 19 and the same version of React DOM. `@acciiio/ui` also needs Tailwind CSS v4.
Load the theme once in the app's Tailwind v4 stylesheet. It registers the compiled UI files for class detection.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/inter";
@import "@acciiio/ui/theme.css";
```

Mount `TooltipProvider`, `ModalHost` and `Toaster` once as in `apps/lab/src/app/entrypoint/providers.tsx`.

## UI reference

Run `pnpm dev` and open `/lab`. The header switches between light and dark mode. Open **Example code** below an example to copy the running source. Imports are per module, for example `import { TreeSelect } from "@acciiio/ui/tree-select"`.

| Lab page | Modules under `@acciiio/ui/` |
| --- | --- |
| `/lab/foundations` | `theme.css` includes success, warning and info palettes with foreground and border colors |
| `/lab/notices` | `badge`, `alert`, `banner`, `progress` |
| `/lab/utilities` | `copy-button`, `truncated-text`, `kbd` |
| `/lab/states` | `empty`, `error-state`, `result`, `loading-overlay` |
| `/lab/records` | `avatar`, `statistic`, `descriptions`, `timeline` |
| `/lab/menus` | `dropdown-menu`, `context-menu`, `command` |
| `/lab/navigation` | `tabs`, `segmented-control`, `accordion`, `steps`, `pagination` |
| `/lab/entry` | `search-input`, `formatted-input`, `tag-input`, `input-otp` |
| `/lab/controls` | `slider`, `color-picker`, `input`, `select`, `date-input` |
| `/lab/editing` | `rich-text-editor`, `textarea`, `autocomplete` |
| `/lab/toast` | `toast` |
| `/lab/files` | `attachment`, `file-upload`, `image-preview` |
| `/lab/layout` | `scroll-area`, `resizable`, `modal` |
| `/lab/hierarchy` | `tree`, `tree-select` |

### Migrating from Sonner

Switch imports from `@acciiio/ui/sonner` to `@acciiio/ui/toast`. Mount `<Toaster position="top-center" />` once in the client providers. Replace `toast.success(message)` with `toast.add({ type: "success", title: message })` and `toast.dismiss(id)` with `toast.close(id)`. Set `timeout: 0` to keep a toast open. Use `toast.update(id, options)` for progress and handle rejections from `toast.promise`. Use a second manager from `createToastManager()` for an isolated preview.

### Working with the new controls

- Use `AlertTitle`, `AlertDescription` and `AlertAction` inside `Alert` or `Banner`, or pass `title` and `action` directly. Compose an `Empty` with `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription` and `EmptyContent`, or pass a title and description. `Result` and `ErrorState` use the same layout.
- `Badge` accepts `render={<a href="#details" />}`. Wrap multiple `Kbd` elements in `KbdGroup`.
- For linked pages, pass `getPageHref={(page, size) => "?page=" + page + "&size=" + size}` to `Pagination`, or compose `PaginationRoot` with content, items and links. The default buttons call `onPageChange`. Read the current page from the URL in link mode.
- `Attachment` displays media, file metadata and actions. `FileUpload` uses it for local selections.

- `Badge`, `Alert`, `Banner` and `Result` accept status variants. For unknown progress, pass `value={null}`. Use `Button` with `loading` and optional `loadingText` to prevent duplicate actions.
- `CopyButton` takes the full string via `value` and reports clipboard success or failure via `onCopyResult`. `TruncatedText` accepts a string child and optional `lines`. Constrain its width so it can overflow.
- `Pagination` uses one-based page numbers and a positive page size. `Steps.current` is zero-based. `Command` is an inline keyboard picker. The app owns any keyboard shortcuts displayed by `Kbd`.
- Pass `controlSize="sm"` or `"lg"` to `Input` and `Select` to match their heights. `DateRangeInput.presets` takes an array of label and range callbacks, evaluated on click. Use `CountedTextarea` from `textarea` for an optional character limit and counter.
- `FormattedInput` takes a formatter for digit strings, displays separators and submits digits. `TagInput` submits repeated entries under one name. Associate a label with `InputOTP` via its `id`.
- For remote `Autocomplete`, supply the result page as `options`, and pass `remote={{ onSearch, selectedOptions, loading, error }}`. Include previously selected items that may be absent from the current results in `selectedOptions`. The app manages request cancellation, retries and error messages.
- `FileUpload` selects and previews local files. The app owns the upload request and server-side validation. With `name`, read the selection using `FormData.getAll`.
- `Tree` and `TreeSelect` use unique string values and single selection. Left and Right control branches, Up and Down move focus, Enter selects. Use `expanded` and `onExpandedChange` to own expansion state.
- With 200 or more visible nodes, `Tree` uses a scrollable viewport and mounts only nearby rows and the focused row. `Command` and flat `Autocomplete` lists use the same threshold by option count. Grouped options keep their headings and items together. Keep the input arrays stable between renders when the data has not changed.
- `RichTextEditor` uses Tiptap with a Base UI formatting toolbar. Left and Right move between toolbar buttons. It reads and emits a structured `RichTextValue` document. With `name`, the form value is JSON text. Validate documents before storing or rendering them. Import the editor only on screens that need it.
- `ModalLayout` accepts `fullScreen` or `fullScreen="mobile"`. Use `fixed` to choose which parts stay visible while scrolling.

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

The **Core checks** workflow runs on pull requests, published GitHub releases and manual dispatch. Pushes to `main` run it through the **Release** workflow. The run summary shows weighted package totals. Download the coverage artifact within 14 days for the HTML report. Failed browser traces are available for 7 days.

The **Release** workflow calls these checks as a reusable job, and publishes only after they pass. The checks themselves do not publish packages.

## Release

The three packages are published publicly to npm under the `@acciiio` organization with Changesets and npm trusted publishing. No npm token is stored: GitHub Actions publishes through OIDC with provenance.

`main` is protected. Every change goes through a pull request, and the `verify` check must pass before it can be merged. Only organization owners can merge (ruleset **Owner merges only**); nobody can push to `main` directly. Merged branches are deleted automatically.

Workflows pin every action to a commit SHA, and the repository refuses unpinned actions. Dependabot proposes pin updates weekly, a week after each release. Review the action's release notes before merging one.

### Every change

1. Work on a branch. If the change touches `packages/ui`, `packages/hooks` or `packages/utils`, run `pnpm changeset` in a terminal, pick the packages and the bump type, write one line for the changelog, and commit the generated `.changeset/*.md` file with the code. Changes to the Lab, tests, docs or CI need no changeset.
2. Push, open a pull request, wait for `verify` and merge it. Merging does not publish.

| Change | Bump while on 0.x |
| --- | --- |
| Bug fix or internal improvement | `patch` |
| New feature | `minor` |
| Breaking change | `minor` |

### Publishing

1. When `main` has changesets, the **Release** workflow opens or updates a **Version Packages** pull request with the new versions and changelogs. Later changesets are added to the same pull request.
2. GitHub holds the checks of that pull request until a maintainer allows them. Click **Approve and run workflows** on the pull request.
3. When `verify` passes, merge the **Version Packages** pull request. This is the release. The Release workflow runs the checks on `main` again, publishes only if they pass, then creates a git tag and a GitHub release for each published package.
4. Follow it under **Actions → Release**. Apps update with `pnpm up @acciiio/ui`.

`pnpm check:packages` builds the packages and lints each packed archive with publint. CI runs the same lint.

### Adding a package

npm accepts a trusted publisher only for a package that already exists, so publish its first version by hand from an interactive terminal (not through an editor or agent), then connect it:

```sh
pnpm whoami                                  # must print an @acciiio member
pnpm build:packages
pnpm -r publish --access public --no-git-checks
cd ~                                         # npm commands are refused inside this repo
npm trust github @acciiio/<name> --file release.yml --repo acciiio/core --allow-publish
```

- `devEngines` allows only pnpm in this repo, so run `npm` commands from another directory.
- npm asks for two-factor authentication for each package, which needs an interactive terminal.
- pnpm reads its own config (`%LOCALAPPDATA%\pnpm\config\config.yaml` on Windows) before `~/.npmrc`. If `pnpm whoami` fails after `npm login`, an old token there is in the way.

## Local starter

The `bp` starter still overrides the three `@acciiio` dependencies in its `pnpm-workspace.yaml` with this checkout at `../acciiio/core`. Now that the packages are on npm, remove those overrides and run `pnpm install` in `bp` to use the published versions.
To try unreleased changes there later, add the overrides back, run `pnpm build:packages` here and `pnpm install` in `bp`, and remove them again before committing in `bp`.
