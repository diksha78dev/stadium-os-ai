"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { navItems, secondaryNavItems } from "@/lib/navigation";
import { useCommandPalette } from "@/lib/hooks/useCommandPalette";
import { cn } from "@/lib/utils/cn";
import { Separator } from "@/components/ui/separator";

/**
 * Persistent desktop sidebar (≥1024px). Hidden on mobile in favor of
 * MobileNav's bottom bar + slide-out sheet — this is a dedicated mobile
 * layout, not a shrunk version of this component.
 */
export function Sidebar() {
  const pathname = usePathname();
  const { open } = useCommandPalette();

  return (
    <aside
      className="hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex"
      aria-label="Primary navigation"
    >
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard" aria-label="StadiumOS AI home">
          <Logo />
        </Link>
      </div>

      <div className="px-3">
        <button
          onClick={open}
          className="flex w-full items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-borderStrong hover:text-foreground"
        >
          <Search className="size-3.5" aria-hidden="true" />
          <span className="flex-1 text-left">Search...</span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">
            ⌘K
          </kbd>
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4 scrollbar-thin">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Separator />

      <div className="space-y-0.5 px-3 py-4">
        {secondaryNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
