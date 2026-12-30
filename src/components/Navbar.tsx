import { Phone, MessageCircle } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="text-lg font-bold tracking-tight text-white">
          Jamal<span className="text-sky-400">Dev</span>
          <span className="ml-2 hidden text-xs font-normal text-slate-400 sm:inline">
            South East Hampshire
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#demos" className="hover:text-white">
            Demos
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="#experience" className="hover:text-white">
            Experience
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+447000000000"
            className="hidden items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800 sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-sky-400" />
            Call
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
          >
            <MessageCircle className="h-4 w-4" />
            Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}
