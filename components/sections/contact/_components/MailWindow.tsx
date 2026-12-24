"use client";

import { useRef, useState, type FocusEvent, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, CircleAlert, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { serif } from "@/app/fonts";
import { Widget } from "@/components/common/widget";
import { profile } from "@/constant/profile";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { isValidEmail } from "@/lib/validators";

const FIELDS = [
  { name: "senderEmail", step: "email", label: "From", placeholder: "Your email", type: "email", autoComplete: "email", missing: "Add your email so I can reply" },
  { name: "senderName", step: "name", label: "Name", placeholder: "Your name", type: "text", autoComplete: "name", missing: "Add your name" },
  { name: "reasonToContact", step: "reason", label: "Subject", placeholder: "What is it about?", type: "text", autoComplete: "off", missing: "Add a subject" },
] as const;

const MESSAGE = { name: "senderMsg", step: "message", missing: "Write a message first" } as const;
const ALL_FIELDS = [...FIELDS, MESSAGE];

type FieldName = (typeof ALL_FIELDS)[number]["name"];
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Record<FieldName, string> = { senderEmail: "", senderName: "", reasonToContact: "", senderMsg: "" };

const place = `${profile.curr_location.city}, India`;
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const line = "border-[rgb(var(--wall-ink)/0.25)]";
const input = "w-full bg-transparent text-base text-current outline-none [text-shadow:inherit] placeholder:text-current placeholder:opacity-75 disabled:opacity-60";
const button =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white/20 px-6 font-semibold inset-ring inset-ring-[rgb(var(--wall-ink)/0.35)] outline-none hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-current disabled:cursor-default disabled:opacity-60";

const findError = (name: FieldName, value: string) => {
  if (!value.trim()) return ALL_FIELDS.find((field) => field.name === name)?.missing;
  if (name === "senderEmail" && !isValidEmail(value)) return "Check the email address";
};

const FieldError = ({ id, children }: { id: string; children?: string }) =>
  children && (
    <p id={id} className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
      <CircleAlert className="size-4 shrink-0" aria-hidden />
      {children}
    </p>
  );

/** A new email in a Mac Mail window, addressed to me. */
export const MailWindow = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"writing" | "sending" | "sent">("writing");
  const form = useRef<HTMLFormElement>(null);
  const completed = useRef(new Set<string>());
  const sending = status === "sending";

  const fieldProps = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    disabled: sending,
    "aria-required": true,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: ({ target }: { target: HTMLInputElement | HTMLTextAreaElement }) => {
      setValues((current) => ({ ...current, [name]: target.value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  const trackCompleted = ({ target }: FocusEvent<HTMLFormElement>) => {
    const { name, value } = target as unknown as HTMLInputElement;
    const step = ALL_FIELDS.find((field) => field.name === name)?.step;
    if (!step || completed.current.has(step) || findError(name as FieldName, value)) return;
    completed.current.add(step);
    track("contact_step_completed", { step });
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;

    const found: Errors = {};
    for (const { name } of ALL_FIELDS) found[name] = findError(name, values[name]);
    setErrors(found);
    const firstWrong = ALL_FIELDS.find(({ name }) => found[name]);
    if (firstWrong) {
      form.current?.querySelector<HTMLElement>(`[name="${firstWrong.name}"]`)?.focus();
      return;
    }

    toast.dismiss();
    track("contact_submit_started");
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, senderEmail: values.senderEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Please try again later.");

      track("contact_submit_succeeded");
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      track("contact_submit_failed");
      // What they wrote stays in the form, so they can try again.
      setStatus("writing");
      toast.error("Your message was not sent", {
        description: error instanceof Error ? error.message : "Please try again later.",
      });
    }
  };

  const writeAnother = () => {
    completed.current.clear();
    setStatus("writing");
  };

  return (
    <Widget className="mx-auto mt-8 w-full max-w-3xl p-0 sm:p-0">
      <div data-analytics-private className="flex min-h-[27rem] grow flex-col px-5 pt-2 pb-5 sm:px-8 sm:pb-6">
        {status === "sent" ? (
          <div role="status" className="flex grow flex-col items-center justify-center gap-3 text-center">
            <p className={cn(serif.className, "text-4xl leading-none tracking-tight [text-shadow:var(--wall-shadow)] sm:text-5xl")}>
              Message sent
            </p>
            <p>It is in my inbox. I will get back to you as soon as I can.</p>
            <button type="button" onClick={writeAnother} className={cn(button, "mt-3")}>
              Write another
            </button>
          </div>
        ) : (
          <form ref={form} noValidate onSubmit={send} onBlur={trackCompleted} className="flex grow flex-col">
            <div className={cn("flex border-b py-3", line)}>
              <span className="w-20 shrink-0 font-semibold">To</span>
              {profile.name.full}
            </div>
            {FIELDS.map(({ name, label, placeholder, type, autoComplete }) => (
              <div key={name} className={cn("flex border-b py-3 focus-within:border-current", line)}>
                <label htmlFor={`contact-${name}`} className="w-20 shrink-0 font-semibold">
                  {label}
                </label>
                <div className="grow">
                  <input {...fieldProps(name)} type={type} autoComplete={autoComplete} placeholder={placeholder} className={input} />
                  <FieldError id={`contact-${name}-error`}>{errors[name]}</FieldError>
                </div>
              </div>
            ))}
            <div className="flex grow flex-col py-3">
              <textarea
                {...fieldProps(MESSAGE.name)}
                aria-label="Message"
                placeholder="Write your message"
                rows={5}
                data-lenis-prevent
                onKeyDown={(event: KeyboardEvent) => {
                  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) form.current?.requestSubmit();
                }}
                className={cn(input, "grow resize-none leading-relaxed")}
              />
              <FieldError id={`contact-${MESSAGE.name}-error`}>{errors[MESSAGE.name]}</FieldError>
            </div>
            <div className="flex items-center justify-between gap-4">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md text-sm font-semibold underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current"
              >
                {place}
              </a>
              <button type="submit" disabled={sending} className={button}>
                {sending ? "Sending" : "Send"}
                {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ArrowUp className="size-4" aria-hidden />}
              </button>
            </div>
          </form>
        )}
      </div>
    </Widget>
  );
};
