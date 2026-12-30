import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Starter Trades",
    build: "From £350 build • 25% off first 15",
    monthly: "From £75",
    desc: "For electricians, plumbers, roofers, and local shops needing a fast site ready for Google, Meta & TikTok Ads.",
    features: [
      "1–3 page mobile-first, ad-ready website",
      "Contact form + click-to-call / WhatsApp",
      "Google Map & local South East Hampshire SEO",
      "Fully managed cloud hosting, SSL & small updates",
    ],
    highlighted: false,
  },
  {
    name: "Growth / Switcher",
    build: "£0–£350 switch fee • Most Popular",
    monthly: "From £250",
    desc: "Cut bloated agency bills in half while I handle all hosting, updates, and ad-landing performance.",
    features: [
      "Full modern rebuild or smooth migration",
      "High-converting landing pages for paid ads",
      "Unlimited text & photo updates",
      "Priority support, speed tuning & uptime monitoring",
    ],
    highlighted: true,
  },
  {
    name: "Custom Systems",
    build: "Tailored scope",
    monthly: "Custom",
    monthlySuffix: "quote",
    desc: "For growing businesses needing custom booking tools, quote calculators, portals, or automation.",
    features: [
      "Interactive quote calculators & booking flows",
      "Multi-site admin dashboards",
      "Database & API integrations",
      "Dedicated ongoing engineering support",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-b border-slate-800 bg-slate-900/40 py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Clear, Fair Local Pricing
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400">
              You always keep ownership of your domain name. No lock-in traps,
              no surprise agency invoices, and I handle all the tech.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            Launch Offer: 25% Off for First 15 Local Clients
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-xl border p-6 ${
                tier.highlighted
                  ? "border-sky-500 bg-slate-900 shadow-lg shadow-sky-500/10"
                  : "border-slate-800 bg-slate-900/70"
              }`}
            >
              <h3 className="text-lg font-bold text-white">{tier.name}</h3>
              <p className="mt-1 text-xs font-medium text-sky-400">
                {tier.build}
              </p>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-white">
                  {tier.monthly}
                </span>
                <span className="text-sm text-slate-400">
                  {tier.monthlySuffix ?? "/month"}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{tier.desc}</p>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-300">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition ${
                  tier.highlighted
                    ? "bg-sky-500 text-slate-950 hover:bg-sky-400"
                    : "border border-slate-700 text-white hover:bg-slate-800"
                }`}
              >
                Request {tier.name} Quote
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          *25% founding-client discount applies to the initial build/setup fee
          for the first 15 South East Hampshire businesses.
        </p>
      </div>
    </section>
  );
}
