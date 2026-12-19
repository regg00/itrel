// Home page copy, FR (default, `/`) and EN (`/en/`). Facts come from the resume; the activity log is labelled as an example.
export type Lang = "fr" | "en";

export const EMAIL = "rtlefrancois@itrel.ca";
export const LINKEDIN = "https://www.linkedin.com/in/registremblay/";
export const GITHUB = "https://github.com/regg00";

type LogLine = { mark?: "+" | "-" | "ok"; text: string; dim?: string };
export type LogStep = { name: string; arg: string; badge: string; lines: LogLine[] };
export type FlowNode = { title: string; rows: [string, string][] };

const fr = {
  meta: {
    title: "itrel — Votre équipe TI, sans l'embauche",
    description:
      "itrel, Régis Tremblay Lefrançois : consultant TI senior à Lévis. Soutien, systèmes, réseau, infonuagique, DevOps et direction technique, par une seule personne.",
  },
  nav: { services: "Services", method: "Méthode", changelog: "Changelog", contact: "Me joindre", langLabel: "Langue" },
  hero: {
    before: "Votre",
    words: ["équipe DevOps", "soutien TI", "architecte cloud", "admin système", "expert réseau", "chef technique"],
    after: "sans l'embauche.",
    lede: "Un consultant senior pour toute votre TI, du poste de travail jusqu'à l'architecture. 15 ans en production, de Lévis à Desjardins.",
    secondary: "Voir le changelog",
  },
  log: {
    title: "Une semaine chez un client",
    example: "aperçu",
    status: "Disponible pour de nouveaux mandats",
    cta: "Ouvrir un billet",
    replay: "Rejouer",
    done: (n: number) => `Terminé · ${n} interventions`,
    unit: "min",
    steps: [
      {
        name: "Soutien",
        arg: "Arrivée d'une nouvelle employée",
        badge: "prête",
        lines: [
          { mark: "ok", text: "Compte Microsoft 365 et MFA" },
          { mark: "ok", text: "Poste déployé depuis l'image standard" },
          { mark: "ok", text: "Accès VPN et partages SharePoint" },
        ],
      },
      {
        name: "Systèmes",
        arg: "Test de restauration Veeam",
        badge: "3/3 vérifiés",
        lines: [
          { dim: "srv-fichiers", text: "restauré en bac à sable" },
          { dim: "srv-sql", text: "intégrité vérifiée" },
          { dim: "rapport", text: "envoyé à la direction" },
        ],
      },
      {
        name: "Réseau",
        arg: "Revue du pare-feu Fortigate",
        badge: "+2 −1",
        lines: [
          { mark: "-", text: "règle any → any sur le VLAN invités" },
          { mark: "+", text: "accès par groupe Active Directory" },
          { mark: "+", text: "journaux envoyés au SIEM" },
        ],
      },
      {
        name: "DevOps",
        arg: "terraform apply · production",
        badge: "12 ressources",
        lines: [
          { mark: "ok", text: "réseau virtuel et NSG" },
          { mark: "ok", text: "cluster AKS" },
          { mark: "ok", text: "coffre de clés" },
          { mark: "ok", text: "pipeline au vert" },
        ],
      },
    ] as LogStep[],
  },
  clients: { label: "Des systèmes critiques confiés par" },
  services: {
    title: "Une seule personne, toute la pile.",
    sub: "Pas de sous-traitance en cascade. Celui qui fait le diagnostic est celui qui fait le travail.",
    items: [
      { name: "Infonuagique", desc: "Migration et modernisation vers Azure ou AWS, haute disponibilité et relève.", stack: ["Azure", "AWS", "Google Cloud", "Cloudflare"] },
      { name: "DevOps et automatisation", desc: "Infrastructure as code, pipelines, Kubernetes et scripts qui remplacent les tâches manuelles.", stack: ["Terraform", "Pulumi", "Ansible", "Kubernetes", "PowerShell", "Python"] },
      { name: "IA appliquée", desc: "Outils d'IA branchés sur vos pipelines et vos processus TI, par exemple pour automatiser le déploiement des mises à jour logicielles.", stack: ["Azure AI", "GitHub", "ServiceNow"] },
      { name: "Direction technique", desc: "Architecture, revues de solutions, coordination d'équipe et appels d'offres.", stack: ["Architecture", "Équipe infra", "Appels d'offres"] },
      { name: "Systèmes et serveurs", desc: "Serveurs Windows et Linux, virtualisation, sauvegardes et plans de relève testés.", stack: ["Windows Server", "Linux", "VMware", "Nutanix", "Veeam"] },
      { name: "Réseau et sécurité", desc: "SD-WAN, VPN, pare-feu nouvelle génération, Zero Trust, SIEM et EDR.", stack: ["Fortigate", "Palo Alto", "UniFi", "ZTNA", "PIM"] },
      { name: "Soutien TI et postes", desc: "Soutien de niveau 1 à 3, postes de travail, Microsoft 365, SharePoint et Teams.", stack: ["Microsoft 365", "SharePoint", "RMM", "Meraki"] },
    ],
  },
  method: {
    title: "Comment un mandat se déroule",
    sub: "Glissez les étapes, relancez le parcours.",
    subList: "Cinq étapes, du premier appel au soutien continu.",
    run: "Lancer",
    running: "En cours…",
    doneLabel: "Terminé",
    name: "Nouveau mandat",
    steps: "5 étapes",
    nodes: {
      call: { title: "Premier appel", rows: [["Sujet", "Votre contexte"], ["Avec", "Régis"]] },
      diag: { title: "Diagnostic", rows: [["Portée", "Postes à nuage"], ["Livrable", "Constat clair"]] },
      plan: { title: "Plan", rows: [["Ordre", "Risques d'abord"], ["Livrable", "Feuille de route"]] },
      build: { title: "Projet", rows: [["Exemple", "Migration Azure"], ["Fait par", "Régis"]] },
      run: { title: "Soutien", rows: [["Exemple", "Soutien TI"], ["Suivi", "Régulier"]] },
    } as Record<string, FlowNode>,
  },
  changelog: {
    title: "Changelog",
    sub: "Quinze ans de versions, du soutien technique à l'architecture de systèmes critiques.",
    current: "Actuel",
    older: "Versions antérieures",
    contract: "contrat",
  },
  proof: { certs: "Certifications", oss: "Open source" },
  contact: {
    title: "On règle quoi en premier?",
    sub: "Décrivez votre situation en quelques lignes. Je réponds personnellement.",
    button: "Contacter Régis",
    subject: "Nouveau billet itrel",
    form: {
      title: "Nouveau billet",
      close: "Fermer le billet",
      topics: "Vous avez besoin de quoi?",
      topicList: ["Quelque chose est brisé", "Un projet", "Du soutien régulier", "Un mandat ou contrat"],
      urgency: "C'est pressant?",
      urgencyList: ["Ça peut attendre", "Ce mois-ci", "Ça presse"],
      situation: "La situation",
      situationHint: "Notre serveur de fichiers ralentit tout le bureau depuis la migration.",
      name: "Votre nom (facultatif)",
      org: "Entreprise ou organisation (facultatif)",
      email: "Votre courriel",
      emailHint: "nom@entreprise.ca",
      send: "Glisser pour envoyer",
      sendName: "Envoyer le billet",
      sending: "Envoi en cours…",
      sentTitle: "Billet #{ref} reçu",
      sentBody: "Merci. Je vous réponds d'ici un jour ouvrable à {email}.",
      sentBadge: "ouvert",
      needSituation: "Décrivez la situation en une phrase ou deux.",
      needEmail: "Entrez un courriel valide, par exemple nom@entreprise.ca.",
      failed: "L'envoi n'a pas fonctionné. Réessayez, ou écrivez directement à",
    },
    card: {
      role: "Consultant TI senior · itrel",
      status: "Disponible",
      bio: "15 ans en production, du soutien technique à l'architecture de systèmes critiques.",
      certs: "certifications",
      repos: "projets open source",
      place: "Lévis, Québec",
      replay: "Toucher pour redessiner",
    },
  },
  footer: { loc: "Lévis, Québec" },
};

