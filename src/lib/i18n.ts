export type Lang = "en" | "fr";

export const translations: Record<Lang, Record<string, string>> = {
  en: {
    /* ── Navbar ──────────────────────────────────────────────────── */
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",

    /* ── Homepage – Hero ─────────────────────────────────────────── */

    /* ── Homepage – Stats ────────────────────────────────────────── */

    /* ── Homepage – Logos ────────────────────────────────────────── */

    /* ── Homepage – Services section ─────────────────────────────── */

    /* ── Shared service titles ───────────────────────────────────── */

    /* ── Homepage service descriptions ──────────────────────────── */

    /* ── Homepage – Why Me ───────────────────────────────────────── */

    /* ── Homepage – Certifications ───────────────────────────────── */

    /* ── Homepage – Testimonials ─────────────────────────────────── */

    /* ── Homepage – CTA ──────────────────────────────────────────── */

    /* ── About – Hero ────────────────────────────────────────────── */
    "about.hero.badge": "About Oussama Bousselsal, Ing.",
    "about.hero.h1a": "10 Years of Enterprise Tech.",
    "about.hero.h1b": "Now Working for Your Business.",
    "about.hero.sub": "Strategic technology and operations leader. Electrical engineer (OIQ), SAFe 6 and ITIL V4 certified, bilingual EN/FR. More than ten years delivering technology in large, complex organisations, now helping small and mid-size businesses work smarter with AI.",
    "about.kpi.0.label": "AI Portfolio",
    "about.kpi.1.label": "Years Exp.",
    "about.kpi.2.label": "IT Delivered",
    "about.kpi.3.label": "Certifications",

    /* ── About – Bio ─────────────────────────────────────────────── */
    "about.bio.badge.role": "AI & Data Product Manager @ Air Canada",
    "about.bio.bio": "Strategic Technology & Operations Leader with over 10 years of experience building and scaling high-performance solutions in complex, mission-critical environments. Expert in global process ideation and system architecture, with a proven track record of leading business requirements between Operations and cross-functional teams — Engineering, Data Science, and Analytics — to drive business enablement. Fluent in English & French.",

    /* ── About – Competencies ────────────────────────────────────── */
    "about.comp.badge": "Core Competencies",
    "about.comp.h2": "What I Bring to the Table",
    "about.comp.0.title": "AI & ML Integration",
    "about.comp.0.desc": "GenAI, RAG, NLU, LLMs, model training and evaluation at enterprise scale.",
    "about.comp.1.title": "Cloud Architecture",
    "about.comp.1.desc": "Azure, AWS cloud-native, microservices, Kubernetes, distributed systems.",
    "about.comp.2.title": "Program Management",
    "about.comp.2.desc": "$25M+ portfolio leadership with SAFe 6, Agile and Waterfall methodologies.",
    "about.comp.3.title": "Data Strategy & Analytics",
    "about.comp.3.desc": "ETL, data governance, Databricks, Power BI, Tableau and advanced analytics platforms.",
    "about.comp.4.title": "Trust, Safety & Governance",
    "about.comp.4.desc": "Cybersecurity, ITIL V4, IoT data analytics, vehicle telematics, mission-critical ops.",
    "about.comp.5.title": "Cross-Functional Leadership",
    "about.comp.5.desc": "Aligning Engineering, Data Science, Ops and executive stakeholders on a shared roadmap.",

    /* ── About – Experience ──────────────────────────────────────── */
    "about.exp.badge": "Career Journey",
    "about.exp.h2": "Professional Experience",
    "about.exp.0.title": "AI & Data Product Manager",
    "about.exp.0.h0": "Direct a multi-program AI roadmap valued at $25M+: Cargo AI, AI Fuel Optimisation, AI Revenue Management.",
    "about.exp.0.h1": "Lead predictive model deployments aligning data architecture with global revenue and dynamic pricing strategy.",
    "about.exp.0.h2": "Collaborate with Engineering & Data Science on Azure-based systems automating revenue forecasting.",
    "about.exp.0.h3": "Transformed legacy processes into Agile/Scrum cycles, driving AI tool adoption across business units.",
    "about.exp.1.title": "IT Project Manager",
    "about.exp.1.h0": "Led Air Canada's business website delivery and MuleSoft EIP integration for global Direct Connect partners.",
    "about.exp.1.h1": "Managed IT programs with budgets exceeding $6M, leveraging Azure for governance and cost management.",
    "about.exp.1.h2": "Orchestrated API connectivity with major aggregators, ensuring high-performance latency and bookability.",
    "about.exp.1.h3": "Secured executive sponsorship and managed complex multi-stakeholder program lifecycles.",
    "about.exp.2.title": "Aircraft Software & Data Distribution Manager",
    "about.exp.2.h0": "Spearheaded cybersecurity and software safety initiatives for Air Canada's entire fleet.",
    "about.exp.2.h1": "Pioneered wireless software transfer upgrade using Teledyne solution, reducing fleet downtime.",
    "about.exp.2.h2": "Served as SME for aircraft software — critical off-hours support and complex issue resolution.",
    "about.exp.3.title": "Avionics Systems Engineer",
    "about.exp.3.h0": "Designed ACMS and Satcom ORT software; managed ACARS links for seamless data exchange.",
    "about.exp.3.h1": "Led root cause analysis of in-service failures and secured financial approvals for Mandatory Airworthiness Requirements.",

    /* ── About – Certifications ──────────────────────────────────── */
    "about.certs.badge": "Credentials",
    "about.certs.h2": "Certifications & Education",
    "about.certs.0": "SAFe 6 Certified PO/PM",
    "about.certs.1": "ITIL Foundation V4",
    "about.certs.2": "Data Analyst — DataCamp",
    "about.certs.3": "Data Engineer — DataCamp",
    "about.certs.4": "Aircraft Certification Specialty (TC)",
    "about.certs.5": "Ordre des ingénieurs du Québec (OIQ)",
    "about.certs.6": "Electrical Engineering Master's — Sherbrooke",
    "about.certs.7": "PMP — In Progress",

    /* ── About – CTA ─────────────────────────────────────────────── */
    "about.cta.h2": "Let's Work Together",
    "about.cta.sub": "Tell me what slows your team down. I'll tell you what can be improved, and how.",
    "about.cta.btn": "Book a Free 30-min Call",
    /* ── Services – Hero ─────────────────────────────────────────── */

    /* ── Services – Cards ────────────────────────────────────────── */

    /* ── Services – Process ──────────────────────────────────────── */

    /* ── Services – CTA ──────────────────────────────────────────── */

    /* ── Contact – Hero ──────────────────────────────────────────── */
    "contact.hero.badge": "Get in Touch",
    "contact.hero.h1a": "Let's find your",
    "contact.hero.h1b": "first quick win",
    "contact.hero.sub": "Tell me what slows your team down. I reply personally within one business day, with no jargon and no pressure.",
    /* ── Contact – Info cards ─────────────────────────────────────── */
    "contact.info.0.label": "Email",
    "contact.info.0.sub": "Usually replies same day",
    "contact.info.1.label": "Phone",
    "contact.info.1.sub": "Mon–Fri, 9 AM – 6 PM EST",
    "contact.info.2.label": "Location",
    "contact.info.2.sub": "Available remote & on-site",
    "contact.info.3.label": "Language",
    "contact.info.3.sub": "Native-level both languages",
    "contact.linkedin.label": "LinkedIn",
    "contact.linkedin.sub": "Connect professionally",

    /* ── Contact – Left column ────────────────────────────────────── */
    "contact.left.h2": "Reach Out Directly",
    "contact.left.sub": "You'll always speak with me — Oussama — not a sales rep or account manager.",
    "contact.strategy.title": "Free 30-min Call",
    "contact.strategy.body": "No pitch. No obligation. I'll listen to your challenge and give you clear, actionable direction — whether you hire me or not.",
    "contact.strategy.reply": "Usually replies same business day",

    /* ── Contact – Form ──────────────────────────────────────────── */
    "contact.form.title": "Tell Me About Your Business",
    "contact.form.sub": "The more you share, the better I can prepare for our call.",
    "contact.form.nameLabel": "Full Name *",
    "contact.form.namePH": "Jane Smith",
    "contact.form.emailLabel": "Work Email *",
    "contact.form.emailPH": "jane@company.com",
    "contact.form.orgLabel": "Organisation",
    "contact.form.orgPH": "Acme Corp",
    "contact.form.serviceLabel": "Area of Interest",
    "contact.form.servicePH": "Select a service…",
    "contact.form.msgLabel": "What would you like to improve? *",
    "contact.form.msgPH": "What takes too much time today? What would success look like?",
    "contact.form.submit": "Send Message",
    "contact.form.sending": "Sending…",
    "contact.form.privacy": "Your information is kept private and never shared.",
    "contact.form.error": "Something went wrong. Please email me directly at ouss.bousselsal@gmail.com",

    /* ── Contact – Services dropdown options ─────────────────────── */

    /* ── Contact – Success ───────────────────────────────────────── */
    "contact.success.h3": "Message Received!",
    "contact.success.sub": "Thank you — Oussama will reply personally within one business day.",

    /* ── Footer ──────────────────────────────────────────────────── */
    "footer.tagline": "AI & Technology Consulting by",
    "footer.credentials": "SAFe 6 PO/PM · ITIL V4 · Ordre des ingénieurs du Québec · 10+ years enterprise delivery",
    "footer.group.services": "Services",
    "footer.group.company": "Company",
    "footer.company.about": "About Oussama",
    "footer.company.services": "Services",
    "footer.company.book": "Book a Call",
    "footer.privacy": "Privacy Policy",
    "footer.copyright": "OB Solutions — Oussama Bousselsal. All rights reserved.",
  },

  fr: {
    /* ── Navbar ──────────────────────────────────────────────────── */
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.services": "Services",
    "nav.contact": "Contact",

    /* ── Homepage – Hero ─────────────────────────────────────────── */

    /* ── Homepage – Stats ────────────────────────────────────────── */

    /* ── Homepage – Logos ────────────────────────────────────────── */

    /* ── Homepage – Services section ─────────────────────────────── */

    /* ── Shared service titles ───────────────────────────────────── */

    /* ── Homepage service descriptions ──────────────────────────── */

    /* ── Homepage – Why Me ───────────────────────────────────────── */

    /* ── Homepage – Certifications ───────────────────────────────── */

    /* ── Homepage – Testimonials ─────────────────────────────────── */

    /* ── Homepage – CTA ──────────────────────────────────────────── */

    /* ── About – Hero ────────────────────────────────────────────── */
    "about.hero.badge": "À propos d'Oussama Bousselsal, Ing.",
    "about.hero.h1a": "10 ans de technologie d'entreprise.",
    "about.hero.h1b": "Maintenant au service de votre entreprise.",
    "about.hero.sub": "Leader en stratégie technologique et opérations. Ingénieur électrique (OIQ), certifié SAFe 6 et ITIL V4, bilingue FR/EN. Plus de dix ans à livrer des projets technologiques dans de grandes organisations complexes, maintenant au service des PME qui veulent travailler plus intelligemment grâce à l'IA.",
    "about.kpi.0.label": "Portefeuille IA",
    "about.kpi.1.label": "Ans d'exp.",
    "about.kpi.2.label": "TI livré",
    "about.kpi.3.label": "Certifications",

    /* ── About – Bio ─────────────────────────────────────────────── */
    "about.bio.badge.role": "Gestionnaire produit IA & Données @ Air Canada",
    "about.bio.bio": "Leader en stratégie technologique et opérations avec plus de 10 ans d'expérience dans la conception et la mise à l'échelle de solutions haute performance dans des environnements complexes et mission-critiques. Expert en idéation de processus à l'échelle mondiale et en architecture de systèmes, avec un bilan éprouvé dans la coordination des exigences métier entre les équipes Opérations et transversales — Ingénierie, Data Science et Analytique. Parfaitement bilingue anglais & français.",

    /* ── About – Competencies ────────────────────────────────────── */
    "about.comp.badge": "Compétences clés",
    "about.comp.h2": "Ce que j'apporte",
    "about.comp.0.title": "Intégration IA & ML",
    "about.comp.0.desc": "GenAI, RAG, NLU, LLMs, entraînement et évaluation de modèles à l'échelle entreprise.",
    "about.comp.1.title": "Architecture Cloud",
    "about.comp.1.desc": "Azure, AWS cloud-native, microservices, Kubernetes, systèmes distribués.",
    "about.comp.2.title": "Gestion de programmes",
    "about.comp.2.desc": "Direction de portefeuilles de plus de 25 M$ avec les méthodologies SAFe 6, Agile et Waterfall.",
    "about.comp.3.title": "Stratégie données & analytique",
    "about.comp.3.desc": "ETL, gouvernance des données, Databricks, Power BI, Tableau et plateformes d'analytique avancée.",
    "about.comp.4.title": "Confiance, sécurité & gouvernance",
    "about.comp.4.desc": "Cybersécurité, ITIL V4, analytique IoT, télématique véhicule, opérations mission-critiques.",
    "about.comp.5.title": "Leadership transversal",
    "about.comp.5.desc": "Alignement de l'Ingénierie, Data Science, Opérations et parties prenantes exécutives sur une feuille de route commune.",

    /* ── About – Experience ──────────────────────────────────────── */
    "about.exp.badge": "Parcours professionnel",
    "about.exp.h2": "Expérience professionnelle",
    "about.exp.0.title": "Gestionnaire produit IA & Données",
    "about.exp.0.h0": "Dirige une feuille de route IA multi-programme évaluée à plus de 25 M$ : Cargo AI, Optimisation du carburant IA, Gestion des revenus IA.",
    "about.exp.0.h1": "Pilote le déploiement de modèles prédictifs en alignant l'architecture des données avec la stratégie mondiale de revenus et de tarification dynamique.",
    "about.exp.0.h2": "Collabore avec les équipes Ingénierie & Data Science sur des systèmes Azure automatisant les prévisions de revenus.",
    "about.exp.0.h3": "Transformé les processus hérités en cycles Agile/Scrum, favorisant l'adoption des outils IA dans les unités d'affaires.",
    "about.exp.1.title": "Chef de projets TI",
    "about.exp.1.h0": "Dirigé la livraison du site web commercial d'Air Canada et l'intégration MuleSoft EIP pour les partenaires mondiaux Direct Connect.",
    "about.exp.1.h1": "Géré des programmes TI avec des budgets dépassant 6 M$, exploitant Azure pour la gouvernance et la gestion des coûts.",
    "about.exp.1.h2": "Orchestré la connectivité API avec les grands agrégateurs, garantissant une latence haute performance et la réservabilité.",
    "about.exp.1.h3": "Obtenu le parrainage exécutif et géré des cycles de vie de programmes multi-parties prenantes complexes.",
    "about.exp.2.title": "Gestionnaire logiciels aéronefs & distribution de données",
    "about.exp.2.h0": "Dirigé les initiatives de cybersécurité et de sécurité logicielle pour l'ensemble de la flotte d'Air Canada.",
    "about.exp.2.h1": "Pionnier de la mise à niveau de transfert logiciel sans fil via la solution Teledyne, réduisant les immobilisations de la flotte.",
    "about.exp.2.h2": "Expert en logiciels aéronefs — support critique hors heures ouvrables et résolution de problèmes complexes.",
    "about.exp.3.title": "Ingénieur systèmes avioniques",
    "about.exp.3.h0": "Conception des logiciels ACMS et Satcom ORT ; gestion des liens ACARS pour un échange de données fluide.",
    "about.exp.3.h1": "Dirigé l'analyse des causes profondes des défaillances en service et obtenu les approbations financières pour les Exigences de navigabilité obligatoires.",

    /* ── About – Certifications ──────────────────────────────────── */
    "about.certs.badge": "Accréditations",
    "about.certs.h2": "Certifications & Formation",
    "about.certs.0": "SAFe 6 Certifié PO/PM",
    "about.certs.1": "ITIL Foundation V4",
    "about.certs.2": "Analyste de données — DataCamp",
    "about.certs.3": "Ingénieur de données — DataCamp",
    "about.certs.4": "Spécialité Certification aéronef (TC)",
    "about.certs.5": "Ordre des ingénieurs du Québec (OIQ)",
    "about.certs.6": "Maîtrise en génie électrique — Sherbrooke",
    "about.certs.7": "PMP — En cours",

    /* ── About – CTA ─────────────────────────────────────────────── */
    "about.cta.h2": "Travaillons ensemble",
    "about.cta.sub": "Dites-moi ce qui ralentit votre équipe. Je vous dirai ce qui peut être amélioré, et comment.",
    "about.cta.btn": "Réserver un appel gratuit de 30 min",
    /* ── Services – Hero ─────────────────────────────────────────── */

    /* ── Services – Cards ────────────────────────────────────────── */

    /* ── Services – Process ──────────────────────────────────────── */

    /* ── Services – CTA ──────────────────────────────────────────── */

    /* ── Contact – Hero ──────────────────────────────────────────── */
    "contact.hero.badge": "Prenons contact",
    "contact.hero.h1a": "Trouvons votre",
    "contact.hero.h1b": "premier gain rapide",
    "contact.hero.sub": "Dites-moi ce qui ralentit votre équipe. Je réponds personnellement en un jour ouvrable, sans jargon et sans pression.",
    /* ── Contact – Info cards ─────────────────────────────────────── */
    "contact.info.0.label": "Courriel",
    "contact.info.0.sub": "Répond généralement le jour même",
    "contact.info.1.label": "Téléphone",
    "contact.info.1.sub": "Lun–Ven, 9 h – 18 h HE",
    "contact.info.2.label": "Localisation",
    "contact.info.2.sub": "Disponible à distance & sur site",
    "contact.info.3.label": "Langue",
    "contact.info.3.sub": "Les deux langues au niveau natif",
    "contact.linkedin.label": "LinkedIn",
    "contact.linkedin.sub": "Se connecter professionnellement",

    /* ── Contact – Left column ────────────────────────────────────── */
    "contact.left.h2": "Contactez-moi directement",
    "contact.left.sub": "Vous parlerez toujours avec moi — Oussama — pas avec un représentant commercial.",
    "contact.strategy.title": "Appel gratuit de 30 min",
    "contact.strategy.body": "Sans argumentaire. Sans obligation. J'écouterai votre défi et vous donnerai une direction claire et actionnable — que vous m'engagiez ou non.",
    "contact.strategy.reply": "Répond généralement le jour ouvrable même",

    /* ── Contact – Form ──────────────────────────────────────────── */
    "contact.form.title": "Parlez-moi de votre entreprise",
    "contact.form.sub": "Plus vous partagez, mieux je peux me préparer pour notre appel.",
    "contact.form.nameLabel": "Nom complet *",
    "contact.form.namePH": "Jean Tremblay",
    "contact.form.emailLabel": "Courriel professionnel *",
    "contact.form.emailPH": "jean@entreprise.com",
    "contact.form.orgLabel": "Organisation",
    "contact.form.orgPH": "Acme Corp",
    "contact.form.serviceLabel": "Domaine d'intérêt",
    "contact.form.servicePH": "Choisir un service…",
    "contact.form.msgLabel": "Qu'aimeriez-vous améliorer? *",
    "contact.form.msgPH": "Qu'est-ce qui prend trop de temps aujourd'hui? À quoi ressemblerait le succès?",
    "contact.form.submit": "Envoyer le message",
    "contact.form.sending": "Envoi en cours…",
    "contact.form.privacy": "Vos informations sont confidentielles et ne sont jamais partagées.",
    "contact.form.error": "Une erreur s'est produite. Veuillez m'écrire directement à ouss.bousselsal@gmail.com",

    /* ── Contact – Services dropdown options ─────────────────────── */

    /* ── Contact – Success ───────────────────────────────────────── */
    "contact.success.h3": "Message reçu !",
    "contact.success.sub": "Merci — Oussama vous répondra personnellement dans un jour ouvrable.",

    /* ── Footer ──────────────────────────────────────────────────── */
    "footer.tagline": "Conseil en IA & Technologie par",
    "footer.credentials": "SAFe 6 PO/PM · ITIL V4 · Ordre des ingénieurs du Québec · 10+ ans de livraison en entreprise",
    "footer.group.services": "Services",
    "footer.group.company": "Entreprise",
    "footer.company.about": "À propos d'Oussama",
    "footer.company.services": "Services",
    "footer.company.book": "Réserver un appel",
    "footer.privacy": "Politique de confidentialité",
    "footer.copyright": "OB Solutions — Oussama Bousselsal. Tous droits réservés.",
  },
};
