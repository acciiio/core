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
    label: "Pages",
    icon: FileTextIcon,
    options: [
      { value: "home", label: "Home", icon: HouseIcon, shortcut: "⌘H" },
      { value: "dashboard", label: "Dashboard", icon: PanelsTopLeftIcon, shortcut: "⌘D" },
      { value: "notifications", label: "Notifications", icon: BellIcon, shortcut: "⌘N" },
    ],
  },
  {
    label: "Actions",
    icon: ZapIcon,
    options: [
      { value: "new-document", label: "New document", icon: PlusIcon, shortcut: "⌘T" },
      { value: "edit-profile", label: "Edit profile", icon: PencilIcon },
      { value: "log-out", label: "Sign out", icon: LogOutIcon, shortcut: "⌘Q" },
    ],
  },
];

interface DriverOption extends AutocompleteOption {
  phone: string;
  vehicle: string;
}

export const DRIVER_OPTIONS: DriverOption[] = [
  { value: "D001", label: "Minsu Kim", phone: "010-1234-5678", vehicle: "1-ton flatbed" },
  { value: "D002", label: "Seoyeon Lee", phone: "010-2345-6789", vehicle: "2.5-ton wing van" },
  { value: "D003", label: "Jihoon Park", phone: "010-3456-7890", vehicle: "5-ton freezer truck" },
  {
    value: "D004",
    label: "Yujin Choi",
    phone: "010-4567-8901",
    vehicle: "1-ton box truck",
    disabled: true,
  },
];

interface StatusOption extends SelectOption {
  icon: LucideIcon;
  isNegative?: boolean;
}

export const STATUS_ICON_OPTIONS: StatusOption[] = [
  { value: "received", label: "Received", icon: InboxIcon },
  { value: "dispatched", label: "Dispatched", icon: UserCheckIcon },
  { value: "in-transit", label: "In transit", icon: TruckIcon },
  { value: "delivered", label: "Completed", icon: CircleCheckIcon },
  { value: "canceled", label: "Canceled", icon: CircleXIcon, isNegative: true },
];

export const VEHICLE_GROUPS: OptionGroup<SelectOption>[] = [
  {
    label: "Small",
    options: [
      { value: "1t-cargo", label: "1-ton flatbed" },
      { value: "1t-box", label: "1-ton box truck" },
    ],
  },
  {
    label: "Medium",
    options: [
      { value: "2.5t-wing", label: "2.5-ton wing van" },
      { value: "3.5t-cargo", label: "3.5-ton flatbed" },
    ],
  },
  {
    label: "Large",
    options: [
      { value: "5t-refrigerated", label: "5-ton freezer truck" },
      { value: "11t-wing", label: "11-ton wing van" },
    ],
  },
];
