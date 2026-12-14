import type { AutocompleteOption } from "@acciiio/ui/autocomplete";

export const CITY_OPTIONS: AutocompleteOption[] = [
  { value: "seoul", label: "Seoul" },
  { value: "busan", label: "Busan" },
  { value: "daegu", label: "Daegu" },
  { value: "incheon", label: "Incheon" },
  { value: "gwangju", label: "Gwangju" },
  { value: "daejeon", label: "Daejeon" },
  { value: "ulsan", label: "Ulsan" },
  { value: "sejong", label: "Sejong" },
  { value: "gyeonggi", label: "Gyeonggi" },
  { value: "gangwon", label: "Gangwon" },
  { value: "chungbuk", label: "North Chungcheong" },
  { value: "chungnam", label: "South Chungcheong" },
  { value: "jeonbuk", label: "North Jeolla" },
  { value: "jeonnam", label: "South Jeolla" },
  { value: "gyeongbuk", label: "North Gyeongsang" },
  { value: "gyeongnam", label: "South Gyeongsang" },
  { value: "jeju", label: "Jeju", disabled: true },
];

export const CARRIER_OPTIONS: AutocompleteOption[] = [
  { value: "C001", label: "Hanbit Logistics" },
  { value: "C002", label: "Daehan Transport" },
  { value: "C003", label: "Dawn Express" },
  { value: "C004", label: "Blue Line Logistics" },
  { value: "C005", label: "Green Freight" },
];
