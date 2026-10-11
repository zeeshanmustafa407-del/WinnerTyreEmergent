import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";

// Every page renders inside this chrome: announcement strip, nav, content, footer, mobile bar.
export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  // Scroll to top on navigation; honour #hash deep links (footer service links, /services#slug).
  useEffect(() => {
    if (window.location.hash) {
      const t = setTimeout(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* spacer so the fixed mobile bar never covers footer content */}
      <div className="h-14 md:hidden" aria-hidden />
      <MobileStickyBar />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
