import { ArrowRight } from "lucide-react";

type DemoItem = {
  title: string;
  location: string;
  badge: string;
  image: string;
  description: string;
};

const demos: DemoItem[] = [
  {
    title: "Marine & Boat Repairs",
    location: "The Solent & South Coast",
    badge: "Concept Demo",
    image: "/demo-marine.png",
    description:
      "Service pages, emergency call-out banner, photo gallery of completed hull/engine work, and instant quote form.",
  },
  {
    title: "Trades, Roofing & Builders",
    location: "South East Hampshire",
    badge: "Concept Demo",
    image: "/demo-roofing.jpg",
    description:
      "Trust-focused layout built for phone callers with before/after job galleries, customer reviews, and Google Maps.",
  },
  {
    title: "Local Shops",
    location: "Hampshire & Nearby Areas",
    badge: "Concept Demo",
    image: "/demo-electrician.jpg",
    description:
      "Clean menu, table booking, opening hours, click-and-collect cards, and mobile-first contact buttons",
  },
];

export function Demos({
  onRequestStyle,
}: {
  onRequestStyle: (styleTitle: string) => void;
}) {
  return (
    <section
      id="demos"
      className="border-b border-slate-800 bg-slate-950 py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold text-white">
          Built for Local Trades
        </h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Examples of the fast, mobile-ready websites I design for South East
          Hampshire marine, building, and trade businesses. Plumbers,
          landscapers, mechanics, and local shops use the same structure.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <article
              key={demo.title}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
            >
              <div className="relative h-48 overflow-hidden bg-slate-800">
                <img
                  src={demo.image}
                  alt={demo.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                  {demo.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-sky-400">
                  {demo.location}
                </p>
                <h3 className="mt-1 text-lg font-bold text-white">
                  {demo.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {demo.description}
                </p>

                <button
                  type="button"
                  onClick={() => onRequestStyle(demo.title)}
                  className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-sky-400 transition hover:text-sky-300"
                >
                  Request this style
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
