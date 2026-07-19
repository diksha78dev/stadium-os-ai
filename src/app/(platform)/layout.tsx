import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { OfflineBanner } from "@/components/shared/OfflineBanner";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <OfflineBanner />
        <Topbar />
        <main
          id="main-content"
          className="flex-1 overflow-y-auto pb-20 scrollbar-thin lg:pb-0"
          tabIndex={-1}
        >
          <div className="mx-auto max-w-[1600px] px-4 py-6 lg:px-6">{children}</div>
        </main>
      </div>
      <MobileNav />
      <CommandPalette />
    </div>
  );
}
