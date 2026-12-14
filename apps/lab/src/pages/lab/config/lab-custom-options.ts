import type { AutocompleteOption } from "@acciiio/ui/autocomplete";
import type { SelectOption } from "@acciiio/ui/select";
import type { OptionGroup } from "@acciiio/utils/option-groups";
import {
  BellIcon,
  CircleCheckIcon,
  CircleXIcon,
  FileTextIcon,
  HouseIcon,
  InboxIcon,
  LogOutIcon,
  type LucideIcon,
  PanelsTopLeftIcon,
  PencilIcon,
  PlusIcon,
  TruckIcon,
  UserCheckIcon,
  ZapIcon,
} from "lucide-react";

interface MenuOption extends AutocompleteOption {
  icon: LucideIcon;
  shortcut?: string;
}

interface MenuGroup extends OptionGroup<MenuOption> {
  icon: LucideIcon;
}

export const MENU_GROUPS: MenuGroup[] = [
  {
    label: "페이지",
    icon: FileTextIcon,
    options: [
      { value: "home", label: "홈", icon: HouseIcon, shortcut: "⌘H" },
      { value: "dashboard", label: "대시보드", icon: PanelsTopLeftIcon, shortcut: "⌘D" },
      { value: "notifications", label: "알림", icon: BellIcon, shortcut: "⌘N" },
    ],
  },
  {
    label: "동작",
    icon: ZapIcon,
    options: [
      { value: "new-document", label: "새 문서", icon: PlusIcon, shortcut: "⌘T" },
      { value: "edit-profile", label: "프로필 수정", icon: PencilIcon },
      { value: "log-out", label: "로그아웃", icon: LogOutIcon, shortcut: "⌘Q" },
    ],
  },
];

interface DriverOption extends AutocompleteOption {
  phone: string;
  vehicle: string;
}

export const DRIVER_OPTIONS: DriverOption[] = [
  { value: "D001", label: "김민수", phone: "010-1234-5678", vehicle: "1톤 카고" },
  { value: "D002", label: "이서연", phone: "010-2345-6789", vehicle: "2.5톤 윙바디" },
  { value: "D003", label: "박지훈", phone: "010-3456-7890", vehicle: "5톤 냉동탑" },
  { value: "D004", label: "최유진", phone: "010-4567-8901", vehicle: "1톤 탑차", disabled: true },
];

interface StatusOption extends SelectOption {
  icon: LucideIcon;
  isNegative?: boolean;
}

export const STATUS_ICON_OPTIONS: StatusOption[] = [
  { value: "received", label: "접수", icon: InboxIcon },
  { value: "dispatched", label: "배차", icon: UserCheckIcon },
  { value: "in-transit", label: "운송 중", icon: TruckIcon },
  { value: "delivered", label: "완료", icon: CircleCheckIcon },
  { value: "canceled", label: "취소", icon: CircleXIcon, isNegative: true },
];

export const VEHICLE_GROUPS: OptionGroup<SelectOption>[] = [
  {
    label: "소형",
    options: [
      { value: "1t-cargo", label: "1톤 카고" },
      { value: "1t-box", label: "1톤 탑차" },
    ],
  },
  {
    label: "중형",
    options: [
      { value: "2.5t-wing", label: "2.5톤 윙바디" },
      { value: "3.5t-cargo", label: "3.5톤 카고" },
    ],
  },
  {
    label: "대형",
    options: [
      { value: "5t-refrigerated", label: "5톤 냉동탑" },
      { value: "11t-wing", label: "11톤 윙바디" },
    ],
  },
];