const en: typeof fr = {
  meta: {
    title: "itrel — Your IT team, without the hire",
    description:
      "itrel, Régis Tremblay Lefrançois: senior IT consultant in Lévis, Québec. Support, systems, networking, cloud, DevOps and technical leadership, from one person.",
  },
  nav: { services: "Services", method: "Process", changelog: "Changelog", contact: "Get in touch", langLabel: "Language" },
  hero: {
    before: "Your",
    words: ["DevOps team", "IT support", "cloud architect", "sysadmin", "network expert", "tech lead"],
    after: "without the hire.",
    lede: "One senior consultant for all your IT, from the desktop to the architecture. 15 years in production, from Lévis to Desjardins.",
    secondary: "Read the changelog",
  },
  log: {
    title: "A week at a client",
    example: "preview",
    status: "Available for new projects",
    cta: "Open a ticket",
    replay: "Replay",
    done: (n: number) => `Done · ${n} tasks`,
    unit: "min",
    steps: [
      {
        name: "Support",
        arg: "New employee onboarding",
        badge: "ready",
        lines: [
          { mark: "ok", text: "Microsoft 365 account and MFA" },
          { mark: "ok", text: "Laptop deployed from the standard image" },
          { mark: "ok", text: "VPN access and SharePoint shares" },
        ],
      },
      {
        name: "Systems",
        arg: "Veeam restore test",
        badge: "3/3 verified",
        lines: [
          { dim: "srv-files", text: "restored to a sandbox" },
          { dim: "srv-sql", text: "integrity checked" },
          { dim: "report", text: "sent to management" },
        ],
      },
      {
        name: "Network",
        arg: "Fortigate firewall review",
        badge: "+2 −1",
        lines: [
          { mark: "-", text: "any → any rule on the guest VLAN" },
          { mark: "+", text: "access by Active Directory group" },
          { mark: "+", text: "logs shipped to the SIEM" },
        ],
      },
      {
        name: "DevOps",
        arg: "terraform apply · production",
        badge: "12 resources",
        lines: [
          { mark: "ok", text: "virtual network and NSG" },
          { mark: "ok", text: "AKS cluster" },
          { mark: "ok", text: "key vault" },
          { mark: "ok", text: "pipeline green" },
        ],
      },
    ],
  },
  clients: { label: "Trusted with critical systems by" },
  services: {
    title: "One person, the whole stack.",
    sub: "No chain of subcontractors. The person who diagnoses the problem is the person who fixes it.",
    items: [
      { name: "Cloud", desc: "Migration and modernization to Azure or AWS, high availability and disaster recovery.", stack: ["Azure", "AWS", "Google Cloud", "Cloudflare"] },
      { name: "DevOps and automation", desc: "Infrastructure as code, pipelines, Kubernetes and scripts that replace manual work.", stack: ["Terraform", "Pulumi", "Ansible", "Kubernetes", "PowerShell", "Python"] },
      { name: "Applied AI", desc: "AI tools wired into your pipelines and IT processes, for example to automate the rollout of software updates.", stack: ["Azure AI", "GitHub", "ServiceNow"] },
      { name: "Technical leadership", desc: "Architecture, solution reviews, team coordination and RFPs.", stack: ["Architecture", "Infra team", "RFPs"] },
      { name: "Systems and servers", desc: "Windows and Linux servers, virtualization, backups and tested recovery plans.", stack: ["Windows Server", "Linux", "VMware", "Nutanix", "Veeam"] },
      { name: "Networking and security", desc: "SD-WAN, VPN, next-gen firewalls, Zero Trust, SIEM and EDR.", stack: ["Fortigate", "Palo Alto", "UniFi", "ZTNA", "PIM"] },
      { name: "IT support and workstations", desc: "Level 1 to 3 support, workstations, Microsoft 365, SharePoint and Teams.", stack: ["Microsoft 365", "SharePoint", "RMM", "Meraki"] },
    ],
  },
  method: {
    title: "How a project runs",
    sub: "Drag the steps around, run it again.",
    subList: "Five steps, from the first call to ongoing support.",
    run: "Run",
    running: "Running…",
    doneLabel: "Done",
    name: "New project",
    steps: "5 steps",
    nodes: {
      call: { title: "First call", rows: [["Topic", "Your context"], ["With", "Régis"]] },
      diag: { title: "Assessment", rows: [["Scope", "Desktop to cloud"], ["Output", "Clear findings"]] },
      plan: { title: "Plan", rows: [["Order", "Risks first"], ["Output", "Roadmap"]] },
      build: { title: "Project", rows: [["Example", "Azure migration"], ["Done by", "Régis"]] },
      run: { title: "Support", rows: [["Example", "IT support"], ["Follow-up", "Regular"]] },
    },
  },
  changelog: {
    title: "Changelog",
    sub: "Fifteen years of releases, from tech support to the architecture of critical systems.",
    current: "Current",
    older: "Earlier versions",
    contract: "contract",
  },
  proof: { certs: "Certifications", oss: "Open source" },
  contact: {
    title: "What should we fix first?",
    sub: "Describe your situation in a few lines. I answer personally.",
    button: "Contact Régis",
    subject: "New itrel ticket",
    form: {
      title: "New ticket",
      close: "Close the ticket",
      topics: "What do you need?",
      topicList: ["Something's broken", "A project", "Ongoing support", "A mandate or contract"],
      urgency: "How urgent?",
      urgencyList: ["It can wait", "This month", "It's urgent"],
      situation: "The situation",
      situationHint: "Our file server has slowed the whole office down since the migration.",
      name: "Your name (optional)",
      org: "Company or organisation (optional)",
      email: "Your email",
      emailHint: "name@company.com",
      send: "Slide to send",
      sendName: "Send the ticket",
      sending: "Sending…",
      sentTitle: "Ticket #{ref} received",
      sentBody: "Thanks. I'll reply within one business day at {email}.",
      sentBadge: "open",
      needSituation: "Describe the situation in a sentence or two.",
      needEmail: "Enter a valid email, for example name@company.com.",
      failed: "The ticket didn't go through. Try again, or write directly to",
    },
    card: {
      role: "Senior IT consultant · itrel",
      status: "Available",
      bio: "15 years in production, from tech support to the architecture of critical systems.",
      certs: "certifications",
      repos: "open-source projects",
      place: "Lévis, Québec",
      replay: "Tap to redraw",
    },
  },
  footer: { loc: "Lévis, Québec" },
};

