"use client";

import { useRef, useState } from "react";

export default function ContactForm({
  type = "general",
}: {
  type?: "general" | "wholesale";
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const renderedAt = useRef(Date.now());

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: data.name,
          email: data.email,
          businessName: data.businessName,
          message: data.message,
          website: data.website,
          elapsedMs: Date.now() - renderedAt.current,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/40 bg-parchment/60 p-8 text-center">
        <p className="font-serif text-xl text-ink">Thank you.</p>
        <p className="mt-2 text-sm text-ink/70">
          We&apos;ve received your message and will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: invisible to humans; bots that fill it are discarded server-side */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${type}-website`}>Website</label>
        <input
          id={`${type}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {type === "wholesale" && (
        <div>
          <label className="text-xs uppercase tracking-widest2 text-ink/60">
            Business Name
          </label>
          <input
            name="businessName"
            type="text"
            className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-sm focus:border-gold-dark focus:outline-none"
          />
        </div>
      )}

      <div>
        <label className="text-xs uppercase tracking-widest2 text-ink/60">
          Name
        </label>
        <input
          name="name"
          type="text"
          required
          className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-sm focus:border-gold-dark focus:outline-none"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest2 text-ink/60">
          Email
        </label>
        <input
          name="email"
          type="email"
          required
          className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-sm focus:border-gold-dark focus:outline-none"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest2 text-ink/60">
          {type === "wholesale" ? "Tell us about your business" : "Message"}
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 text-sm focus:border-gold-dark focus:outline-none"
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary">
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong. Please try again, or email us directly.
        </p>
      )}
    </form>
  );
}
