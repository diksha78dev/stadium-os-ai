"use client";

import { usePathname } from "next/navigation";
import { Moon, Sun, Search, Bell } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/navigation";
import { useCommandPalette } from "@/lib/hooks/useCommandPalette";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * Top bar shown across all platform pages. Contains the current page title
 * (for screen-reader/landmark clarity), the search trigger, theme toggle,
 * and a notifications affordance. Mobile gets its own condensed header via
 * MobileNav rather than this component being squeezed to fit.
 */
export function Topbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { open } = useCommandPalette();

  const currentPage = navItems.find((item) => item.href === pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-md lg:px-6">
      <div className="min-w-0">
        <h1 className="truncate text-sm font-semibold text-foreground">
          {currentPage?.label ?? "StadiumOS AI"}
        </h1>
        {currentPage && (
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {currentPage.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={open}
                aria-label="Open command palette"
                className="hidden sm:inline-flex"
              >
                <Search className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Search (⌘K)</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="View alerts">
                <Bell className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Alerts</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
              >
                <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle theme</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div
          className="ml-1 flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
          aria-label="Signed in as Operations Staff"
        >
          OS
        </div>
      </div>
    </header>
  );
}
