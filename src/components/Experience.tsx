import { useState } from "react";
import { Award, ExternalLink, Eye, X } from "lucide-react";

type ProjectItem = {
  title: string;
  org: string;
  summary: string;
  badge: string;
  href?: string;
  linkLabel?: string;
  previewImage?: string;
  previewCaption?: string;
};

const projects: ProjectItem[] = [
  {
    title: "Visitor Management System (v1.0 & v2.0)",
    org: "The Salvation Army • Portsmouth",
    summary:
      "Replaced paper visitor logs with a desktop app adopted across 5 sites, plus a multi-site cloud prototype built with React, Node.js, and Azure SQL.",
    badge: "Letter of Recognition",
    previewImage: "/visitor-app.png",
    previewCaption:
      "UI preview using sample data (live internal system kept private).",
    href: undefined,
  },

  {
    title: "Basic Online Skills Manager",
    org: "Code Your Future & Capgemini",
    summary:
      "Paid freelance full-stack engineering work improving admin workflows, security, and platform reliability.",
    badge: "Paid Client Work",
    href: "https://www.linkedin.com/in/jamal-laqdiem-software-engineer/",
    linkLabel: "View on LinkedIn",
  },
  {
    title: "Trading Journal Desktop & EV Charger Monitor",
    org: "Independent Software Products",
    summary:
      "Built full-stack desktop and cloud middleware tools using TypeScript, React, Electron, Python, and PostgreSQL.",
    badge: "Full-Stack Engineering",
    href: "https://trading-journal.trainees.hosting.cyf.academy/",
    linkLabel: "View Landing Page",
  },
];

export function Experience() {
  const [preview, setPreview] = useState<{
    title: string;
    image: string;
    caption?: string;
  } | null>(null);

  return (
    <>
      <section
        id="experience"
        className="border-b border-slate-800 bg-slate-950 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold text-white">
                Proven Engineering Track Record
              </h2>
              <p className="mt-2 max-w-2xl text-slate-400">
                I’m not just dragging templates around — I build real, secure
                software trusted by UK organisations.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: "Salvation Army — Letter of Recognition",
                  image: "/salvation-army-letter.png",
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
            >
              <Award className="h-4 w-4" />
              Salvation Army Letter of Recognition
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.title}
                className="flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-sky-500/40"
              >
                <span className="inline-block w-fit rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
                  {p.badge}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {p.org}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {p.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300"
                    >
                      {p.linkLabel ?? "View Project"}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : p.previewImage ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          title: p.title,
                          image: p.previewImage!,
                          caption: p.previewCaption,
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Proof
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-xl border border-slate-700 bg-slate-900 p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">{preview.title}</h3>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={preview.image}
              alt={preview.title}
              className="w-full rounded-lg"
            />
            {preview.caption && (
              <p className="mt-2 text-xs text-slate-400">{preview.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
