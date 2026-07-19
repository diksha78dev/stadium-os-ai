"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Menu, X, Search } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { navItems, secondaryNavItems } from "@/lib/navigation";
import { useCommandPalette } from "@/lib/hooks/useCommandPalette";
import { cn } from "@/lib/utils/cn";

/** Primary 4 destinations get direct bottom-tab access; the rest live in the slide-out sheet. */
const primaryMobileItems = navItems.slice(0, 4);

/**
 * Mobile navigation (below 1024px). Two parts:
 *  1. Fixed bottom tab bar — thumb-reachable, matches native app conventions.
 *  2. Slide-out sheet (triggered by "More") — full nav list, dedicated
 *     touch-friendly layout, not the desktop sidebar resized.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const { open: openCommandPalette } = useCommandPalette();

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center border-t border-border bg-card/95 backdrop-blur-md lg:hidden"
      >
        {primaryMobileItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
            >
              <item.icon className="size-5" aria-hidden="true" />
              {item.label.split(" ")[0]}
            </Link>
          );
        })}
        <button
          onClick={() => setSheetOpen(true)}
          className="flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium text-muted-foreground"
          aria-label="More navigation options"
        >
          <Menu className="size-5" aria-hidden="true" />
          More
        </button>
      </nav>

      <DialogPrimitive.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 lg:hidden" />
          <DialogPrimitive.Content
            className="fixed inset-y-0 left-0 z-50 flex w-[85vw] max-w-sm flex-col bg-card p-0 shadow-xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left lg:hidden"
            aria-describedby={undefined}
          >
            <DialogPrimitive.Title className="sr-only">Navigation menu</DialogPrimitive.Title>
            <div className="flex h-16 items-center justify-between px-5">
              <Logo />
              <DialogPrimitive.Close
                aria-label="Close menu"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="size-5" />
              </DialogPrimitive.Close>
            </div>

            <button
              onClick={() => {
                setSheetOpen(false);
                openCommandPalette();
              }}
              className="mx-4 flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2.5 text-sm text-muted-foreground"
            >
              <Search className="size-4" aria-hidden="true" />
              Search...
            </button>

            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4" aria-label="Full navigation">
              {[...navItems, ...secondaryNavItems].map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSheetOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    <item.icon className="size-5 shrink-0" aria-hidden="true" />
                    <span>
                      {item.label}
                      <span className="block text-xs font-normal text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
