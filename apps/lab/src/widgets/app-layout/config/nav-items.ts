import { FlaskConicalIcon, type LucideIcon } from "lucide-react";
import type { Route } from "next";

import { LAB_GROUPS } from "@/shared/config";

interface NavSubItem {
  group?: string;
  title: string;
  to: Route;
}

interface NavItem {
  title: string;
  to: Route;
  icon: LucideIcon;
  items?: NavSubItem[];
}

const LAB_NAV_ITEM: NavItem = {
  title: "Lab",
  to: "/lab",
  icon: FlaskConicalIcon,
  items: LAB_GROUPS.flatMap((group) =>
    group.items.map(({ title, to }, index) => ({
      title,
      to,
      group: index === 0 ? group.title : undefined,
    })),
  ),
};

export const NAV_ITEMS: NavItem[] = [
  // The Lab exists only in development builds (conventions 8.4).
  ...(process.env.NODE_ENV === "development" ? [LAB_NAV_ITEM] : []),
];
