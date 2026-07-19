import {
  LayoutDashboard,
  Sparkles,
  Users,
  MapPinned,
  Bus,
  Leaf,
  Accessibility,
  Siren,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  shortcut?: string;
  description: string;
}

/** Single source of truth for platform navigation — consumed by Sidebar, MobileNav, CommandPalette. */
export const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    shortcut: "D",
    description: "Mission control overview",
  },
  {
    label: "AI Assistant",
    href: "/ai-assistant",
    icon: Sparkles,
    shortcut: "A",
    description: "Structured AI guidance modules",
  },
  {
    label: "Crowd Intelligence",
    href: "/crowd-intelligence",
    icon: Users,
    shortcut: "C",
    description: "Density, flow, and predictions",
  },
  {
    label: "Smart Navigation",
    href: "/navigation",
    icon: MapPinned,
    shortcut: "N",
    description: "Interactive stadium map",
  },
  {
    label: "Transportation",
    href: "/transportation",
    icon: Bus,
    shortcut: "T",
    description: "Metro, bus, rideshare, parking",
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    icon: Leaf,
    shortcut: "S",
    description: "Energy, water, carbon, waste",
  },
  {
    label: "Accessibility",
    href: "/accessibility",
    icon: Accessibility,
    shortcut: "Y",
    description: "Services and display preferences",
  },
  {
    label: "Emergency Center",
    href: "/emergency",
    icon: Siren,
    shortcut: "E",
    description: "Incidents, evacuation, medical routing",
  },
];

export const secondaryNavItems: NavItem[] = [
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Role, theme, preferences",
  },
];
