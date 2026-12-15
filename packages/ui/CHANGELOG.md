# @acciiio/ui

## 0.3.0

### Minor Changes

- 9ab73f5: Add status palettes, feedback, navigation, data display, file and text inputs, layout controls, trees and a structured rich text editor. Support remote autocomplete results, matching field sizes, pending buttons, counted textareas, date shortcuts and full-screen modals.
  
  Virtualize large trees and command lists. Reuse the shared selection and input controls, add keyboard navigation to the editor toolbar, and distinguish clickable, disabled, busy and draggable states with appropriate cursors.
  
  Add composable Alert, Empty, Attachment and Pagination parts, Badge rendering and KbdGroup. Replace the Sonner subpath with `@acciiio/ui/toast`. Migrate callers to `toast.add`, `toast.update` and `toast.close` as described in the README.

### Patch Changes

- Updated dependencies [9ab73f5]
  - @acciiio/hooks@0.1.3

## 0.2.0

### Minor Changes

- d58c84b: Add status palettes, feedback, navigation, data display, file and text inputs, layout controls, trees and a structured rich text editor. Support remote autocomplete results, matching field sizes, pending buttons, counted textareas, date shortcuts and full-screen modals.
  
  Virtualize large trees and command lists. Reuse the shared selection and input controls, add keyboard navigation to the editor toolbar, and distinguish clickable, disabled, busy and draggable states with appropriate cursors.
  
  Add composable Alert, Empty, Attachment and Pagination parts, Badge rendering and KbdGroup. Replace the Sonner subpath with `@acciiio/ui/toast`. Migrate callers to `toast.add`, `toast.update` and `toast.close` as described in the README.

### Patch Changes

- Updated dependencies [d58c84b]
  - @acciiio/hooks@0.1.2

## 0.1.2

### Patch Changes

- 2344bd1: Add createOptionLookup and reuse its index for repeated Select and Autocomplete selections. Load only the date formatter needed for date values and reuse the calendar month formatter with English as its default. Keep PasswordInput masked when extra input props include a type.
- Updated dependencies [2344bd1]
  - @acciiio/utils@0.2.0
  - @acciiio/hooks@0.1.1

## 0.1.1

### Patch Changes

- 1673e4c: Change tailwind class name value
