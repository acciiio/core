# acciiio/core

React components, hooks and TypeScript utilities for [Genesis](https://github.com/acciiio/genesis) and other React apps. Core publishes three packages independently. The [Lab](#explore-the-lab) contains the interactive examples and their source.

| Package | Version used below | Import example |
| --- | --- | --- |
| [@acciiio/ui](https://www.npmjs.com/package/@acciiio/ui) | [0.2.0](packages/ui/CHANGELOG.md) | `import { Button } from "@acciiio/ui/button"` |
| [@acciiio/hooks](https://www.npmjs.com/package/@acciiio/hooks) | [0.1.2](packages/hooks/CHANGELOG.md) | `import { useIsMobile } from "@acciiio/hooks/use-mobile"` |
| [@acciiio/utils](https://www.npmjs.com/package/@acciiio/utils) | [0.2.0](packages/utils/CHANGELOG.md) | `import { isDateValue } from "@acciiio/utils/date"` |

[Install](#install) | [Upgrade from UI 0.1.x](#upgrade-from-ui-01x) | [Lab](#explore-the-lab) | [Verify](#verify) | [Release](#release)

## Install

Starting a new Next.js app? [Use the Genesis template](https://github.com/acciiio/genesis/generate) and follow its [setup guide](https://github.com/acciiio/genesis#start-a-project). Genesis already includes the theme and providers.

For an existing app, install the packages you import directly. UI and Hooks use React 19.3.1 or later within React 19. Match the React DOM version to React. UI also needs Tailwind CSS v4.

```sh
# In a React app with Tailwind CSS v4 already configured
pnpm add @acciiio/ui@0.2.0
# Only if the app imports these packages directly
pnpm add @acciiio/hooks@0.1.2 @acciiio/utils@0.2.0
```

### Load the theme

To match the [Lab stylesheet](apps/lab/src/app/styles/index.css), install any missing style dependencies and import the styles once in your global CSS. The theme registers the compiled UI files for Tailwind class detection. Set the `dark` class on the root element to switch palettes.

```sh
pnpm add tw-animate-css @fontsource-variable/inter
pnpm add -D shadcn
```

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/inter";
@import "@acciiio/ui/theme.css";
```

### Mount the providers

Wrap the app once with `Providers` as in the [Lab root layout](apps/lab/app/layout.tsx). Keep the hosts inside the app's context so modal content can use it.

```tsx
"use client";

import { ModalHost } from "@acciiio/ui/modal";
import { Toaster } from "@acciiio/ui/toast";
import { TooltipProvider } from "@acciiio/ui/tooltip";
import type { ReactNode } from "react";

export const Providers = ({ children }: { children: ReactNode }) => (
  <TooltipProvider>
    {children}
    <ModalHost />
    <Toaster position="top-center" />
  </TooltipProvider>
);
```

### Try a component

This example displays a notification when the user selects a folder. Each module has its own import path.

```tsx
"use client";

import { toast } from "@acciiio/ui/toast";
import { TreeSelect } from "@acciiio/ui/tree-select";

const folders = [
  { value: "work", label: "Work", children: [{ value: "reports", label: "Reports" }] },
  { value: "personal", label: "Personal" },
];

export const FolderPicker = () => (
  <TreeSelect
    label="Folder"
    name="folder"
    nodes={folders}
    onChange={(value) => toast.add({ title: `Selected folder ID: ${value}` })}
  />
);
```

## Upgrade from UI 0.1.x

**UI 0.2.0 removes `@acciiio/ui/sonner`.** A dependency range such as `^0.1.2` excludes `0.2.0`. Select the new minor version explicitly.

1. If Genesis still uses the temporary toast patch, remove `@acciiio/ui@0.1.2` from `patchedDependencies` and `@acciiio/ui@0.1.2>sonner` from `overrides` in `pnpm-workspace.yaml`. Delete `patches/acciiio-ui-0.1.2-toast.patch`. Keep unrelated patches and overrides.
2. Run `pnpm add @acciiio/ui@0.2.0`. If the app imports Hooks directly, update it with `pnpm add @acciiio/hooks@0.1.2`.
3. Update the provider and all toast calls together. Keep one app-wide `Toaster`. Review and commit the updated lockfile with the migration.

| Before | UI 0.2.0 |
| --- | --- |
| `import { toast, Toaster } from "@acciiio/ui/sonner"` | `import { toast, Toaster } from "@acciiio/ui/toast"` |
| `toast.success(message)` | `toast.add({ type: "success", title: message })` |
| `toast.error(message)` | `toast.add({ type: "error", title: message })` |
| `toast.dismiss(id)` | `toast.close(id)` |
| `toast.dismiss()` | `toast.close()` |

Use `timeout: 0` for a persistent toast and `toast.update(id, options)` to change it in place. Handle rejections from `toast.promise`. For an isolated preview, pass a separate manager from `createToastManager()` to `Toaster`. See the [toast recipes](apps/lab/src/pages/lab/ui/lab-toast-recipes.tsx).

## Explore the Lab

Use Node.js 26 and pnpm 12.29.0 in this repository.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000/lab](http://localhost:3000/lab). The header toggles light and dark mode. Expand **Example code** to copy an example's source. All three packages compile in watch mode. The Lab is private to the workspace and its routes return 404 in production.

| Lab page | Modules under `@acciiio/ui/` |
| --- | --- |
| `/lab/foundations` | `theme.css` for colors, typography, spacing, radii and shadows |
| `/lab/utilities` | `copy-button`, `truncated-text`, `kbd` |
| `/lab/input` | `input`, `password-input`, `field` |
| `/lab/textarea` | `textarea` |
| `/lab/number` | `number-input` |
| `/lab/entry` | `search-input`, `formatted-input`, `tag-input`, `input-otp` |
| `/lab/controls` | `slider`, `color-picker`, `input`, `select`, `date-input` |
| `/lab/files` | `attachment`, `file-upload`, `image-preview` |
| `/lab/editing` | `rich-text-editor`, `textarea`, `autocomplete` |
| `/lab/select` | `select` |
| `/lab/autocomplete` | `autocomplete` |
| `/lab/checkbox` | `checkbox`, `checkbox-group` |
| `/lab/radio-group` | `radio-group` |
| `/lab/switch` | `switch` |
| `/lab/hierarchy` | `tree`, `tree-select` |
| `/lab/date` | `date-input` for dates and ranges |
| `/lab/time` | `time-input` for times and ranges |
| `/lab/notices` | `badge`, `alert`, `banner`, `progress` |
| `/lab/states` | `empty`, `error-state`, `result`, `loading-overlay` |
| `/lab/toast` | `toast` |
| `/lab/button` | `button` |
| `/lab/menus` | `dropdown-menu`, `context-menu`, `command` |
| `/lab/navigation` | `tabs`, `segmented-control`, `accordion`, `steps`, `pagination` |
| `/lab/records` | `avatar`, `statistic`, `descriptions`, `timeline` |
| `/lab/layout` | `scroll-area`, `resizable`, `modal` |
| `/lab/modal` | `modal` for confirmations and forms |

## Component notes

### Forms and selection

- Match `Input` and `Select` heights with `controlSize="sm"` or `"lg"`. Use `CountedTextarea` from `textarea` for a character count and optional limit.
- `FormattedInput` displays separators and submits digits. `TagInput` submits repeated entries under one name. Associate a label with `InputOTP` via its `id`.
- `DateRangeInput` and `TimeRangeInput` submit both endpoints under one name in start and end order. Read them with `formData.getAll(name)`. Date presets evaluate their range callbacks when clicked.
- Use the native `form` attribute on date, time, number, select and autocomplete controls to submit to a form elsewhere on the page. A cancelled reset preserves pending edits.
- Hooks 0.1.2 respects cancelled keyboard events and active text composition when clearing a selection. For remote `Autocomplete`, pass the current page as `options` and keep off-page selections in `remote.selectedOptions`. The app controls requests, cancellation and retries. See the [remote example](apps/lab/src/pages/lab/ui/lab-example-remote.tsx).
- `Attachment` displays file metadata, media and actions. `FileUpload` selects and previews local files. Read them with `formData.getAll(name)`. The app handles uploads and validates files on the server.
- `RichTextEditor` uses Tiptap and emits a structured `RichTextValue`. With `name`, it submits JSON text. Replacing the document resets undo history. Validate documents before storage or rendering and import the editor only on screens that use it.

### Large lists and navigation

- Give each tree node a unique, nonempty string value. Keep the `nodes` array stable while the data is unchanged so `TreeSelect` can reuse its path index. Pass a new array when the data changes.
- In a tree, Left and Right control branches, Up and Down move focus, and Enter selects. Use `expanded` and `onExpandedChange` to control expansion.
- At 200 visible nodes, `Tree` virtualizes rows and keeps the focused item mounted. `Command` and flat `Autocomplete` lists use the same threshold by option count. Grouped options stay with their headings.
- `Pagination` uses one-based page numbers and a positive page size. Buttons call `onPageChange`. For links, supply `getPageHref` and read the current page from the URL. See the [pagination example](apps/lab/src/pages/lab/ui/lab-example-pagination.tsx). `Steps.current` is zero-based.
- `Command` is an inline keyboard picker. The app handles the shortcuts shown by `Kbd` or `KbdGroup`.

### Feedback and overlays

- Use `Button` with `loading` and optional `loadingText` to prevent duplicate actions. For indeterminate progress, pass `value={null}` to `Progress`.
- `Badge`, `Alert`, `Banner` and `Result` accept status variants. Render a linked badge with `render={<a href="#details" />}`. Compose an alert with `AlertTitle`, `AlertDescription` and `AlertAction`, or pass `title` and `action` directly.
- Compose `Empty` with `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription` and `EmptyContent`, or pass a title and description. `Result` and `ErrorState` share this layout.
- `CopyButton` copies the full `value` and reports success through `onCopyResult`. Constrain the width of `TruncatedText` and set `lines` for multiline truncation.
- `ModalLayout` accepts `fullScreen` or `fullScreen="mobile"`. Use `fixed` to keep the header or footer visible. `useModalDiscardGuard` asks for confirmation before discarding edits.

## Test Core with Genesis

For published packages, update dependencies in [Genesis](https://github.com/acciiio/genesis) and run its checks. If Genesis still uses UI 0.1.x, [complete the migration](#upgrade-from-ui-01x) first. To try a local change before publishing, keep `core` and `genesis` in sibling directories.

1. Run `pnpm build:packages` in Core.
2. In Genesis, add these entries to the existing `overrides` map in `pnpm-workspace.yaml`. Keep the other overrides.

   ```yaml
   overrides:
     "@acciiio/ui": "file:../core/packages/ui"
     "@acciiio/hooks": "file:../core/packages/hooks"
     "@acciiio/utils": "file:../core/packages/utils"
   ```

3. In Genesis, run `pnpm install`, `pnpm typecheck` and `pnpm test:e2e`. Rebuild Core and reinstall in Genesis after local package changes.
4. Remove the local overrides and run `pnpm install` again before committing Genesis. Check that its lockfile resolves Core packages from npm.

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
- `pnpm check:packages` builds all three packages and runs `publint --strict` in each package directory.
- After the build, `pnpm --filter "./packages/*" pack` creates local archives with versioned dependencies.

### Tests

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

Core publishes each package independently through Changesets and npm trusted publishing. GitHub Actions uses OIDC with provenance. The workspace root and the Lab stay private.

The Actions bot manages version pull requests and tags. A separate job publishes GitHub Releases as [@charmingjae](https://github.com/charmingjae) using each package's changelog. Only that job receives the personal token. It runs on a fresh runner without checking out or building the project.

`main` is protected. Every change goes through a pull request, and the `verify` check must pass before it can be merged. Only organization owners can merge (ruleset **Owner merges only**). Direct pushes to `main` are blocked. Merged branches are deleted automatically.

Workflows pin every action to a commit SHA, and the repository refuses unpinned actions. Dependabot proposes pin updates weekly, a week after each release. Review the action's release notes before merging one.

### Pull request descriptions

Open a pull request with the default **Summary** and **Test** headings or an empty body. When checks start and finish, GitHub Actions fills in the commit subjects, changed paths, version changes and a link to the run. The Test table shows the status of each check, Vitest and Playwright totals, and line, branch, function and statement coverage. Failed suites list up to three test names each. The run link opens the logs. Missing reports leave the counts unavailable. A compatibility reminder flags changes worth reviewing, including major upgrades and minor upgrades before 1.0.

Write your own bullets outside the `<!-- acciiio:... -->` blocks. The workflow replaces only those blocks on later pushes and retries. It skips forks, bot authors, custom descriptions without both headings, and runs for older commits. The workflow uses the default branch and the built-in GitHub token. No extra secrets are required.

Run `node --test .github/scripts/pr-body.test.mjs` to check the formatting and update rules locally.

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
2. If GitHub requests approval on the version pull request, click **Approve and run workflows**.
3. When `verify` passes, merge the **Version Packages** pull request. The Release workflow runs checks on `main` again. After they pass, Changesets publishes to npm and pushes tags. The `github-release` job publishes a GitHub Release for each package that reached npm.
4. Follow it under **Actions → Release**. Check [GitHub Releases](https://github.com/acciiio/core/releases) and the npm versions. Choose an explicit version when crossing a 0.x minor boundary.

Run `pnpm changeset status` to preview pending package bumps locally. Keep the example versions at the top of this README in sync with the documented APIs.

### GitHub Release credentials

Before the first automated release and whenever the token expires, sign in as `charmingjae` and [create a fine-grained token](https://github.com/settings/personal-access-tokens/new?name=Core%20GitHub%20Releases&target_name=acciiio&contents=write&expires_in=90). Select `acciiio` as the resource owner, grant access only to `core` and set **Contents** to **Read and write**. Store it as the `RELEASE_TOKEN` secret in the [github-release environment](https://github.com/acciiio/core/settings/environments/30790584002/edit). Keep this environment restricted to the `main` branch.

If the token is missing, expired or belongs to another account, the GitHub Release job fails. The npm packages and tags may already be public. Update the secret and re-run only the failed GitHub Release jobs from the original workflow run. Existing releases are skipped.

### Adding a package

For the first publication, replace `<name>` with the new package name and use an interactive terminal. Configure trusted publishing for subsequent releases.

```sh
pnpm whoami                                  # must print an @acciiio member
pnpm build:packages
pnpm --filter "@acciiio/<name>" publish --access public
cd ~                                         # npm commands are refused inside this repo
npm trust github "@acciiio/<name>" --file release.yml --repo acciiio/core --allow-publish
```

- `devEngines` allows only pnpm in this repo, so run `npm` commands from another directory.
- npm asks for two-factor authentication for each package, which needs an interactive terminal.
- pnpm reads its own config (`%LOCALAPPDATA%\pnpm\config\config.yaml` on Windows) before `~/.npmrc`. If `pnpm whoami` fails after `npm login`, an old token there is in the way.

## License

[MIT](LICENSE)
