import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, MessageCircle, Phone, RotateCcw, Send } from "lucide-react";
import { toast } from "sonner";
import { apiPost } from "@/lib/api";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { ASPECTS, RIMS, TEL_HREF, WIDTHS, waHref } from "@/lib/business";
import type { Enquiry, EnquiryCreate } from "@/lib/types";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Sidewall explainer — an annotated cross-section, because "205/55 R16" means nothing
// until someone shows you where each number lives. Also embedded on /tyres.
export function SidewallDiagram() {
  const { t } = useLang();
  return (
    <div data-testid="sidewall-diagram" className="rounded-lg border border-border bg-panel p-5" dir="ltr">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{t("enquiry.explainerTitle")}</p>
      <svg viewBox="0 0 340 210" className="mt-3 w-full" role="img" aria-label="Tyre sidewall diagram: 205/55 R16">
        {/* tyre cross-section */}
        <circle cx="120" cy="105" r="88" fill="#121418" stroke="#3F3F46" strokeWidth="2" />
        <circle cx="120" cy="105" r="52" fill="#0B0C0E" stroke="#52525B" strokeWidth="2" />
        {/* tread notches */}
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const x1 = 120 + Math.cos(a) * 88;
          const y1 = 105 + Math.sin(a) * 88;
          const x2 = 120 + Math.cos(a) * 80;
          const y2 = 105 + Math.sin(a) * 80;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3F3F46" strokeWidth="3" />;
        })}
        {/* size code on the sidewall */}
        <text x="120" y="83" textAnchor="middle" fill="#E8CE74" fontSize="15" fontWeight="700" fontFamily="Manrope, sans-serif">
          205/55 R16
        </text>
        {/* annotations */}
        <line x1="120" y1="17" x2="205" y2="30" stroke="#C29E2F" strokeWidth="1" />
        <circle cx="120" cy="17" r="3" fill="#C29E2F" />
        <text x="212" y="34" fill="#0B0B0C" fontSize="12" fontWeight="600">205 — Width</text>
        <line x1="205" y1="90" x2="238" y2="88" stroke="#C29E2F" strokeWidth="1" />
        <circle cx="205" cy="90" r="3" fill="#C29E2F" />
        <text x="245" y="92" fill="#0B0B0C" fontSize="12" fontWeight="600">55 — Aspect</text>
        <line x1="152" y1="140" x2="196" y2="150" stroke="#C29E2F" strokeWidth="1" />
        <circle cx="152" cy="140" r="3" fill="#C29E2F" />
        <text x="203" y="154" fill="#0B0B0C" fontSize="12" fontWeight="600">R16 — Rim</text>
      </svg>
      <ul className="mt-3 space-y-1 text-[12px] leading-relaxed text-muted-foreground" dir="ltr">
        <li>• {t("enquiry.explainerW")}</li>
        <li>• {t("enquiry.explainerA")}</li>
        <li>• {t("enquiry.explainerR")}</li>
      </ul>
    </div>
  );
}

const INITIAL: EnquiryCreate = {
  width: "",
  aspect: "",
  rim: "",
  vehicle_make: "",
  preferred_brand: "",
  customer_name: "",
  phone: "",
  notes: "",
  website: "", // honeypot — humans never see or fill this
};

