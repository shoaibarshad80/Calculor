"use client";

import * as React from "react";
import { CircleAlert, Send } from "lucide-react";
import { Field, TextInput } from "@/components/calc-ui";

/**
 * Backend-free contact form: validates input, then opens the visitor's mail
 * client with a prefilled message. No data is stored or transmitted anywhere
 * else — consistent with the site's privacy-first approach.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = React.useState("");
  const [from, setFrom] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [sent, setSent] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!message.trim() || message.trim().length < 10) errs.message = "Please write a message of at least 10 characters.";
    if (from.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from.trim())) errs.from = "That email address doesn't look right.";
    if (subject.trim().length > 120) errs.subject = "Keep the subject under 120 characters.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const lines = [
      subject.trim() || "CalcHub feedback",
      "",
      message.trim(),
      "",
      from.trim() ? `Reply-to: ${from.trim()}` : "",
      name.trim() ? `From: ${name.trim()}` : "",
    ].filter(Boolean);
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject.trim() || "CalcHub feedback")}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name (optional)" htmlFor="ct-name">
          <TextInput id="ct-name" value={name} onChange={setName} placeholder="e.g. Alex" />
        </Field>
        <Field label="Your email (optional)" htmlFor="ct-from" error={errors.from} hint="Include it if you'd like a reply.">
          <TextInput id="ct-from" type="email" value={from} onChange={setFrom} placeholder="you@example.com" />
        </Field>
      </div>
      <Field label="Subject" htmlFor="ct-subject" error={errors.subject}>
        <TextInput id="ct-subject" value={subject} onChange={setSubject} placeholder="e.g. Wrong GPA result on the CGPA page" />
      </Field>
      <Field label="Message" htmlFor="ct-message" error={errors.message} hint="For calculation issues, tell us the calculator and the values you entered.">
        <textarea
          id="ct-message"
          rows={6}
          value={message}
          onChange={(e) => { setMessage(e.target.value); setErrors((er) => ({ ...er, message: "" })); }}
          aria-invalid={!!errors.message || undefined}
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus-visible:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
        />
      </Field>
      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-base font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99] dark:bg-emerald-500 dark:hover:bg-emerald-600 sm:w-auto"
      >
        <Send className="size-4.5" aria-hidden />
        Compose email
      </button>
      {sent && (
        <p role="status" className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
          <CircleAlert className="hidden size-4" aria-hidden />
          Your email draft is open — press send in your mail app to deliver it. Nothing is stored on our side.
        </p>
      )}
    </form>
  );
}
