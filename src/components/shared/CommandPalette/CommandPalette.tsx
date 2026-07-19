"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, Moon, Sun, LayoutDashboard } from "lucide-react";
import { useTheme } from "next-themes";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { navItems, secondaryNavItems } from "@/lib/navigation";
import { useCommandPalette } from "@/lib/hooks/useCommandPalette";
import { cn } from "@/lib/utils/cn";

/**
 * Global command palette (Cmd/Ctrl+K). Provides fast keyboard-first
 * navigation across every platform page — a core "feels like Raycast/Linear"
 * requirement, and a meaningful accessibility win: keyboard-only users can
 * reach any page without tabbing through the sidebar.
 */
export function CommandPalette() {
  const { isOpen, close, toggle } = useCommandPalette();
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const runCommand = React.useCallback(
    (action: () => void) => {
      close();
      action();
    },
    [close],
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (open ? toggle() : close())}>
      <DialogContent
        hideClose
        className="max-w-xl overflow-hidden p-0"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <Command
          className="flex flex-col"
          shouldFilter
          label="Global command palette"
        >
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Search className="size-4 text-muted-foreground" aria-hidden="true" />
            <Command.Input
              autoFocus
              placeholder="Search pages, actions..."
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 scrollbar-thin">
            <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>

            <Command.Group
              heading="Navigate"
              className="px-2 py-1.5 text-xs font-medium text-muted-foreground [&_[cmdk-group-heading]]:mb-1"
            >
              {navItems.map((item) => (
                <Command.Item
                  key={item.href}
                  value={`${item.label} ${item.description}`}
                  onSelect={() => runCommand(() => router.push(item.href))}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground",
                    "aria-selected:bg-secondary aria-selected:text-secondary-foreground",
                  )}
                >
                  <item.icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.shortcut && (
                    <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  )}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Preferences"
              className="px-2 py-1.5 text-xs font-medium text-muted-foreground [&_[cmdk-group-heading]]:mb-1"
            >
              <Command.Item
                value="toggle theme dark light"
                onSelect={() => runCommand(() => setTheme(theme === "dark" ? "light" : "dark"))}
                className="flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-secondary aria-selected:text-secondary-foreground"
              >
                {theme === "dark" ? (
                  <Sun className="size-4 text-muted-foreground" aria-hidden="true" />
                ) : (
                  <Moon className="size-4 text-muted-foreground" aria-hidden="true" />
                )}
                Toggle theme
              </Command.Item>
              {secondaryNavItems.map((item) => (
                <Command.Item
                  key={item.href}
                  value={item.label}
                  onSelect={() => runCommand(() => router.push(item.href))}
                  className="flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-secondary aria-selected:text-secondary-foreground"
                >
                  <item.icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  {item.label}
                </Command.Item>
              ))}
              <Command.Item
                value="go to dashboard home"
                onSelect={() => runCommand(() => router.push("/dashboard"))}
                className="flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-secondary aria-selected:text-secondary-foreground"
              >
                <LayoutDashboard className="size-4 text-muted-foreground" aria-hidden="true" />
                Go to Dashboard
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
