"use client";

import * as React from "react";
import { WifiOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePreferences } from "@/providers/PreferencesProvider";

/**
 * Global connectivity banner. Mounted once in the platform layout.
 * Announces state changes to assistive tech via aria-live so screen
 * reader users aren't silently left on stale data.
 */
export function OfflineBanner() {
  const [isOffline, setIsOffline] = React.useState(false);
  const { reducedMotion } = usePreferences();

  React.useEffect(() => {
    setIsOffline(!navigator.onLine);
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center gap-2 bg-warning-500 px-4 py-2 text-xs font-medium text-white"
        >
          <WifiOff className="size-3.5" aria-hidden="true" />
          You&apos;re offline. Showing last-known data — some features are unavailable.
        </motion.div>
      )}
    </AnimatePresence>
  );
}
