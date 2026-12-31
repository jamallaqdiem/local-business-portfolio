import { useState } from "react";
import { Award, ShieldCheck, Shield, Code2, MapPin, X } from "lucide-react";

type TrustItem = {
  icon: typeof Award;
  title: string;
  sub: string;
  image?: string | null;
  link?: string;
};

const items: TrustItem[] = [
  {
    icon: Award,
    title: "Salvation Army",
    sub: "Letter of Recognition",
    image: "/salvation-army-letter.jpeg",
  },
  {
    icon: Code2,
    title: "CYF & Capgemini",
    sub: "Full-Stack Developer",
    link: "https://www.linkedin.com/in/jamal-laqdiem-software-engineer/",
  },
  {
    icon: ShieldCheck,
    title: "NCFE Level 2",
    sub: "Data Protection & Security",
    image: "/GDPR-Certificate.png",
  },
  {
    icon: Shield,
    title: "Commercial IT Insured",
    sub: "Peace of mind cover",
  },
  {
    icon: MapPin,
    title: "South East Hampshire",
    sub: "Local face-to-face support",
  },
];

export function TrustStrip() {
  const [activeDoc, setActiveDoc] = useState<{
    title: string;
    image: string;
  } | null>(null);

  return (
    <>
      <section className="border-b border-slate-800 bg-slate-900/60 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, sub, image, link }) => {
            const content = (
              <>
                <div className="shrink-0 rounded-lg bg-sky-500/10 p-2.5 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs text-slate-400">
                    {sub} {image && <span className="text-sky-400"> View</span>}
                    {link && <span className="text-sky-400"> LinkedIn</span>}
                  </p>
                </div>
              </>
            );

            if (image) {
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => setActiveDoc({ title, image })}
                  className="flex cursor-pointer items-center gap-3 rounded-lg p-1 transition hover:bg-slate-800/60"
                >
                  {content}
                </button>
              );
            }

            if (link) {
              return (
                <a
                  key={title}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg p-1 transition hover:bg-slate-800/60"
                >
                  {content}
                </a>
              );
            }

            return (
              <div key={title} className="flex items-center gap-3 p-1">
                {content}
              </div>
            );
          })}
        </div>
      </section>

      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-xl border border-slate-700 bg-slate-900 p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">
                {activeDoc.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={activeDoc.image}
              alt={activeDoc.title}
              className="w-full rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}
