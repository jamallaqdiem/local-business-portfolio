import { MapPin, ArrowRight, MessageCircle, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300">
            <MapPin className="h-3.5 w-3.5" />
            Based in Southsea • Serving South East Hampshire & the South Coast
            businesses
          </div>
          <div className="flex items-center gap-4 mb-6">
            <img
              src="/jamal-headshot.jpeg"
              alt="Jamal Laqdiem"
              className="w-16 h-16 rounded-full object-cover border-2 border-sky-400/50"
            />
            <div>
              <p className="font-semibold text-white">Jamal Laqdiem</p>
              <p className="text-sm text-slate-400">
                Software Engineer · Southsea
              </p>
            </div>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Fast local websites built to{" "}
            <span className="text-sky-300"> bring more jobs.</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            I design, host, and manage fast, mobile-first websites built to
            convert traffic from{" "}
            <span className="font-semibold text-white">
              Google Ads, Meta Ads, and TikTok Ads
            </span>{" "}
            into phone calls, quote requests, and revenue for South East
            Hampshire trades and local businesses. I handle all the tech so you
            can focus on your work—no bloated agency fees.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              Built for Google, Meta & TikTok Ads
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5">
              Mobile-first & fast-loading
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5">
              Clear quote & WhatsApp funnels
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/447751837327?text=Hi%20Jamal%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20chat%20about%20a%20website."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              WhatsApp Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
