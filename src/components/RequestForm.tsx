"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent } from "@/content";
import { contactEmail, requestEndpoint } from "@/lib/site";

type Status = "idle" | "submitting" | "mailto" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "consent", string>>;

const fieldBase =
  "h-11 rounded-full border bg-canvas px-5 text-[17px] tracking-[-0.374px] text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary";

// Chevron for native selects, tinted to match the design system.
const selectStyle =
  "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%228%22%20viewBox=%220%200%2012%208%22%3E%3Cpath%20d=%22M1%201l5%205%205-5%22%20fill=%22none%22%20stroke=%22%2364748b%22%20stroke-width=%222%22/%3E%3C/svg%3E')] bg-[length:12px_8px] bg-[right_18px_center] bg-no-repeat pr-11";

/**
 * Request form.
 *
 * Two modes, decided by NEXT_PUBLIC_REQUEST_ENDPOINT:
 *  - unset (default): opens a pre-filled mail draft. The confirmation says
 *    plainly that nothing has reached Tycho until the athlete sends it. No
 *    submission is stored and the UI never claims otherwise.
 *  - set: POSTs JSON to the endpoint, and only then shows a real confirmation.
 */
export function RequestForm({ content }: { content: PageContent }) {
  const { form } = content;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("naam") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name) next.name = form.errors.name;
    if (!email) next.email = form.errors.email;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = form.errors.emailFormat;
    if (!data.get("consent")) next.consent = form.errors.consent;
    return next;
  }

  function focusFirstError(next: Errors) {
    const order: (keyof Errors)[] = ["name", "email", "consent"];
    const first = order.find((key) => next[key]);
    if (!first) return;
    const fieldName = { name: "naam", email: "email", consent: "consent" }[first];
    formRef.current?.querySelector<HTMLElement>(`[name="${fieldName}"]`)?.focus();
  }

  function buildMailto(data: FormData): string {
    const get = (key: string) => String(data.get(key) ?? "").trim() || "—";
    const lines = [
      "Hoi Tycho,",
      "",
      "Ik wil graag een lactaattest in Utrecht aanvragen.",
      "",
      `Naam: ${get("naam")}`,
      `E-mail: ${get("email")}`,
      `Telefoon: ${get("telefoon")}`,
      `Discipline: ${get("discipline")}`,
      `Trainingsvolume per week: ${get("volume")}`,
      `Hoofddoel: ${get("doel")}`,
      `Huidige FTP: ${get("ftp")}`,
      `Vermogensmeter: ${get("meter")}`,
      `Voorkeursdata: ${get("voorkeur")}`,
      `Bericht: ${get("bericht")}`,
    ];
    return `mailto:${contactEmail}?subject=${encodeURIComponent(
      "Aanvraag lactaattest — Utrecht",
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      focusFirstError(nextErrors);
      return;
    }

    if (!requestEndpoint) {
      window.location.href = buildMailto(data);
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(requestEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus("sent");
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const isSubmitting = status === "submitting";
  const id = (name: string) => `field-${name}`;
  const errId = (name: string) => `field-${name}-error`;

  return (
    <Section id="aanvraag" tone="light" bare labelledBy="form-title">
      <div className="mx-auto max-w-[640px] px-8 max-ph:px-5">
        <div className="text-center">
          <Eyebrow>{form.eyebrow}</Eyebrow>
          <h2 id="form-title" className="t-display mt-3.5 text-ink">
            {form.title}
          </h2>
          <p className="t-body mt-4.5 text-ink-muted-80">{form.lead}</p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-11 flex flex-col gap-4.5">
          <div className="grid grid-cols-2 gap-4.5 max-ph:grid-cols-1">
            <Field label={form.fields.name.label} htmlFor={id("naam")} error={errors.name} errorId={errId("naam")}>
              <input
                id={id("naam")}
                name="naam"
                type="text"
                autoComplete="name"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? errId("naam") : undefined}
                className={`${fieldBase} ${errors.name ? "border-red-600" : "border-hairline"}`}
              />
            </Field>
            <Field label={form.fields.email.label} htmlFor={id("email")} error={errors.email} errorId={errId("email")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? errId("email") : undefined}
                className={`${fieldBase} ${errors.email ? "border-red-600" : "border-hairline"}`}
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4.5 max-ph:grid-cols-1">
            <Field label={form.fields.phone.label} hint={form.fields.phone.optional} htmlFor={id("telefoon")}>
              <input id={id("telefoon")} name="telefoon" type="tel" autoComplete="tel" className={`${fieldBase} border-hairline`} />
            </Field>
            <Field label={form.fields.discipline.label} htmlFor={id("discipline")}>
              <select id={id("discipline")} name="discipline" defaultValue="" className={`${fieldBase} border-hairline ${selectStyle}`}>
                <option value="" disabled>
                  {form.fields.discipline.placeholder}
                </option>
                {form.fields.discipline.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4.5 max-ph:grid-cols-1">
            <Field label={form.fields.volume.label} htmlFor={id("volume")}>
              <input id={id("volume")} name="volume" type="text" placeholder={form.fields.volume.placeholder} className={`${fieldBase} border-hairline`} />
            </Field>
            <Field label={form.fields.goal.label} htmlFor={id("doel")}>
              <input id={id("doel")} name="doel" type="text" placeholder={form.fields.goal.placeholder} className={`${fieldBase} border-hairline`} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4.5 max-ph:grid-cols-1">
            <Field label={form.fields.ftp.label} hint={form.fields.ftp.optional} htmlFor={id("ftp")}>
              <input id={id("ftp")} name="ftp" type="text" placeholder={form.fields.ftp.placeholder} className={`${fieldBase} border-hairline`} />
            </Field>
            <Field label={form.fields.meter.label} htmlFor={id("meter")}>
              <select id={id("meter")} name="meter" defaultValue="" className={`${fieldBase} border-hairline ${selectStyle}`}>
                <option value="" disabled>
                  {form.fields.meter.placeholder}
                </option>
                {form.fields.meter.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label={form.fields.preference.label} htmlFor={id("voorkeur")}>
            <input id={id("voorkeur")} name="voorkeur" type="text" placeholder={form.fields.preference.placeholder} className={`${fieldBase} border-hairline`} />
          </Field>

          <Field label={form.fields.message.label} hint={form.fields.message.optional} htmlFor={id("bericht")}>
            <textarea
              id={id("bericht")}
              name="bericht"
              rows={4}
              placeholder={form.fields.message.placeholder}
              className="resize-y rounded-[18px] border border-hairline bg-canvas px-5 py-3.5 text-[17px] leading-[1.47] tracking-[-0.374px] text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </Field>

          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                value="ja"
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? errId("consent") : undefined}
                className={`mt-0.5 size-[18px] shrink-0 rounded-[5px] border accent-primary ${
                  errors.consent ? "border-red-600" : "border-hairline"
                }`}
              />
              <span className="t-caption text-ink-muted-80">{form.fields.consent.label}</span>
            </label>
            {errors.consent ? (
              <p id={errId("consent")} className="t-caption mt-2 text-red-700">
                {errors.consent}
              </p>
            ) : null}
          </div>

          <div className="mt-2.5 flex flex-col items-center gap-3.5">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? form.submittingLabel : form.submitLabel}
            </Button>

            <div aria-live="polite" className="w-full">
              {status === "mailto" ? <StatusNote tone="neutral">{form.mailtoConfirmation}</StatusNote> : null}
              {status === "sent" ? <StatusNote tone="success">{form.postConfirmation}</StatusNote> : null}
              {status === "error" ? (
                <StatusNote tone="error">
                  {form.errors.network}{" "}
                  <a href={`mailto:${contactEmail}`} className="underline">
                    {contactEmail}
                  </a>
                  .
                </StatusNote>
              ) : null}
            </div>

            <span className="t-fine max-w-[460px] text-center text-ink-muted-48">{form.finePrint}</span>
            <span className="t-fine max-w-[460px] text-center text-ink-muted-48">
              {form.privacyNotice}{" "}
              <a href={`mailto:${contactEmail}`} className="text-primary">
                {contactEmail}
              </a>
              .
            </span>
          </div>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  hint,
  htmlFor,
  error,
  errorId,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  error?: string;
  errorId?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="t-caption-strong text-ink">
        {label}
        {hint ? <span className="ml-1 font-normal text-ink-muted-48">{hint}</span> : null}
      </label>
      {children}
      {error && errorId ? (
        <p id={errorId} className="t-caption text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function StatusNote({ tone, children }: { tone: "neutral" | "success" | "error"; children: ReactNode }) {
  const styles = {
    neutral: "border-hairline bg-canvas-parchment text-ink",
    success: "border-primary/30 bg-primary/8 text-ink",
    error: "border-red-300 bg-red-50 text-red-800",
  }[tone];
  return <p className={`t-caption rounded-[11px] border px-4 py-2.5 text-center ${styles}`}>{children}</p>;
}
