"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Check } from "lucide-react";

const fieldClass =
  "w-full rounded-[10px] border border-line bg-card px-4 py-3 text-[16px] text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const send = useMutation(api.contacts.send);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      await send(form);
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[22rem] flex-col items-start justify-center rounded-[14px] border border-line bg-card p-8 md:p-10">
        <span className="mb-6 inline-flex size-11 items-center justify-center rounded-full bg-accent text-on-ink">
          <Check size={20} strokeWidth={2} />
        </span>
        <h3 className="text-2xl font-medium tracking-[-0.03em]">Message sent</h3>
        <p className="mt-2 max-w-[40ch] text-ink-2">
          Thanks. It went straight to my inbox, and I will reply by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-[15px] font-medium underline decoration-line underline-offset-[6px] hover:decoration-accent"
        >
          Send another
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="contact-name" className="text-sm font-medium text-ink-2">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            className={fieldClass}
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-email" className="text-sm font-medium text-ink-2">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium text-ink-2">
          What are you building?
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={update("message")}
          aria-describedby="contact-message-help"
          className={`${fieldClass} resize-none`}
        />
        <p id="contact-message-help" className="text-sm text-muted">
          A few lines on the project, the timeline and any links help.
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-[10px] border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent-ink">
          That did not send. Try again, or email me directly.
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-semibold text-on-ink transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
