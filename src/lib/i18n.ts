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
    "about.bio.badge.role": "AI & operations consultant",
    "about.bio.bio": "I help small and mid-size businesses save time and make better decisions with practical AI and smarter processes. My background is in large, demanding environments: aviation engineering, IT programs and AI product delivery. I have also consulted for organisations such as Air Canada, BRP, Desjardins and Industrielle Alliance. You get that discipline without the big-company overhead, and you always work directly with me. Fluent in English and French.",

    /* ── About – Competencies ────────────────────────────────────── */
    "about.comp.badge": "Core Competencies",
    "about.comp.h2": "What I can do for your business",
    "about.comp.0.title": "AI & automation",
    "about.comp.0.desc": "Assistants, document processing and predictions that remove repetitive work.",
    "about.comp.1.title": "Cloud & integration",
    "about.comp.1.desc": "Azure and AWS setups, and connections between the tools you already use.",
    "about.comp.2.title": "Project delivery",
    "about.comp.2.desc": "Plans that stay on time and on budget. I have led IT programs of $6M+ using SAFe, Agile and traditional methods.",
    "about.comp.3.title": "Data & dashboards",
    "about.comp.3.desc": "Clean data and clear dashboards in Power BI and Tableau, so decisions rest on facts.",
    "about.comp.4.title": "Security & governance",
    "about.comp.4.desc": "Safe, compliant ways to use data and AI, built on ITIL and years in safety-critical industries.",
    "about.comp.5.title": "Working across teams",
    "about.comp.5.desc": "Getting engineers, analysts, operations and leadership aligned on one plan.",

    /* ── About – Experience ──────────────────────────────────────── */
    "about.exp.badge": "Background",
    "about.exp.h2": "Where this experience comes from",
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
    "contact.form.privacy": "We only use your details to reply to you.",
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
    "about.bio.badge.role": "Consultant en IA et opérations",
    "about.bio.bio": "J'aide les petites et moyennes entreprises à gagner du temps et à mieux décider grâce à une IA pratique et à des processus plus intelligents. Mon parcours vient de grands environnements exigeants : génie aéronautique, programmes TI et livraison de produits d'IA. J'ai aussi mené des mandats de consultation pour des organisations comme Air Canada, BRP, Desjardins et Industrielle Alliance. Vous obtenez cette rigueur sans la lourdeur d'une grande entreprise, et vous travaillez toujours directement avec moi. Bilingue français et anglais.",

    /* ── About – Competencies ────────────────────────────────────── */
    "about.comp.badge": "Compétences clés",
    "about.comp.h2": "Ce que je peux faire pour votre entreprise",
    "about.comp.0.title": "IA et automatisation",
    "about.comp.0.desc": "Assistants, traitement de documents et prévisions qui éliminent le travail répétitif.",
    "about.comp.1.title": "Infonuagique et intégration",
    "about.comp.1.desc": "Environnements Azure et AWS, et liens entre les outils que vous utilisez déjà.",
    "about.comp.2.title": "Livraison de projets",
    "about.comp.2.desc": "Des plans qui respectent échéancier et budget. J'ai dirigé des programmes TI de plus de 6 M$ avec SAFe, Agile et des méthodes traditionnelles.",
    "about.comp.3.title": "Données et tableaux de bord",
    "about.comp.3.desc": "Des données propres et des tableaux de bord clairs dans Power BI et Tableau, pour décider selon les faits.",
    "about.comp.4.title": "Sécurité et gouvernance",
    "about.comp.4.desc": "Des façons sûres et conformes d'utiliser les données et l'IA, fondées sur ITIL et des années dans des industries critiques.",
    "about.comp.5.title": "Travail entre équipes",
    "about.comp.5.desc": "Aligner ingénieurs, analystes, opérations et direction sur un même plan.",

    /* ── About – Experience ──────────────────────────────────────── */
    "about.exp.badge": "Parcours",
    "about.exp.h2": "D'où vient cette expérience",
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
    "contact.form.privacy": "Nous utilisons vos coordonnées seulement pour vous répondre.",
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
