import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { TEL_HREF, waHref } from "@/lib/business";

const QUICK = [
  { to: "/", key: "nav.home" },
  { to: "/tyres", key: "nav.tyres" },
  { to: "/services", key: "nav.services" },
  { to: "/about", key: "nav.about" },
  { to: "/reviews", key: "nav.reviews" },
  { to: "/contact", key: "nav.contact" },
];

// Section 14 — footer: identity, navigation, contact, hours. Every link real.
export function Footer() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const b = content.business;
  const year = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="border-t border-zinc-800/80 bg-panel">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/winner-logo.jpg"
              alt="Winner Tyre Trading logo"
              className="h-11 w-11 rounded-full bg-white p-0.5 ring-1 ring-gold/40"
              width={44}
              height={44}
              loading="lazy"
            />
            <p className="font-heading text-base font-bold tracking-tight">{lang === "ar" ? b.name_ar : b.name_en}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("footer.blurb")}</p>
          <a
            href={b.gbp_url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-rating-badge"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#221A08] px-3 py-1.5 text-xs font-semibold text-gold"
          >
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
            {b.rating} · {b.review_count} Google
          </a>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">{t("footer.links")}</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((q) => (
              <li key={q.to}>
                <Link to={q.to} data-testid={`footer-link-${q.key.split(".")[1]}`} className="text-sm text-zinc-300 transition-colors hover:text-gold">
                  {t(q.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">{t("footer.services")}</h3>
          <ul className="mt-4 space-y-2.5">
            {content.services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services#${s.slug}`}
                  data-testid={`footer-service-${s.slug}`}
                  className="text-sm text-zinc-300 transition-colors hover:text-gold"
                >
                  {pick(lang, s.name_en, s.name_ar)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">{t("footer.contact")}</h3>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{pick(lang, b.address_en, b.address_ar)}</span>
            </li>
            <li>
              <a href={TEL_HREF} data-testid="footer-phone-link" className="flex items-center gap-2.5 transition-colors hover:text-gold">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span dir="ltr">{b.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-link"
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                {t("location.wa")}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${b.email}`}
                data-testid="footer-email-link"
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                {b.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{pick(lang, b.hours_en, b.hours_ar)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-zinc-500 sm:px-6 lg:px-8">
          <p data-testid="footer-copyright">
            © {year} {lang === "ar" ? b.name_ar : b.name_en}. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" data-testid="footer-privacy-link" className="transition-colors hover:text-gold">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" data-testid="footer-terms-link" className="transition-colors hover:text-gold">
              {t("footer.terms")}
            </Link>
            <Link to="/wp-guide" data-testid="footer-guide-link" className="transition-colors hover:text-gold">
              {t("footer.guide")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
