"use client";
import { ArrowRight, Bot, BarChart3, Cloud, Workflow, GraduationCap, Sparkles, CheckCircle, Phone, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import StaggerChildren from "@/components/StaggerChildren";
import MeteorField from "@/components/MeteorField";
import { useLanguage } from "@/context/LanguageContext";
import BookLink from "@/components/BookLink";

const ICONS = [
  { icon: Sparkles, tone: "bg-blue-50 text-blue-600" },
  { icon: Workflow, tone: "bg-sky-50 text-sky-600" },
  { icon: BarChart3, tone: "bg-purple-50 text-purple-600" },
  { icon: Bot, tone: "bg-green-50 text-green-600" },
  { icon: Cloud, tone: "bg-amber-50 text-amber-600" },
  { icon: GraduationCap, tone: "bg-rose-50 text-rose-600" },
];

export default function ServicesPage() {
  const { c } = useLanguage();
  const p = c.servicesPage;

  return (
    <>
      {/* ─── Hero ── */}
      <section className="hero-bg relative pt-32 pb-28 overflow-hidden">
        <MeteorField />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-[#1E3A8A]/65 to-[#0F172A]/85 pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[80px] animate-drift pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles size={13} className="text-blue-200" />
              <span className="text-blue-100 text-sm font-medium">{p.badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
              {p.h1a} <span className="grad-blue">{p.h1b}</span>
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl leading-relaxed">{p.sub}</p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      {/* ─── Service cards ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {c.services.items.map((s, i) => {
            const { icon: Icon, tone } = ICONS[i];
            return (
              <ScrollReveal key={s.key} delay={60}>
                <article id={s.key} className="card-gradient p-8 md:p-10 bg-white scroll-mt-28 grid lg:grid-cols-5 gap-8">
                  <div className="lg:col-span-3">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 icon-box ${tone}`}>
                      <Icon size={26} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">{s.title}</h2>
                    <p className="text-slate-600 leading-relaxed mb-5">{s.desc}</p>
                    <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 text-sm font-semibold rounded-full px-4 py-1.5">
                      <TrendingUp size={14} /> {s.outcome}
                    </div>
                  </div>
                  <div className="lg:col-span-2 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-4">{p.includes}</div>
                    <ul className="space-y-3">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-slate-700">
                          <CheckCircle size={17} className="text-green-600 flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ─── Process ── */}
      <section className="py-24" style={{ background: "#F0F7FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center mb-14">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.process.badge}</div>
              <h2 className="text-4xl font-bold text-slate-900 mb-3">{c.process.h2}</h2>
              <p className="text-slate-600 text-lg">{c.process.sub}</p>
            </div>
          </ScrollReveal>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerMs={100}>
            {c.process.steps.map((s, i) => (
              <div key={s.title} className="card p-7 bg-white group cursor-default">
                <div className="num-highlight text-5xl text-blue-200 group-hover:text-blue-300 transition-colors duration-300 mb-3">0{i + 1}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── CTA ── */}
      <section className="relative py-24 hero-bg overflow-hidden">
        <MeteorField />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-[#1E3A8A]/65 to-[#0F172A]/85 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{p.ctaH2}</h2>
            <p className="text-slate-300 text-lg mb-9">{p.ctaSub}</p>
            <BookLink className="btn-primary px-8 py-4 text-base inline-flex items-center gap-2 justify-center cursor-pointer">
              <Phone size={18} /> {p.ctaBtn} <ArrowRight size={16} />
            </BookLink>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
