import {
  LayoutDashboard,
  UserRound,
  SlidersVertical,
  type LucideIcon,
  ArrowRightLeft,
  Search,
  NotebookPen,
} from "lucide-react";

export const ROUTES = {
  home: "/",
  squad: "/squad",
  tactics: "/tactics",
  transfers: "/transfers",
  scouting: "/scounting",
  notes: "/notes",
};

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Übersicht", path: ROUTES.home, icon: LayoutDashboard },
  { label: "Kader", path: ROUTES.squad, icon: UserRound },
  { label: "Taktik", path: ROUTES.tactics, icon: SlidersVertical },
  { label: "Transfers", path: ROUTES.transfers, icon: ArrowRightLeft },
  { label: "Scouting", path: ROUTES.scouting, icon: Search },
  { label: "Notizen", path: ROUTES.notes, icon: NotebookPen },
];
