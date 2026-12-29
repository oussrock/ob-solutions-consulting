"use client";
import Link from "next/link";
import {
  ArrowRight, Bot, BarChart3, Cloud, Workflow, GraduationCap, Sparkles, Phone, Plus, ChevronRight,
  Copy, FileSpreadsheet, MessageSquareText, HelpCircle, Award, ShieldCheck, Languages, Cpu, Check, Lock,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import StaggerChildren from "@/components/StaggerChildren";
import AnimatedCounter from "@/components/AnimatedCounter";
import MeteorField from "@/components/MeteorField";
import BookLink from "@/components/BookLink";
import ClientStrip from "@/components/ClientStrip";
import Headshot from "@/components/Headshot";
import { TESTIMONIALS } from "@/lib/site";
import { useLanguage } from "@/context/LanguageContext";

// One icon per service, same order as content.services.items
const SERVICE_ICONS = [
  { icon: Sparkles, tone: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white" },
  { icon: Workflow, tone: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white" },
  { icon: BarChart3, tone: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white" },
  { icon: Bot, tone: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white" },
  { icon: Cloud, tone: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white" },
  { icon: GraduationCap, tone: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white" },
];
const PROBLEM_ICONS = [Copy, FileSpreadsheet, MessageSquareText, HelpCircle];
const WHY_ICONS = [ShieldCheck, Award, Cpu, Languages];

export default function Home() {
  const { c, lang } = useLanguage();

  return (
    <>
      {/* ─── HERO ── */}
      <section className="hero-bg relative min-h-[100svh] flex items-center overflow-hidden">
        <MeteorField showLandscape />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-[#1E3A8A]/65 to-[#0F172A]/85 pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[100px] animate-drift pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="animate-fadeInUp">
                <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-7">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse-slow" />
                  <span className="text-blue-100 text-sm font-medium">{c.hero.badge}</span>
                </div>
              </div>
              <div className="animate-fadeInUp" style={{ animationDelay: "80ms" }}>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6">
                  {c.hero.h1a}
                  <br />
                  <span className="grad-blue">{c.hero.h1b}</span>
                </h1>
              </div>
              <div className="animate-fadeInUp" style={{ animationDelay: "160ms" }}>
                <p className="text-slate-300 text-lg sm:text-xl leading-relaxed mb-9 max-w-lg">{c.hero.sub}</p>
              </div>
              <div className="animate-fadeInUp flex flex-col sm:flex-row gap-4 mb-10" style={{ animationDelay: "240ms" }}>
                <BookLink className="btn-primary px-7 py-3.5 text-base flex items-center justify-center gap-2 cursor-pointer">
                  <Phone size={18} /> {c.hero.cta1}
                </BookLink>
                <Link
                  href="/services"
                  className="btn-outline px-7 py-3.5 text-base flex items-center justify-center gap-2 cursor-pointer"
                  style={{ borderColor: "rgba(255,255,255,0.25)", color: "white", background: "transparent" }}
                >
                  {c.hero.cta2} <ChevronRight size={18} />
                </Link>
              </div>
              <div className="animate-fadeInUp flex flex-wrap gap-2.5" style={{ animationDelay: "320ms" }}>
                {c.hero.chips.map((chip) => (
                  <div
                    key={chip}
                    className="trust-badge"
                    style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)", color: "rgb(226,232,240)" }}
                  >
                    <Check size={13} /> {chip}
                  </div>
                ))}
              </div>
            </div>

            {/* Before → after card: shows the offer at a glance */}
            <div className="hidden lg:block animate-fadeInRight" style={{ animationDelay: "200ms" }}>
              <div className="relative bg-white/8 backdrop-blur-2xl border border-white/12 rounded-2xl p-7 animate-float">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/10 to-transparent pointer-events-none" />
                <div className="relative text-blue-200 text-xs font-semibold uppercase tracking-[0.14em] mb-5">{c.hero.cardTitle}</div>
                <div className="relative space-y-3">
                  {c.hero.cardRows.map((r) => (
                    <div
                      key={r.from}
                      className="group grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-white/8 border border-white/10 rounded-xl px-4 py-3.5 hover:bg-white/14 hover:border-blue-300/30 transition-colors duration-300"
                    >
                      <span className="text-slate-400 text-sm line-through decoration-slate-600">{r.from}</span>
                      <ArrowRight size={16} className="text-blue-300 transition-transform duration-300 group-hover:translate-x-1" />
                      <span className="text-white text-sm font-semibold">{r.to}</span>
                    </div>
                  ))}
                </div>
                <p className="relative text-slate-400 text-xs mt-5 leading-relaxed">{c.hero.cardNote}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      <ClientStrip />

      {/* ─── TECHNOLOGIES (honest label: tools I use, not client logos) ── */}
      <section className="py-9 border-b border-slate-100 bg-white overflow-hidden">
        <div className="text-center text-slate-500 text-xs font-semibold uppercase tracking-[0.15em] mb-5">{c.tools.label}</div>
        <div className="flex overflow-hidden" aria-hidden="true">
          <div className="flex gap-14 animate-marquee whitespace-nowrap select-none">
            {[...c.tools.items, ...c.tools.items, ...c.tools.items, ...c.tools.items].map((l, i) => (
              <span key={i} className="text-slate-500 font-semibold text-sm flex-shrink-0 hover:text-blue-700 transition-colors duration-300 cursor-default">
                {l}
              </span>
            ))}
          </div>
        </div>
        <ul className="sr-only">
          {c.tools.items.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      {/* ─── PROBLEMS ── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-14">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.problems.badge}</div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
                {c.problems.h2a} <span className="grad-blue">{c.problems.h2b}</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">{c.problems.sub}</p>
            </div>
          </ScrollReveal>
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerMs={90}>
            {c.problems.items.map((p, i) => {
              const Icon = PROBLEM_ICONS[i];
              return (
                <div key={p.title} className="card p-6 group cursor-default bg-white">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 icon-box">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1.5">{p.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── SERVICES ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.services.badge}</div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                {c.services.h2a} <span className="grad-blue">{c.services.h2b}</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">{c.services.sub}</p>
            </div>
          </ScrollReveal>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerMs={90}>
            {c.services.items.map((s, i) => {
              const { icon: Icon, tone } = SERVICE_ICONS[i];
              return (
                <Link key={s.key} href={`/services#${s.key}`} className="card-gradient p-7 group cursor-pointer bg-white block">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 icon-box transition-all duration-300 ${tone}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-700 transition-colors duration-200">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{s.short}</p>
                  <div className="flex items-center gap-1.5 text-blue-700 text-sm font-semibold">
                    {c.services.learnMore} <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── STATS ── */}
      <section className="relative py-24 hero-bg overflow-hidden">
        <MeteorField />
        <div className="absolute inset-0 bg-[#0F172A]/70 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" staggerMs={120}>
            {c.stats.map((s) => (
              <div key={s.label} className="group">
                <div className="num-highlight text-4xl md:text-6xl text-white mb-2 transition-transform duration-300 group-hover:scale-105">
                  {s.prefix}
                  <AnimatedCounter from={0} to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-blue-100 font-semibold mb-1">{s.label}</div>
                <div className="text-blue-200/70 text-xs">{s.sub}</div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── PROCESS ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center mb-16">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.process.badge}</div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{c.process.h2}</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{c.process.sub}</p>
            </div>
          </ScrollReveal>
          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerMs={110}>
            {c.process.steps.map((s, i) => (
              <div key={s.title} className="card p-7 group cursor-default relative overflow-hidden bg-white">
                <div className="num-highlight text-5xl text-blue-200 group-hover:text-blue-300 transition-colors duration-300 mb-3">0{i + 1}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── WHY ── */}
      <section className="py-28" style={{ background: "#F0F7FF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.why.badge}</div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 line-accent">
                {c.why.h2a} <span className="grad-blue">{c.why.h2b}</span>
              </h2>
              <p className="text-slate-700 text-lg mb-8 leading-relaxed">{c.why.sub}</p>
              <div className="space-y-4 mb-8">
                {c.why.bullets.map((b) => (
                  <div key={b.text} className="flex items-start gap-3.5 group">
                    <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                    <div>
                      <div className="text-slate-900 font-semibold text-sm">{b.text}</div>
                      <div className="text-slate-600 text-sm mt-0.5">{b.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mb-6">
                <Headshot size={60} />
                <div>
                  <div className="font-bold text-slate-900">{c.person.name}</div>
                  <div className="text-slate-600 text-sm">{c.person.role}</div>
                </div>
              </div>
              <Link href="/about" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm cursor-pointer">
                {c.why.cta} <ArrowRight size={16} />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120}>
              <StaggerChildren className="grid grid-cols-2 gap-4" staggerMs={80}>
                {c.why.cards.map((card, i) => {
                  const Icon = WHY_ICONS[i];
                  return (
                    <div key={card.label} className="card p-4 sm:p-7 min-w-0 text-center group cursor-default bg-white [overflow-wrap:anywhere]">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 icon-box">
                        <Icon size={24} />
                      </div>
                      <div className="font-bold text-slate-900 text-sm mb-1">{card.label}</div>
                      <div className="text-slate-600 text-xs">{card.sub}</div>
                    </div>
                  );
                })}
              </StaggerChildren>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">{c.testimonialsTitle}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((q) => (
                <figure key={q.name} className="card p-7 bg-white">
                  <blockquote className="text-slate-700 leading-relaxed mb-4">“{q.quote[lang]}”</blockquote>
                  <figcaption className="text-sm">
                    <span className="font-bold text-slate-900">{q.name}</span>
                    <span className="text-slate-600"> · {q.role[lang]}, {q.company}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── FAQ ── */}
      <section className="py-28 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="badge-blue rounded-full px-4 py-1.5 text-sm inline-block mb-5">{c.faq.badge}</div>
              <h2 className="text-4xl font-bold text-slate-900">{c.faq.h2}</h2>
            </div>
          </ScrollReveal>
          <StaggerChildren className="space-y-3" staggerMs={70}>
            {c.faq.items.map((f) => (
              <details key={f.q} className="group card bg-white open:shadow-md">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={20} className="flex-shrink-0 text-blue-600 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── CTA ── */}
      <section className="relative py-24 hero-bg overflow-hidden">
        <MeteorField />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-[#1E3A8A]/65 to-[#0F172A]/85 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Lock size={13} className="text-blue-200" />
              <span className="text-blue-100 text-sm font-medium">{c.cta.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{c.cta.h2}</h2>
            <p className="text-slate-300 text-lg mb-9 max-w-xl mx-auto">{c.cta.sub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookLink className="btn-primary px-8 py-4 text-base inline-flex items-center gap-2 justify-center cursor-pointer">
                <Phone size={18} /> {c.cta.btn1}
              </BookLink>
              <Link
                href="/services"
                className="px-8 py-4 text-base font-semibold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-all duration-200 inline-flex items-center gap-2 justify-center cursor-pointer hover:-translate-y-0.5"
              >
                {c.cta.btn2} <ChevronRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
