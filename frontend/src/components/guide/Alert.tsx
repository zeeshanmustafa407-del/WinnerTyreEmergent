import type { ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

// Callout used across the guide — `warn` for missing-config flags, `info` for notes.
export function Alert({ title, children, tone = "info", testid }: { title: string; children: ReactNode; tone?: "info" | "warn"; testid?: string }) {
  return (
    <div
      data-testid={testid}
      className={cn(
        "rounded-md border p-5",
        tone === "warn" ? "border-amber-900/60 bg-[#221A08]/50" : "border-zinc-800 bg-panel",
      )}
    >
      <p className={cn("flex items-center gap-2 text-sm font-bold", tone === "warn" ? "text-gold" : "text-foreground")}>
        {tone === "warn" ? <AlertTriangle className="h-4 w-4" aria-hidden /> : <Info className="h-4 w-4" aria-hidden />}
        {title}
      </p>
      <div className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
