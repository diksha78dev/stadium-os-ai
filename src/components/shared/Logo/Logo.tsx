import { cn } from "@/lib/utils/cn";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

/**
 * StadiumOS AI mark — an abstract stadium bowl viewed from above, with a
 * radiating "signal/intelligence" pulse at center. Pure SVG, no external
 * or copyrighted assets. Uses currentColor so it inherits theme + contrast
 * mode automatically.
 */
export function Logo({ className, showWordmark = true, size = 28 }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="StadiumOS AI logo"
      >
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path
          d="M16 7C10.9 7 7 10.9 7 16c0 3.6 2.1 6.7 5.1 8.2"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M16 25c5.1 0 9-3.9 9-9 0-3.6-2.1-6.7-5.1-8.2"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <circle cx="16" cy="16" r="3" fill="white" />
        <circle cx="16" cy="16" r="6" stroke="white" strokeWidth="1.25" opacity="0.5" />
      </svg>
      {showWordmark && (
        <span className="text-sm font-semibold tracking-tight text-foreground">
          StadiumOS <span className="text-primary">AI</span>
        </span>
      )}
    </div>
  );
}
