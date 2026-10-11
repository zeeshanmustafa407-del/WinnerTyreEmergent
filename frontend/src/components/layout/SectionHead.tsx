import { cn } from "@/lib/utils";

// Shared section header: gold kicker with rule, then heading, then optional lede.
// Left-aligned by design — no centered-template look. `light` inverts for the light band.
export function SectionHead({
  kicker,
  title,
  sub,
  light = false,
  testid,
}: {
  kicker: string;
  title: string;
  sub?: string;
  light?: boolean;
  testid?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p
        data-testid={testid ? `${testid}-kicker` : undefined}
        className={cn(
          "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold",
          light && "text-gold-deep",
        )}
      >
        <span className={cn("h-px w-8 bg-gold", light && "bg-gold-deep")} aria-hidden />
        {kicker}
      </p>
      <h2
        data-testid={testid ? `${testid}-heading` : undefined}
        className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {sub ? (
        <p className={cn("mt-4 text-base leading-relaxed text-muted-foreground", light && "text-muted-foreground")}>{sub}</p>
      ) : null}
    </div>
  );
}
