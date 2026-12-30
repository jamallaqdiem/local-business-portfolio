import { useState } from "react";
import type { FormEvent } from "react";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";

type ContactProps = {
  prefilledStyle?: string;
  requestTick?: number;
};

export function Contact({ prefilledStyle, requestTick = 0 }: ContactProps) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [lastAppliedTick, setLastAppliedTick] = useState(0);

  if (prefilledStyle && requestTick !== lastAppliedTick) {
    setLastAppliedTick(requestTick);
    if (!message.trim()) {
      setMessage(
        `Hi Jamal, I'm interested in the "${prefilledStyle}" website style for my business.`,
      );
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.access_key = accessKey;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        form.reset();
        setMessage("");
      } else {
        console.error("Web3Forms rejected submission:", data);
        setStatus("error");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-slate-900/50 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Let’s Talk About Your Website
          </h2>
          <p className="mt-3 text-slate-300">
            Based in South East Hampshire. Drop me your details below or send a
            quick WhatsApp — happy to give you a free, no-pressure review of
            your current site.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="tel:+447751837327"
              className="flex items-center gap-3 text-slate-200 hover:text-sky-400"
            >
              <div className="rounded-lg bg-slate-800 p-2.5 text-sky-400">
                <Phone className="h-5 w-5" />
              </div>
              <span className="font-medium">+44 7751837327</span>
            </a>

            <a
              href="https://wa.me/447751837327"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-slate-200 hover:text-emerald-400"
            >
              <div className="rounded-lg bg-slate-800 p-2.5 text-emerald-400">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span className="font-medium">Message on WhatsApp</span>
            </a>

            <a
              href="mailto:support.jamal.laqdiem@gmail.com"
              className="flex items-center gap-3 text-slate-200 hover:text-sky-400"
            >
              <div className="rounded-lg bg-slate-800 p-2.5 text-sky-400">
                <Mail className="h-5 w-5" />
              </div>
              <span className="font-medium">
                support.jamal.laqdiem@gmail.com
              </span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-950 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Dylan"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                Business Name
              </label>
              <input
                type="text"
                name="business"
                placeholder="e.g. Southsea Boat Repairs"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="07..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@business.co.uk"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">
              How can I help? *
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your business, current website, or what you're paying now..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="text-center text-sm font-medium text-emerald-400">
              Thanks! Your message has been sent — I’ll get back to you shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm font-medium text-rose-400">
              Something went wrong. Please try WhatsApp or call me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
