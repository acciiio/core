import { Autocomplete, AutocompleteChip } from "@acciiio/ui/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";

import { DRIVER_OPTIONS, MENU_GROUPS } from "../config/lab-custom-options";

export const LabAutocompleteCustomOptions = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="ac-custom-menu">Menu groups and shortcuts</FieldLabel>
        <Autocomplete
          id="ac-custom-menu"
          options={MENU_GROUPS}
          placeholder="Select a menu item"
          searchPlaceholder="Search menu items"
          renderGroupLabel={(group) => (
            <>
              <group.icon />
              {group.label}
            </>
          )}
          renderValue={(option) => (
            <>
              <option.icon className="text-muted-foreground" />
              <span className="truncate">{option.label}</span>
            </>
          )}
          renderOption={(option) => (
            <>
              <option.icon className="text-muted-foreground" />
              <span>{option.label}</span>
              {option.shortcut && (
                <span className="ml-auto text-xs tracking-widest text-muted-foreground">
                  {option.shortcut}
                </span>
              )}
            </>
          )}
        />
        <FieldDescription>Groups with no matches are hidden.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-custom-driver">Select multiple drivers</FieldLabel>
        <Autocomplete
          multiple
          id="ac-custom-driver"
          options={DRIVER_OPTIONS}
          placeholder="Select drivers"
          searchPlaceholder="Search by driver name"
          renderOption={(option) => (
            <div className="flex flex-col">
              <span>
                {option.label} <span className="text-xs text-muted-foreground">{option.value}</span>
              </span>
              <span className="text-xs text-muted-foreground">
                {option.vehicle} · {option.phone}
              </span>
            </div>
          )}
          renderChip={(option) => (
            <AutocompleteChip>
              {option.label}
              <span className="text-muted-foreground">{option.vehicle}</span>
            </AutocompleteChip>
          )}
        />
        <FieldDescription>
          The list includes contact details. Chips show only the name and vehicle type.
        </FieldDescription>
      </Field>
    </div>
  );
};