export const copy = { fr, en };

// Mandates, newest first. `contract` marks contract work.
export const releases: {
  v: string;
  org: string;
  role: { fr: string; en: string };
  contract?: boolean;
  current?: boolean;
  notes: { fr: string[]; en: string[] };
  tags: string[];
}[] = [
  {
    v: "2026.11", org: "itrel", current: true,
    role: { fr: "Fondateur, consultant TI senior", en: "Founder, senior IT consultant" },
    notes: {
      fr: ["Soutien, systèmes, réseau, infonuagique, DevOps et direction technique, par une seule personne"],
      en: ["Support, systems, network, cloud, DevOps and technical leadership, from one person"],
    },
    tags: [],
  },
  {
    v: "2026.11", org: "iA Groupe financier", contract: true, current: true,
    role: { fr: "Chef technique", en: "Tech Lead" },
    notes: {
      fr: ["Direction technique d'un projet qui automatise le déploiement des mises à jour logicielles", "Outils d'IA, GitHub et ServiceNow DCV au cœur du processus", "Infrastructure Terraform et pipelines de déploiement"],
      en: ["Technical lead on a project that automates the rollout of software updates", "AI tools, GitHub and ServiceNow DCV at the core of the process", "Terraform infrastructure and deployment pipelines"],
    },
    tags: ["GitHub", "ServiceNow", "Terraform", "CI/CD"],
  },
  {
    v: "2025.06", org: "Vooban",
    role: { fr: "Architecte réseau et infonuagique", en: "Network and Cloud Architect" },
    notes: {
      fr: ["Cluster Kubernetes hybride Linux et Windows", "Migrations vers Azure et AWS avec politiques de sécurité et d'automatisation", "Haute disponibilité et relève pour des environnements critiques", "Coordination de l'équipe infrastructure"],
      en: ["Hybrid Linux and Windows Kubernetes cluster", "Azure and AWS migrations with security and automation policies", "High availability and disaster recovery for critical environments", "Leading the infrastructure team"],
    },
    tags: ["Kubernetes", "Azure", "AWS", "SD-WAN"],
  },
  {
    v: "2024.10", org: "Desjardins", contract: true,
    role: { fr: "Architecte de solutions", en: "Solutions Architect" },
    notes: {
      fr: ["Architecture de la solution API centrale du Mouvement", "Configurations Terraform opérées par Git et Concourse", "Analyse de la sécurité Azure : NSG, WAF, pare-feu"],
      en: ["Architecture of the core API solution for the whole movement", "Terraform configurations run through Git and Concourse", "Azure security review: NSG, WAF, firewalls"],
    },
    tags: ["Terraform", "Concourse", "Azure"],
  },
  {
    v: "2024.04", org: "Élections Québec", contract: true,
    role: { fr: "Spécialiste en architecture", en: "Architecture Specialist" },
    notes: {
      fr: ["Étude de marché et preuve de concept ZTNA", "Refonte des autorisations avec PIM", "Déploiement du nouveau client ZTNA sur les postes"],
      en: ["ZTNA market study and proof of concept", "Authorization overhaul with PIM", "Rollout of the new ZTNA client to workstations"],
    },
    tags: ["ZTNA", "PIM", "Zero Trust"],
  },
  {
    v: "2023.11", org: "MySweetSport", current: true,
    role: { fr: "Cofondateur et CTO", en: "Co-founder and CTO" },
    notes: {
      fr: ["Talent : inscriptions aux camps d'identification, paiement en ligne, consentement parental et dossiers d'athlètes", "Go : application mobile qui entraîne la lecture de jeu au volleyball", "Détection de talent par tests psychologiques et oculométrie sur de vraies séquences de match", "Partenaire de Volleyball Québec pour les Équipes du Québec"],
      en: ["Talent: registration for identification camps, online payment, parental consent and athlete records", "Go: a mobile app that trains game reading in volleyball", "Talent detection with psychological tests and eye tracking on real match footage", "Partner of Volleyball Québec for the Québec provincial teams"],
    },
    tags: [],
  },
  {
    v: "2023.09", org: "iA Groupe financier",
    role: { fr: "Architecte de solutions infonuagiques", en: "Cloud Solutions Architect" },
    notes: {
      fr: ["Chiffrement côté client (CSFLE) dans MongoDB", "Programme de validation des pipelines Azure DevOps"],
      en: ["Client-side field level encryption (CSFLE) in MongoDB", "Pipeline validation program in Azure DevOps"],
    },
    tags: ["MongoDB", "Azure DevOps"],
  },
  {
    v: "2020.05", org: "Agri-Marché",
    role: { fr: "Architecte systèmes et DevOps", en: "Systems Architect and DevOps" },
    notes: {
      fr: ["Migration complète des infrastructures vers Azure", "Réseau MPLS/SD-WAN relié à Azure par VPN et ExpressRoute", "SIEM et EDR", "Silos à grains connectés en IoT sur LoRaWAN"],
      en: ["Full migration of on-premise infrastructure to Azure", "MPLS/SD-WAN network linked to Azure over VPN and ExpressRoute", "SIEM and EDR", "IoT grain silo monitoring over LoRaWAN"],
    },
    tags: ["Azure", "ExpressRoute", "LoRaWAN"],
  },
  {
    v: "2015.04", org: "Agri-Marché",
    role: { fr: "Gestionnaire des opérations TI", en: "IT Operations Manager" },
    notes: {
      fr: ["Création de l'équipe infrastructure", "Billetterie et gestion de projets dans Jira", "Téléphonie remplacée par une solution logicielle"],
      en: ["Built the infrastructure team", "Ticketing and project management in Jira", "Phone system replaced with a software solution"],
    },
    tags: ["Jira", "VoIP", "SAP"],
  },
  {
    v: "2014.03", org: "Agri-Marché",
    role: { fr: "Administrateur de systèmes", en: "Systems Administrator" },
    notes: {
      fr: ["Déploiement d'images de serveurs et de postes", "Réseau Wi-Fi multisite sur Meraki", "Gestion de configuration avec Ansible"],
      en: ["Server and endpoint image deployment", "Multi-site Wi-Fi on Meraki", "Configuration management with Ansible"],
    },
    tags: ["Meraki", "Ansible", "RMM"],
  },
  {
    v: "2013.08", org: "Transports Québec",
    role: { fr: "Consultant TI", en: "IT Consultant" },
    notes: {
      fr: ["Stations météo routières à travers la province", "Nouvelle station installée en Beauce"],
      en: ["Roadside weather stations across the province", "New station installed in Beauce"],
    },
    tags: ["Linux", "Unix", "Bash"],
  },
  {
    v: "2011.11", org: "Multiver",
    role: { fr: "Technicien en infrastructure TI", en: "IT Infrastructure Technician" },
    notes: {
      fr: ["Architecture Active Directory", "Migration de la messagerie IMAP vers Exchange", "VPN site à site entre 4 filiales"],
      en: ["Active Directory architecture", "IMAP mail migrated to Exchange", "Site-to-site VPN across 4 subsidiaries"],
    },
    tags: ["Active Directory", "Exchange", "VMware"],
  },
];

