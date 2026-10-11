import { CodeBlock } from "./CodeBlock";

// Guide tab 4 — the exact custom CSS/JS the design needs. Small, targeted, maintainable.
const STICKY_HEADER_JS = `// assets/header.js — toggles .header-scrolled past 24px (no library needed)
const header = document.querySelector('.wtt-header');
if (header) {
  const onScroll = () => header.classList.toggle('header-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}`;

const STICKY_HEADER_CSS = `.wtt-header {
  position: sticky; top: 0; z-index: 40;
  background: rgba(11, 12, 14, 0.6);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid transparent;
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.wtt-header.header-scrolled {
  background: rgba(2, 6, 23, 0.85);
  backdrop-filter: blur(24px);
  border-bottom-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
}`;

const MARQUEE_CSS = `.wtt-marquee { overflow: hidden; }
.wtt-marquee-track {
  display: flex; width: max-content; gap: 3.5rem;
  animation: wtt-marquee 36s linear infinite;
}
.wtt-marquee:hover .wtt-marquee-track { animation-play-state: paused; }
@keyframes wtt-marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
/* duplicate the brand row twice inside the track; in Arabic (RTL) the same keyframes read correctly */`;

const REVEAL_CSS_JS = `/* Scroll reveal — CSS */
.reveal { opacity: 0; transform: translateY(18px);
  transition: opacity 0.38s cubic-bezier(0.16,1,0.3,1), transform 0.38s cubic-bezier(0.16,1,0.3,1); }
.reveal.is-visible { opacity: 1; transform: none; }`;
const REVEAL_JS = `// Scroll reveal — JS (enqueue once, works on every page)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));`;

const REDUCED_MOTION_CSS = `/* Reduced motion — non-negotiable */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal, .rise-in { opacity: 1 !important; transform: none !important; transition: none !important; }
  .wtt-marquee-track { animation: none; }
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}`;

const ACCORDION_CSS = `.wtt-faq-panel {
  display: grid; grid-template-rows: 0fr; overflow: hidden;
  transition: grid-template-rows 0.3s cubic-bezier(0.16,1,0.3,1);
}
.wtt-faq-item.is-open .wtt-faq-panel { grid-template-rows: 1fr; }
.wtt-faq-item .chevron { transition: transform 0.3s ease; }
.wtt-faq-item.is-open .chevron { transform: rotate(180deg); }`;

const CARD_HOVER_CSS = `.wtt-card {
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.24s cubic-bezier(0.16,1,0.3,1), border-color 0.24s ease;
}
.wtt-card:hover { transform: translateY(-3px); border-color: rgba(218, 165, 32, 0.4); }
.wtt-card img { transition: transform 0.5s ease-out; }
.wtt-card:hover img { transform: scale(1.05); }`;

const A11Y_CSS = `/* Visible focus + honest touch targets */
:focus-visible { outline: 2px solid #DAA520; outline-offset: 2px; }
@media (max-width: 767px) {
  .wtt-cta, .wtt-nav-link, input, select, button { min-height: 44px; }
}`;

const ENQUEUE_PHP = `// child theme functions.php — one small file, organised and auditable
add_action('wp_enqueue_scripts', function () {
  wp_enqueue_style('wtt-custom', get_stylesheet_directory_uri() . '/assets/wtt.css', [], '1.0');
  wp_enqueue_script('wtt-header', get_stylesheet_directory_uri() . '/assets/header.js', [], '1.0', true);
  wp_enqueue_script('wtt-motion', get_stylesheet_directory_uri() . '/assets/motion.js', [], '1.0', true);
});`;

export function CssTab() {
  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
        All the custom code the design needs — nothing more. Put the two JS files and one CSS file in the child
        theme's <code className="text-gold">/assets</code> folder and enqueue them once (snippet at the bottom).
        The site stays fully usable if any of these fail: they are enhancements, not dependencies.
      </p>

      <section data-testid="guide-css-sticky">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · Sticky header transition</h3>
        <div className="mt-4 grid gap-4">
          <CodeBlock label="header.js — scroll class toggle" code={STICKY_HEADER_JS} testid="code-header-js" />
          <CodeBlock label="wtt.css — glass transition" code={STICKY_HEADER_CSS} testid="code-header-css" />
        </div>
      </section>

      <section data-testid="guide-css-marquee">
        <h3 className="font-heading text-lg font-bold tracking-tight">2 · Brand marquee</h3>
        <div className="mt-4">
          <CodeBlock label="wtt.css — marquee (pauses on hover)" code={MARQUEE_CSS} testid="code-marquee" />
        </div>
      </section>

      <section data-testid="guide-css-reveal">
        <h3 className="font-heading text-lg font-bold tracking-tight">3 · Scroll-triggered reveals</h3>
        <div className="mt-4 grid gap-4">
          <CodeBlock label="wtt.css — reveal states" code={REVEAL_CSS_JS} testid="code-reveal-css" />
          <CodeBlock label="motion.js — IntersectionObserver" code={REVEAL_JS} testid="code-reveal-js" />
        </div>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Usage: add <code className="text-gold">.reveal</code> to a container's CSS class in Elementor (Advanced → CSS
          Classes) and set <code className="text-gold">transition-delay</code> inline for staggering. Nothing animates
          until observed — no scroll-jacking, no layout shift.
        </p>
      </section>

      <section data-testid="guide-css-accordion">
        <h3 className="font-heading text-lg font-bold tracking-tight">4 · FAQ accordion transition</h3>
        <div className="mt-4">
          <CodeBlock label="wtt.css — grid-rows accordion" code={ACCORDION_CSS} testid="code-accordion" />
        </div>
      </section>

      <section data-testid="guide-css-hover">
        <h3 className="font-heading text-lg font-bold tracking-tight">5 · Card hover + image zoom</h3>
        <div className="mt-4">
          <CodeBlock label="wtt.css — hover lift" code={CARD_HOVER_CSS} testid="code-hover" />
        </div>
      </section>

      <section data-testid="guide-css-a11y">
        <h3 className="font-heading text-lg font-bold tracking-tight">6 · Accessibility</h3>
        <div className="mt-4">
          <CodeBlock label="wtt.css — focus ring + touch targets" code={A11Y_CSS} testid="code-a11y" />
        </div>
      </section>

      <section data-testid="guide-css-reduced-motion">
        <h3 className="font-heading text-lg font-bold tracking-tight">7 · Reduced motion</h3>
        <div className="mt-4">
          <CodeBlock label="wtt.css — prefers-reduced-motion" code={REDUCED_MOTION_CSS} testid="code-reduced-motion" />
        </div>
      </section>

      <section data-testid="guide-css-enqueue">
        <h3 className="font-heading text-lg font-bold tracking-tight">8 · Enqueue once (child theme)</h3>
        <div className="mt-4">
          <CodeBlock label="functions.php" code={ENQUEUE_PHP} testid="code-enqueue" />
        </div>
      </section>
    </div>
  );
}
