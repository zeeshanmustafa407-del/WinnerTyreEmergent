import { MessageCircle, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { MAPS_URL, TEL_HREF, waHref } from "@/lib/business";

// Mobile conversion bar — Call / WhatsApp / Directions, always one thumb-tap away (<768px).
export function MobileStickyBar() {
  const { t } = useLang();
  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 shadow-[0_-6px_24px_rgba(11,11,12,0.10)] backdrop-blur-xl md:hidden"
    >
      <a
        href={TEL_HREF}
        data-testid="sticky-call-button"
        className="flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-foreground transition-colors hover:text-gold-deep"
      >
        <Phone className="h-4 w-4 text-gold" aria-hidden />
        {t("final.call")}
      </a>
      <a
        href={waHref()}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="sticky-whatsapp-button"
        className="flex h-14 flex-col items-center justify-center gap-0.5 border-x border-border text-[11px] font-semibold text-foreground transition-colors hover:text-gold-deep"
      >
        <MessageCircle className="h-4 w-4 text-gold" aria-hidden />
        {t("final.wa")}
      </a>
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="sticky-directions-button"
        className="flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-foreground transition-colors hover:text-gold-deep"
      >
        <Navigation className="h-4 w-4 text-gold" aria-hidden />
        {t("final.dir")}
      </a>
    </div>
  );
}
