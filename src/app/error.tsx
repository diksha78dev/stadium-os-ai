"use client";

import * as React from "react";
import { AlertOctagon, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/Logo";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // In production this would report to an error-tracking service.
    // eslint-disable-next-line no-console
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
          <Logo size={36} />
          <div className="flex size-16 items-center justify-center rounded-full bg-danger-50 text-danger-600 dark:bg-danger-500/10 dark:text-danger-500">
            <AlertOctagon className="size-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Something went wrong
            </h1>
            <p className="max-w-sm text-sm text-muted-foreground">
              An unexpected error occurred. You can try again, or head back to
              the dashboard.
            </p>
          </div>
          <Button onClick={reset}>
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