// Company websites, keyed by the org name used in `releases` and `clients`. itrel links home.
export const sites: Record<string, string> = {
  "iA Groupe financier": "https://ia.ca/",
  "MySweetSport": "https://mysweetsport.com/",
  "Vooban": "https://vooban.com/",
  "Desjardins": "https://www.desjardins.com/",
  "Élections Québec": "https://www.electionsquebec.qc.ca/",
  "Agri-Marché": "https://www.agri-marche.com/",
  "Transports Québec": "https://www.quebec.ca/gouvernement/ministeres-organismes/transports",
  "Multiver": "https://www.multiver.ca/",
};

export const clients = ["Desjardins", "iA Groupe financier", "Élections Québec", "Vooban", "Agri-Marché", "Transports Québec"];

export const certs = [
  { name: "Terraform Associate", href: "https://www.credly.com/badges/da08a5e0-e301-40a9-9df1-4eccf1128fa8/linked_in_profile" },
  { name: "Azure Administrator Associate", href: "https://learn.microsoft.com/api/credentials/share/en-us/rtlefrancois/2F4060565BBE134F?sharingId=8949BABBB5D0117D" },
  { name: "Azure Fundamentals", href: "https://learn.microsoft.com/api/credentials/share/en-us/rtlefrancois/D0C9727147B85361?sharingId=8949BABBB5D0117D" },
  { name: "Azure AI Fundamentals", href: "https://learn.microsoft.com/api/credentials/share/en-us/rtlefrancois/9DCC33618A756807?sharingId=8949BABBB5D0117D" },
  { name: "OffSec PEN-200", href: "https://www.offsec.com/courses/pen-200/" },
];

export const repos = [
  { name: "ChocoMan", href: "https://github.com/regg00/ChocoMan" },
  { name: "PowerShell-PSAT", href: "https://github.com/regg00/PowerShell-PSAT" },
  { name: "psat-result-api", href: "https://github.com/regg00/psat-result-api" },
  { name: "pwsh-ip-location", href: "https://github.com/regg00/pwsh-ip-location" },
];
