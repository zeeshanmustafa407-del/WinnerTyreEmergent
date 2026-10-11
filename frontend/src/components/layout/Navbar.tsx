import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Globe, Menu, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { cn } from "@/lib/utils";
import { TEL_HREF } from "@/lib/business";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { to: "/", key: "nav.home", testid: "home" },
  { to: "/tyres", key: "nav.tyres", testid: "tyres" },
  { to: "/services", key: "nav.services", testid: "services" },
  { to: "/about", key: "nav.about", testid: "about" },
  { to: "/reviews", key: "nav.reviews", testid: "reviews" },
  { to: "/contact", key: "nav.contact", testid: "contact" },
];

// Section 2 — premium sticky nav. Transparent over the hero, glass after 24px of scroll.
export function Navbar() {
  const { t, lang, toggle } = useLang();
  const { content } = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const name = lang === "ar" ? content.business.name_ar : content.business.name_en;

  return (
    <header
      data-testid="navbar"
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-zinc-800/80 bg-zinc-950/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" data-testid="navbar-logo-link" className="flex min-w-0 items-center gap-3">
          <img
            src="/winner-logo.jpg"
            alt="Winner Tyre Trading logo"
            className="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 ring-1 ring-gold/40"
            width={40}
            height={40}
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[15px] font-bold tracking-tight">{name}</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              {t("footer.mv")} · 24/7
            </span>
          </span>
        </Link>

        <nav className="hidden items-stretch gap-7 self-stretch lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-testid={`nav-link-${item.testid}`}
              className={({ isActive }) =>
                cn(
                  "group relative flex items-center text-sm transition-colors duration-200",
                  isActive ? "text-gold" : "text-zinc-300 hover:text-white",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {t(item.key)}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 bottom-3 h-0.5 bg-gold transition-transform duration-200",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            data-testid="lang-toggle-button"
            aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
            className="flex h-9 items-center gap-1.5 rounded-full border border-zinc-700/80 px-3 text-xs font-semibold text-zinc-300 transition-colors duration-200 hover:border-gold/50 hover:text-gold"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden />
            {lang === "en" ? "عربي" : "EN"}
          </button>

          <a
            href={TEL_HREF}
            data-testid="nav-call-button"
            className="hidden h-9 items-center gap-2 rounded-md bg-gold px-4 text-[13px] font-bold text-ink shadow-[0_0_1px_rgba(255,255,255,0.1)] transition-all duration-200 hover:bg-gold-soft active:scale-[0.98] sm:flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            {t("nav.call")}
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  data-testid="mobile-menu-button"
                  aria-label={t("nav.menu")}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700/80 text-zinc-200 transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
                />
              }
            >
              <Menu className="h-5 w-5" aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 border-zinc-800 bg-panel">
              <SheetTitle className="sr-only">{t("nav.menu")}</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    data-testid={`mobile-nav-link-${item.testid}`}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-md px-3 py-3 text-base font-medium transition-colors",
                        isActive ? "bg-secondary text-gold" : "text-zinc-200 hover:bg-secondary/60",
                      )
                    }
                  >
                    {t(item.key)}
                  </NavLink>
                ))}
                <a
                  href={TEL_HREF}
                  data-testid="mobile-menu-call-button"
                  className="mt-4 flex h-11 items-center justify-center gap-2 rounded-md bg-gold text-sm font-bold text-ink"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {t("hero.ctaCall")}
                </a>
                <button
                  type="button"
                  onClick={toggle}
                  data-testid="mobile-lang-toggle-button"
                  className="mt-2 flex h-11 items-center justify-center gap-2 rounded-md border border-zinc-700 text-sm font-semibold text-zinc-200"
                >
                  <Globe className="h-4 w-4" aria-hidden />
                  {lang === "en" ? "العربية" : "English"}
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
