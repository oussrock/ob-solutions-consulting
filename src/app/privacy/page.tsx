"use client";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "ouss.bousselsal@gmail.com";

const copy = {
  en: {
    h1: "Privacy policy",
    updated: "Last updated: December 29, 2026",
    intro:
      "OB Solutions respects your privacy. This page explains what personal information this website collects, why, and what your rights are under Quebec's Law 25 and Canadian privacy law.",
    sections: [
      {
        h: "Who is responsible",
        p: [`OB Solutions, operated by Oussama Bousselsal, Ing., Montréal, Québec, Canada. Questions or requests: ${EMAIL}. Oussama is the person responsible for the protection of personal information.`],
      },
      {
        h: "What we collect",
        p: [
          "Only what you type in the contact form: your name, email address, organisation (optional), area of interest (optional) and your message.",
          "Your language choice (English or French) is saved in your own browser so the site remembers it. It is not sent to us.",
          "Our hosting provider (Vercel) keeps standard technical server logs, such as IP address and pages requested, for security and reliability.",
          "This site does not use advertising trackers or analytics cookies.",
        ],
      },
      {
        h: "Why we collect it",
        p: ["To read and answer your message, prepare for a call, and follow up on your request. We do not sell your information and we do not use it for unrelated marketing."],
      },
      {
        h: "Who handles it",
        p: [
          "Your message is sent by email through Resend, and the site is hosted by Vercel. These providers process data on our behalf and may store it on servers outside Québec or Canada, including in the United States.",
          "If online booking is enabled, the booking page is operated by a third party under its own privacy policy.",
        ],
      },
      {
        h: "How long we keep it",
        p: ["We keep your message only as long as needed to respond and to follow up on your request, then delete it. You can ask us to delete it sooner at any time."],
      },
      {
        h: "Your rights",
        p: [`You may ask to access, correct or delete your personal information, or withdraw your consent, by writing to ${EMAIL}. We will answer within 30 days. You may also contact the Commission d'accès à l'information du Québec.`],
      },
    ],
    draft: "This policy describes the site's current practice. Review it with a legal advisor before relying on it for compliance.",
  },
  fr: {
    h1: "Politique de confidentialité",
    updated: "Dernière mise à jour : 29 décembre 2026",
    intro:
      "OB Solutions respecte votre vie privée. Cette page explique quels renseignements personnels ce site recueille, pourquoi, et quels sont vos droits en vertu de la Loi 25 du Québec et des lois canadiennes sur la protection des renseignements personnels.",
    sections: [
      {
        h: "Responsable",
        p: [`OB Solutions, exploitée par Oussama Bousselsal, ing., Montréal (Québec), Canada. Questions ou demandes : ${EMAIL}. Oussama est la personne responsable de la protection des renseignements personnels.`],
      },
      {
        h: "Ce que nous recueillons",
        p: [
          "Seulement ce que vous saisissez dans le formulaire de contact : votre nom, votre courriel, votre organisation (facultatif), votre champ d'intérêt (facultatif) et votre message.",
          "Votre choix de langue (français ou anglais) est conservé dans votre propre navigateur pour que le site s'en souvienne. Il ne nous est pas transmis.",
          "Notre hébergeur (Vercel) conserve des journaux techniques standards, comme l'adresse IP et les pages demandées, pour la sécurité et la fiabilité.",
          "Ce site n'utilise ni traceurs publicitaires ni témoins d'analyse.",
        ],
      },
      {
        h: "Pourquoi nous les recueillons",
        p: ["Pour lire votre message et y répondre, préparer un appel et donner suite à votre demande. Nous ne vendons pas vos renseignements et ne les utilisons pas à des fins de marketing sans rapport."],
      },
      {
        h: "Qui les traite",
        p: [
          "Votre message est envoyé par courriel au moyen de Resend, et le site est hébergé par Vercel. Ces fournisseurs traitent les données pour notre compte et peuvent les conserver sur des serveurs situés hors du Québec ou du Canada, notamment aux États-Unis.",
          "Si la réservation en ligne est activée, la page de réservation est exploitée par un tiers selon sa propre politique de confidentialité.",
        ],
      },
      {
        h: "Durée de conservation",
        p: ["Nous conservons votre message seulement le temps nécessaire pour répondre et donner suite à votre demande, puis nous le supprimons. Vous pouvez demander sa suppression plus tôt en tout temps."],
      },
      {
        h: "Vos droits",
        p: [`Vous pouvez demander l'accès, la rectification ou la suppression de vos renseignements personnels, ou retirer votre consentement, en écrivant à ${EMAIL}. Nous répondrons dans un délai de 30 jours. Vous pouvez aussi communiquer avec la Commission d'accès à l'information du Québec.`],
      },
    ],
    draft: "Cette politique décrit les pratiques actuelles du site. Faites-la valider par un conseiller juridique avant de vous y fier pour la conformité.",
  },
};

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <>
      <section className="hero-bg relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-[#1E3A8A]/65 to-[#0F172A]/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{t.h1}</h1>
          <p className="text-slate-300">{t.updated}</p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-slate-700 text-lg leading-relaxed mb-10">{t.intro}</p>
          {t.sections.map((s) => (
            <div key={s.h} className="mb-9">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para} className="text-slate-700 leading-relaxed mb-3">
                  {para}
                </p>
              ))}
            </div>
          ))}
          <p className="text-slate-500 text-sm border-t border-slate-200 pt-6">{t.draft}</p>
        </div>
      </section>
    </>
  );
}
