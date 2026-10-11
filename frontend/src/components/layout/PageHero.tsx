import { cn } from "@/lib/utils";

// Compact inner-page hero band. `image` dims a background photo under the same graphite scrim.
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
    <section data-testid={testid ? `${testid}-hero` : "page-hero"} className="noise relative isolate overflow-hidden border-b border-zinc-800/80 bg-panel">
      {image ? (
        <>
          <img src={image} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" loading="eager" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(11,12,14,0.92),rgba(11,12,14,0.6))] rtl:bg-[linear-gradient(to_left,rgba(11,12,14,0.92),rgba(11,12,14,0.6))]" />
        </>
      ) : null}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden />
          {kicker}
        </p>
        <h1
          data-testid={testid ? `${testid}-title` : undefined}
          className="mt-4 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {title}
        </h1>
        {sub ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">{sub}</p> : null}
      </div>
    </section>
  );
}
