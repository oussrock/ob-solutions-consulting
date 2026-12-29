"use client";
import { useLanguage } from "@/context/LanguageContext";

/** Names of organisations the consultant has worked with, shown as plain text (no logos). */
export default function ClientStrip({ className = "" }: { className?: string }) {
  const { c } = useLanguage();
  return (
    <section className={`py-10 bg-white border-b border-slate-100 ${className}`} aria-label={c.clients.label}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="text-slate-500 text-xs font-semibold uppercase tracking-[0.15em] mb-5">{c.clients.label}</div>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {c.clients.names.map((n) => (
            <li key={n} className="text-slate-700 font-bold text-lg md:text-xl tracking-tight">
              {n}
            </li>
          ))}
        </ul>
        <p className="text-slate-500 text-xs mt-5">{c.clients.note}</p>
      </div>
    </section>
  );
}
