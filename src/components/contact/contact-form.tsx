"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2, Paperclip } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { checkCv, contactSchema, type ContactErrorKey, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Labels = Dictionary["contact"];
type Status = "idle" | "sending" | "sent" | "error" | "unavailable";

/** PHP handler deployed with the static site (public/api/contact.php). */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/contact.php";

export function ContactForm({ labels }: { labels: Labels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [cv, setCv] = useState<File | null>(null);
  const [cvError, setCvError] = useState<ContactErrorKey | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), mode: "onBlur" });

  const message = (key?: string) => (key && key in labels.errors ? labels.errors[key as keyof Labels["errors"]] : undefined);

  const onSubmit = async (data: ContactInput) => {
    const fileError = checkCv(cv);
    if (fileError) return setCvError(fileError);
    setStatus("sending");
    const body = new FormData();
    Object.entries(data).forEach(([k, v]) => body.append(k, v ?? ""));
    if (cv) body.append("cv", cv);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body });
      if (res.ok) {
        setStatus("sent");
        reset();
        setCv(null);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json.error === "validation" && json.fields) {
        for (const [field, key] of Object.entries(json.fields as Record<string, string>)) {
          if (field === "cv") setCvError(key as ContactErrorKey);
          else setError(field as keyof ContactInput, { message: key });
        }
        setStatus("idle");
        return;
      }
      setStatus(json.error === "unavailable" ? "unavailable" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 border border-line bg-paper p-8">
        <CheckCircle2 aria-hidden className="size-8 text-violet" />
        <p className="text-lg">{labels.sent}</p>
        <button type="button" onClick={() => setStatus("idle")} className="text-sm font-medium text-violet hover:underline">
          {labels.sendAnother}
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const err = message(errors[name]?.message);
    return (
      <div>
        <label htmlFor={name} className="text-sm font-medium">
          {label} <span className="sr-only">({labels.required})</span>
          <span aria-hidden className="text-crimson">*</span>
        </label>
        <input
          id={name}
          {...register(name)}
          {...props}
          aria-invalid={!!err}
          aria-describedby={err ? `${name}-error` : undefined}
          className={cn(
            "mt-2 block w-full border bg-paper px-3.5 py-3 text-base outline-none transition-colors focus:border-violet",
            err ? "border-crimson" : "border-line",
          )}
        />
        {err && (
          <p id={`${name}-error`} className="mt-1.5 text-sm text-crimson">
            {err}
          </p>
        )}
      </div>
    );
  };

  const messageError = message(errors.message?.message);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      {field("firstName", labels.firstName, { autoComplete: "given-name" })}
      {field("lastName", labels.lastName, { autoComplete: "family-name" })}
      {field("email", labels.email, { type: "email", autoComplete: "email", inputMode: "email" })}
      {field("phone", labels.phone, { type: "tel", autoComplete: "tel", inputMode: "tel" })}
      <div className="sm:col-span-2">{field("subject", labels.subject)}</div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium">
          {labels.message} <span className="sr-only">({labels.required})</span>
          <span aria-hidden className="text-crimson">*</span>
        </label>
        <textarea
          id="message"
          rows={6}
          {...register("message")}
          aria-invalid={!!messageError}
          aria-describedby={messageError ? "message-error" : undefined}
          className={cn(
            "mt-2 block w-full resize-y border bg-paper px-3.5 py-3 text-base outline-none transition-colors focus:border-violet",
            messageError ? "border-crimson" : "border-line",
          )}
        />
        {messageError && (
          <p id="message-error" className="mt-1.5 text-sm text-crimson">
            {messageError}
          </p>
        )}
      </div>

      {/* Honeypot, hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cv" className="text-sm font-medium">
          {labels.cv}
        </label>
        <label
          htmlFor="cv"
          className={cn(
            "mt-2 flex cursor-pointer items-center gap-3 border border-dashed bg-paper px-3.5 py-3 text-sm transition-colors hover:border-violet",
            cvError ? "border-crimson" : "border-line",
          )}
        >
          <Paperclip aria-hidden className="size-4 text-graphite" />
          <span className={cv ? "text-ink" : "text-graphite"}>{cv ? cv.name : labels.cvHint}</span>
        </label>
        <input
          id="cv"
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          aria-describedby={cvError ? "cv-error" : undefined}
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            setCv(file);
            setCvError(checkCv(file));
          }}
        />
        {cvError && (
          <p id="cv-error" className="mt-1.5 text-sm text-crimson">
            {labels.errors[cvError]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2">
        {(status === "error" || status === "unavailable") && (
          <p role="alert" className="border-l-2 border-crimson bg-paper px-4 py-3 text-sm">
            {status === "unavailable" ? labels.errors.unavailable : labels.errors.server}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-fit items-center gap-2 bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-violet disabled:opacity-60"
        >
          {status === "sending" && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {status === "sending" ? labels.sending : labels.send}
        </button>
      </div>
    </form>
  );
}
