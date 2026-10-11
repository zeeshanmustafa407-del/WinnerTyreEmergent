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
    <footer data-testid="footer" className="border-t border-border bg-panel-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <img
            src="/winner-logo-full.png"
            alt={`${lang === "ar" ? b.name_ar : b.name_en} logo`}
            className="h-12 w-auto object-contain"
            width={206}
            height={95}
            loading="lazy"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("footer.blurb")}</p>
          <a
            href={b.gbp_url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-rating-badge"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-tint px-3 py-1.5 text-xs font-semibold text-gold-deep"
          >
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
            {b.rating} · {b.review_count} Google
          </a>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t("footer.links")}</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((q) => (
              <li key={q.to}>
                <Link to={q.to} data-testid={`footer-link-${q.key.split(".")[1]}`} className="text-sm text-muted-foreground transition-colors hover:text-gold-deep">
                  {t(q.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t("footer.services")}</h3>
          <ul className="mt-4 space-y-2.5">
            {content.services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services#${s.slug}`}
                  data-testid={`footer-service-${s.slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-gold-deep"
                >
                  {pick(lang, s.name_en, s.name_ar)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t("footer.contact")}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{pick(lang, b.address_en, b.address_ar)}</span>
            </li>
            <li>
              <a href={TEL_HREF} data-testid="footer-phone-link" className="flex items-center gap-2.5 transition-colors hover:text-gold-deep">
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
                className="flex items-center gap-2.5 transition-colors hover:text-gold-deep"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                {t("location.wa")}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${b.email}`}
                data-testid="footer-email-link"
                className="flex items-center gap-2.5 transition-colors hover:text-gold-deep"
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

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <p data-testid="footer-copyright">
            © {year} {lang === "ar" ? b.name_ar : b.name_en}. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" data-testid="footer-privacy-link" className="transition-colors hover:text-gold-deep">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" data-testid="footer-terms-link" className="transition-colors hover:text-gold-deep">
              {t("footer.terms")}
            </Link>
            <Link to="/wp-guide" data-testid="footer-guide-link" className="transition-colors hover:text-gold-deep">
              {t("footer.guide")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
