import { Autocomplete, AutocompleteChip } from "@acciiio/ui/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";

import { DRIVER_OPTIONS, MENU_GROUPS } from "../config/lab-custom-options";

export const LabAutocompleteCustomOptions = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="ac-custom-menu">메뉴 그룹과 단축키</FieldLabel>
        <Autocomplete
          id="ac-custom-menu"
          options={MENU_GROUPS}
          placeholder="메뉴 선택"
          searchPlaceholder="메뉴 검색"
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
        <FieldDescription>검색 결과가 없는 그룹은 숨깁니다.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-custom-driver">기사 여러 명 선택</FieldLabel>
        <Autocomplete
          multiple
          id="ac-custom-driver"
          options={DRIVER_OPTIONS}
          placeholder="기사 선택"
          searchPlaceholder="기사 이름 검색"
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
        <FieldDescription>목록에는 연락처까지, 칩에는 이름과 차종만 표시합니다.</FieldDescription>
      </Field>
    </div>
  );
};
