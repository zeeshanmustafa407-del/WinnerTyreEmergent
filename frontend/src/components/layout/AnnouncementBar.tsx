import { Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { TEL_HREF } from "@/lib/business";

// Section 1 — verified announcement strip: the shop runs 24/7, the strip says exactly that.
export function AnnouncementBar() {
  const { t } = useLang();
  return (
    <div data-testid="announcement-bar" className="relative z-50 bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-0.5 px-4 py-1.5 text-[12px] font-semibold sm:justify-between">
        <p className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          {t("ann.hours")}
        </p>
        <a
          href={TEL_HREF}
          data-testid="announcement-phone-link"
          className="hidden items-center gap-1.5 text-gold underline-offset-2 hover:underline sm:flex"
        >
          <Phone className="h-3 w-3" aria-hidden />
          {t("ann.cta")}
        </a>
      </div>
    </div>
  );
}
