import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

// Copy-paste block for the implementation guide — snippets must survive a copy to WP admin.
export function CodeBlock({ code, label, testid }: { code: string; label?: string; testid?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Copy failed — select the text manually");
    }
  };

  return (
    <div data-testid={testid} className="relative overflow-hidden rounded-md border border-border bg-[#0B0C0E]">
      {label ? (
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
          <button
            type="button"
            onClick={copy}
            data-testid={testid ? `${testid}-copy-button` : undefined}
            className="inline-flex items-center gap-1.5 rounded border border-border px-2 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-gold hover:text-gold"
          >
            {copied ? <Check className="h-3 w-3 text-gold" aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      ) : null}
      <pre className="overflow-x-auto p-4 pe-12 text-[12px] leading-relaxed text-muted-foreground">
        <code>{code}</code>
      </pre>
      {!label ? (
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code"
          className="absolute end-3 top-3 rounded border border-border bg-panel p-1.5 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-gold" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
        </button>
      ) : null}
    </div>
  );
}