// Section 6 — the tyre enquiry tool. Real submission to POST /api/enquiries (Mongo),
// honeypot spam trap, honest success/error states, plus a one-tap WhatsApp hand-off
// carrying the same details.
export function TyreEnquiryTool({ prefillService }: { prefillService?: string }) {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const [form, setForm] = useState<EnquiryCreate>({
    ...INITIAL,
    notes: prefillService ? `Service requested: ${prefillService}` : "",
  });
  const [done, setDone] = useState<Enquiry | null>(null);
  const [failed, setFailed] = useState(false);
  const [missing, setMissing] = useState(false);

  const mutation = useMutation({
    mutationFn: (payload: EnquiryCreate) => apiPost<Enquiry>("/enquiries", payload),
    onSuccess: (created) => {
      setDone(created);
      setFailed(false);
      toast.success(t("enquiry.successTitle"));
    },
    onError: () => {
      setFailed(true);
      toast.error(t("enquiry.errorTitle"));
    },
  });

  const set = (k: keyof EnquiryCreate) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const waSummary = () => {
    const b = form.preferred_brand && form.preferred_brand !== "__none" ? form.preferred_brand : "—";
    return `Tyre enquiry: ${form.width}/${form.aspect} R${form.rim} · Vehicle: ${form.vehicle_make || "—"} · Brand: ${b} · Name: ${form.customer_name} · Phone: ${form.phone}${form.notes ? ` · Notes: ${form.notes}` : ""}`;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFailed(false);
    if (!form.width || !form.aspect || !form.rim || !form.customer_name.trim() || form.phone.trim().length < 7) {
      setMissing(true);
      return;
    }
    setMissing(false);
    mutation.mutate(form);
  };

  const sizeFields: { key: "width" | "aspect" | "rim"; label: string; options: string[]; testid: string }[] = [
    { key: "width", label: t("enquiry.width"), options: WIDTHS, testid: "width" },
    { key: "aspect", label: t("enquiry.aspect"), options: ASPECTS, testid: "aspect" },
    { key: "rim", label: t("enquiry.rim"), options: RIMS, testid: "rim" },
  ];

  return (
    <section id="enquiry" data-testid="enquiry-section" className="border-y border-border bg-panel">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead kicker={t("enquiry.kicker")} title={t("enquiry.h2")} sub={t("enquiry.sub")} testid="enquiry" />
          <Reveal className="mt-8">
            <SidewallDiagram />
          </Reveal>
          <p data-testid="enquiry-privacy-note" className="mt-6 flex items-start gap-2 text-[13px] text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            {t("enquiry.privacy")}
          </p>
        </div>

        <Reveal delay={120}>
          <div data-testid="tyre-enquiry-card" className="rounded-lg border border-border bg-card p-6 sm:p-8">
            {done ? (
              <div data-testid="enquiry-success-panel" className="py-6 text-center" aria-live="polite">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold-tint">
                  <CheckCircle2 className="h-7 w-7 text-gold" aria-hidden />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight">{t("enquiry.successTitle")}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {t("enquiry.successBody")}
                </p>
                <p className="mt-5 inline-block rounded-md border border-border bg-panel px-4 py-2 font-heading text-lg font-bold text-gold" dir="ltr">
                  {done.width}/{done.aspect} R{done.rim}
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={waHref(waSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="enquiry-whatsapp-resend-button"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gold px-5 text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t("enquiry.waCta")}
                  </a>
                  <button
                    type="button"
                    data-testid="enquiry-reset-button"
                    onClick={() => {
                      setDone(null);
                      setForm({ ...INITIAL });
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    {t("enquiry.again")}
                  </button>
                </div>
              </div>
            ) : (
              <form data-testid="tyre-enquiry-form" onSubmit={onSubmit} noValidate={false}>
                <div className="grid grid-cols-3 gap-3">
                  {sizeFields.map((f) => (
                    <div key={f.key}>
                      <Label htmlFor={`enquiry-${f.key}`} className="text-xs text-muted-foreground">
                        {f.label} <span className="text-gold">*</span>
                      </Label>
                      <Select required value={form[f.key] || ""} onValueChange={set(f.key)}>
                        <SelectTrigger id={`enquiry-${f.key}`} data-testid={`enquiry-${f.testid}-select`} className="mt-1.5 w-full">
                          <SelectValue placeholder={t("enquiry.select")} />
                        </SelectTrigger>
                        <SelectContent>
                          {f.options.map((o) => (
                            <SelectItem key={o} value={o}>
                              {o}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="enquiry-vehicle" className="text-xs text-muted-foreground">
                      {t("enquiry.vehicle")}
                    </Label>
                    <Input
                      id="enquiry-vehicle"
                      data-testid="enquiry-vehicle-input"
                      value={form.vehicle_make}
                      onChange={(e) => set("vehicle_make")(e.target.value)}
                      placeholder={t("enquiry.vehiclePh")}
                      className="mt-1.5"
                      maxLength={120}
                    />
                  </div>
                  <div>
                    <Label htmlFor="enquiry-brand" className="text-xs text-muted-foreground">
                      {t("enquiry.brand")}
                    </Label>
                    <Select value={form.preferred_brand || "__none"} onValueChange={set("preferred_brand")}>
                      <SelectTrigger id="enquiry-brand" data-testid="enquiry-brand-select" className="mt-1.5 w-full">
                        <SelectValue placeholder={t("enquiry.select")}>
                          {(v: string) => (v === "__none" ? t("enquiry.brandNone") : v)}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__none">{t("enquiry.brandNone")}</SelectItem>
                        {content.brands.map((b) => (
                          <SelectItem key={b.name} value={b.name}>
                            {b.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="enquiry-name" className="text-xs text-muted-foreground">
                      {t("enquiry.name")} <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="enquiry-name"
                      data-testid="enquiry-name-input"
                      required
                      value={form.customer_name}
                      onChange={(e) => set("customer_name")(e.target.value)}
                      placeholder={t("enquiry.namePh")}
                      className="mt-1.5"
                      maxLength={120}
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="enquiry-phone" className="text-xs text-muted-foreground">
                      {t("enquiry.phone")} <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="enquiry-phone"
                      data-testid="enquiry-phone-input"
                      required
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => set("phone")(e.target.value)}
                      placeholder={t("enquiry.phonePh")}
                      className="mt-1.5"
                      maxLength={30}
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <Label htmlFor="enquiry-notes" className="text-xs text-muted-foreground">
                    {t("enquiry.notes")}
                  </Label>
                  <Textarea
                    id="enquiry-notes"
                    data-testid="enquiry-notes-textarea"
                    value={form.notes}
                    onChange={(e) => set("notes")(e.target.value)}
                    placeholder={t("enquiry.notesPh")}
                    className="mt-1.5 min-h-20"
                    maxLength={500}
                  />
                </div>

                {/* honeypot — visually hidden, ignored by humans, filled by bots */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => set("website")(e.target.value)}
                    />
                  </label>
                </div>

                {missing ? (
                  <p data-testid="enquiry-missing-error" role="alert" className="mt-4 rounded-md border border-gold/40 bg-gold-tint p-3.5 text-[13px] text-gold-deep">
                    {t("enquiry.missing")}
                  </p>
                ) : null}

                {failed ? (
                  <div data-testid="enquiry-error-panel" role="alert" className="mt-4 rounded-md border border-destructive/40 bg-red-50 p-3.5 text-[13px] text-red-700">
                    <p className="font-semibold">{t("enquiry.errorTitle")}</p>
                    <p className="mt-1">{t("enquiry.errorBody")}</p>
                    <a href={TEL_HREF} className="mt-2 inline-flex items-center gap-1.5 font-bold text-gold hover:underline">
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      {t("location.call")}
                    </a>
                  </div>
                ) : null}

                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  data-testid="tyre-enquiry-submit-button"
                  className="mt-6 h-12 w-full text-sm font-bold"
                >
                  <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                  {mutation.isPending ? t("enquiry.submitting") : t("enquiry.submit")}
                </Button>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  {pick(lang, content.business.hours_en, content.business.hours_ar)}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
