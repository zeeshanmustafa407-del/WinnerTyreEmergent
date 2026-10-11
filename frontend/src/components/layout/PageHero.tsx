// Compact inner-page hero band, white-and-gold: ink type on a warm off-white field, with an
// optional photograph fading in from the trailing edge (mirrored automatically under RTL).
export function PageHero({
  kicker,
  title,
  sub,
  image,
  testid,
}: {
  kicker: string;
  title: string;
  sub?: string;
  image?: string;
  testid?: string;
}) {
  return (
    <section
      data-testid={testid ? `${testid}-hero` : "page-hero"}
      className="noise relative isolate overflow-hidden border-b border-border bg-panel"
    >
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-y-0 end-0 -z-20 hidden h-full w-1/2 object-cover lg:block"
            loading="eager"
          />
          {/* fade the photo into the panel so the headline never fights it */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,var(--panel)_0%,var(--panel)_52%,rgba(250,248,243,0.35)_78%,rgba(250,248,243,0.15)_100%)] rtl:bg-[linear-gradient(to_left,var(--panel)_0%,var(--panel)_52%,rgba(250,248,243,0.35)_78%,rgba(250,248,243,0.15)_100%)] lg:block"
          />
        </>
      ) : null}

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
          <span className="h-px w-8 bg-gold" aria-hidden />
          {kicker}
        </p>
        <h1
          data-testid={testid ? `${testid}-title` : undefined}
          className="mt-4 max-w-2xl font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          {title}
        </h1>
        {sub ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{sub}</p> : null}
      </div>
    </section>
  );
}
