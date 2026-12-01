import { useRef, useState } from "react";
import { Blocks, Check, ChevronLeft, ChevronRight, Database, ExternalLink, FileCode2, Folder, Github, Layers, Mail, Maximize2, Monitor, Network, Server, X } from "lucide-react";
import "./projects.css";

import timemanager1 from "@/assets/timemanager-1.png";
import timemanager2 from "@/assets/timemanager-2.png";
import timemanager3 from "@/assets/timemanager-3.png";
import timemanager4 from "@/assets/timemanager-4.png";
import timemanager5 from "@/assets/timemanager-5.png";
import timemanager6 from "@/assets/timemanager-6.png";
import timemanager7 from "@/assets/timemanager-7.png";
import budgetTracker from "@/assets/budget-tracker.png";
import queueSystem from "@/assets/queue-system.png";

export type Project = {
  id: string;
  number: string;
  category: string;
  architecture?: [string, string, string];
  architectureNotes?: [string, string, string];
  architectureEnvironment?: string;
  apiMailService?: string;
  routes?: { path: string; service: string; database?: string; detail: string }[];
  security?: string[];
  results?: string[];
  showOverview?: boolean;
  features?: string[];
  featuresTitle?: string;
  info?: string;
  pitch?: string;
  context?: string;
  approach?: string;
  skillsLearned?: string[];
  role?: { summary: string; contributions?: string[] };
  stack?: { category: string; tools: string[]; detail?: string }[];
  challenge?: string;
  takeaway?: string;
  title: string;
  description: string;
  tags: string[];
  status?: "completed" | "in-progress";
  screenshots?: string[];
  github?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "1",
    number: "01",
    category: "Développement full stack",
    title: "Time Manager",
    status: "completed",
    description: "Application web de pointage avec gestion d’équipes, rôles et tableaux de bord, développée à Epitech.",
    tags: ["React", "Spring Boot", "PostgreSQL", "Docker", "JWT"],
    pitch: "Avec mon équipe, j’ai développé une application web de pointage où les employés enregistrent leurs heures et où les managers suivent la présence et la ponctualité de leurs équipes grâce à des tableaux de bord.",
    context: "À Epitech, j’ai travaillé en une équipe de 4 avec l’objectif de livrer une application prête pour la production. Nous devions réunir une API sécurisée, une interface web et une base de données dans une chaîne DevOps entièrement conteneurisée.",
    role: {
      summary: "",
      contributions: [
        "J’ai développé la page de connexion, la gestion du token JWT et les routes protégées selon la connexion et le rôle de l’utilisateur.",
        "J’ai réalisé le tableau de bord manager avec la liste des employés, les équipes, les indicateurs clés, les graphiques et le classement des employés.",
        "J’ai développé l’espace employé pour pointer, consulter le calendrier, gérer une liste de tâches et modifier son profil ou son mot de passe.",
        "J’ai contribué à l’API Spring Boot et à ses tests unitaires pour permettre aux managers de modifier ou de supprimer des employés, aux utilisateurs de changer de mot de passe et à l’admin de consulter les équipes.",
      ],
    },
    features: [
      "Les trois rôles (admin, manager et employé) ont des droits vérifiés côté API et côté interface.",
      "L’admin invite les managers, qui invitent ensuite leurs employés. Chaque personne active son compte depuis un lien reçu par email.",
      "Les employés pointent à leur arrivée et à leur départ, puis retrouvent leur historique dans un calendrier.",
      "Sur la période de leur choix, les managers consultent le temps travaillé, le taux de présence et les retards par équipe, ainsi que le classement des employés les plus réguliers.",
      "L’application fournit des rapports par équipe.",
    ],
    stack: [
      { category: "Front", tools: ["React 19", "Vite", "Tailwind CSS", "React Router", "Recharts", "Axios"] },
      { category: "Back", tools: ["Spring Boot 3.5", "Java 21", "JPA/Hibernate", "Swagger/OpenAPI"] },
      { category: "Données", tools: ["PostgreSQL 17"] },
      { category: "Sécurité", tools: ["JWT", "Spring Security", "Rôles"], detail: "L’authentification utilise un token d’accès et un token de rafraîchissement." },
      { category: "Emails", tools: ["Templates HTML", "Mailpit"] },
      { category: "DevOps", tools: ["Docker Compose", "Nginx", "GitHub Actions", "JaCoCo"], detail: "Docker Compose réunit l’API, l’interface servie par Nginx, PostgreSQL et Mailpit. GitHub Actions exécute les tests et le build à chaque pull request. Sur main, la CI mesure la couverture avec JaCoCo et construit les images Docker." },
      { category: "Tests", tools: ["JUnit"], detail: "Les tests unitaires couvrent les services et les contrôleurs." },
    ],
    architecture: ["React ts", "API REST Spring Boot", "PostgreSQL"],
    architectureEnvironment: "Docker Compose",
    apiMailService: "Mailpit",
    challenge: "Une clé d’API Mailgun figurait en clair dans la configuration et dans l’historique Git. J’ai réécrit l’historique pour en retirer la clé, déplacé les secrets dans des variables d’environnement et utilisé les secrets GitHub pour la CI. J’ai aussi remplacé Mailgun par Mailpit en développement. Depuis, je veille à ne jamais commiter de secret, même temporairement.",
    takeaway: "J’ai appris à relier un frontend React à une API sécurisée par JWT de bout en bout, à gérer les accès par rôle des deux côtés et à travailler à cinq avec des branches de fonctionnalités et des pull requests. Avec du recul, j’ajouterais des tests côté frontend et un déploiement en ligne avec une démo publique.",
    screenshots: [timemanager1, timemanager2, timemanager3, timemanager4, timemanager5, timemanager6, timemanager7],
    github: "https://github.com/Ayb-maarad/Time-manager",
  },
  {
    id: "2",
    number: "02",
    category: "Backend & Microservices",
    title: "Personal Budget Tracker",
    status: "completed",
    description: "Application de gestion de budget par enveloppes, construite en microservices Node.js derrière une gateway Nginx.",
    tags: ["Node.js", "Express", "PostgreSQL", "Docker", "Nginx"],
    showOverview: true,
    pitch: "J’ai développé une application web où l’utilisateur répartit son argent dans des enveloppes de dépenses. Chaque transaction est déduite du solde de l’enveloppe correspondante.",
    context: "J’ai lancé ce projet pour progresser en développement backend et en architecture microservices. J’ai commencé par un monolithe, puis j’en ai séparé les services pour travailler sur une migration réelle.",
    role: {
      summary: "J’ai conçu et développé seul l’architecture, les deux microservices backend et le frontend. J’ai aussi pris en charge la conteneurisation, la gateway et l’intégration continue.",
    },
    features: [
      "J’ai intégré l’inscription, la connexion et la déconnexion, ainsi que la restauration automatique de la session au chargement de la page.",
      "J’ai permis à chaque utilisateur de créer, de modifier et de supprimer ses enveloppes budgétaires.",
      "Je déduis le montant de chaque transaction du solde de l’enveloppe et je refuse l’opération si les fonds sont insuffisants.",
      "J’ai ajouté un historique pour retrouver les transactions enregistrées.",
      "J’isole les données de chaque utilisateur en filtrant les requêtes par l’identifiant extrait de son token.",
    ],
    architecture: ["Navigateur", "Gateway Nginx", "Services internes"],
    architectureEnvironment: "Réseau Docker interne · Seule la gateway est accessible sur le port 80",
    architectureNotes: [
      "Le navigateur utilise la même origine pour le frontend et les deux API.",
      "Nginx reçoit toutes les requêtes sur le port 80 et les distribue selon leur chemin.",
      "Les deux services backend disposent chacun de leur base sur une même instance PostgreSQL 16.",
    ],
    routes: [
      { path: "/api/auth/", service: "Auth Service", database: "auth", detail: "Ce service Node.js / Express gère l’inscription, la connexion et l’émission des JWT." },
      { path: "/api/", service: "Budget Service", database: "budget", detail: "Ce service Node.js / Express gère les enveloppes et les transactions. J’ai documenté son API avec Swagger." },
      { path: "/", service: "Frontend", detail: "Nginx transmet les requêtes de l’interface au frontend React." },
    ],
    security: [
      "Je hache les mots de passe avec bcrypt.",
      "Je conserve le JWT pendant une heure dans un cookie HttpOnly et SameSite=Strict. Le JavaScript ne peut pas le lire et le navigateur ne l’envoie pas lors des requêtes intersites, ce qui limite le risque de CSRF.",
      "Je limite les tentatives de connexion à 10 par adresse IP sur une période de 15 minutes pour freiner les attaques par force brute.",
      "Chaque service vérifie le JWT localement avec un middleware commun, sans interroger le service d’authentification.",
    ],
    stack: [
      { category: "Backend", tools: ["Node.js", "Express 5", "Sequelize (ORM)", "sequelize-cli", "umzug", "Swagger"], detail: "J’ai géré les migrations avec sequelize-cli et umzug." },
      { category: "Sécurité", tools: ["JWT", "bcrypt", "express-rate-limit"] },
      { category: "Base de données", tools: ["PostgreSQL 16"] },
      { category: "Frontend", tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "Axios"] },
      { category: "Infrastructure", tools: ["Docker", "Docker Compose", "Nginx"], detail: "J’ai séparé les configurations de développement et de production, activé le rechargement à chaud en développement et placé Nginx en reverse proxy." },
      { category: "Qualité", tools: ["Jest", "GitHub Actions"], detail: "À chaque push et à chaque pull request, la CI exécute les tests du backend, vérifie les types et compile le frontend." },
    ],
    takeaway: "J’ai appris à découper une application en services ayant chacun sa responsabilité et sa base de données, à sécuriser une session par cookie et à construire un environnement Docker reproductible avec une CI. J’ajouterais des tests au service d’authentification. Je regrouperais aussi l’enregistrement d’une transaction et la mise à jour du solde dans une même transaction SQL pour garantir leur cohérence en cas d’erreur ou de requêtes simultanées.",
    screenshots: [budgetTracker],
    github: "https://github.com/Ayb-maarad/Personal-budget",
  },
  {
    id: "4",
    number: "03",
    category: "IoT et réseaux",
    features: ["Gestion d’une file d’attente", "Communication entre microcontrôleurs et serveur via Node-RED", "Interface web"],
    title: "Gestion de File d'Attente",
    status: "completed",
    description: "Système IoT de gestion de file d'attente avec interface web et communication entre microcontrôleurs et serveur via Node-RED.",
    tags: ["ESP32", "Raspberry Pi", "Node-RED", "JavaScript", "HTML/CSS"],
    screenshots: [queueSystem],
  },
  {
    id: "5",
    number: "04",
    category: "Infrastructure & Réseaux",
    title: "Infrastructure Hybride Sécurisée",
    status: "completed",
    description: "Infrastructure multi-sites reliée par VPN, entièrement automatisée avec Ansible, avec supervision des logs et coupe-circuit d’urgence.",
    tags: ["pfSense", "OpenVPN", "Ansible", "NetBox", "ELK"],
    pitch: "Avec mon équipe, j’ai conçu et automatisé une infrastructure sur deux datacenters protégés par pare-feu et reliés par un VPN site à site, avec un inventaire réseau, des services DNS et DHCP, une supervision des logs et une procédure d’isolement en cas d’incident.",
    context: "À Epitech, j’ai travaillé dans une équipe de quatre sur un réseau d’entreprise réparti entre deux sites distants. Nous avons utilisé l’Infrastructure as Code pour rendre les déploiements reproductibles, séparé le LAN de la DMZ sur chaque site et prévu la réponse aux incidents dès la conception.",
    architecture: ["DC1 · pfSense → LAN : NetBox, ELK", "VPN OpenVPN site à site", "DC2 · pfSense → LAN : bastion SSH, Nginx"],
    architectureNotes: [
      "Le pare-feu pfSense sépare le LAN de la DMZ. NetBox assure l’inventaire réseau et l’IPAM. Elasticsearch centralise les logs et Kibana permet de les consulter.",
      "Les deux pare-feu pfSense communiquent dans les deux sens par un tunnel OpenVPN.",
      "Le pare-feu pfSense sépare le LAN de la DMZ. Le bastion SSH est le seul point d’entrée pour l’administration. Nginx héberge le site web interne.",
    ],
    featuresTitle: "Réalisations",
    features: [
      "Infrastructure as Code — Nous avons organisé le VPN, NetBox, le DNS et le DHCP, le serveur web, la supervision et le coupe-circuit en modules Ansible. Chaque module utilise des rôles réutilisables exécutés depuis le bastion.",
      "VPN et pare-feu — Nous avons configuré par code le tunnel OpenVPN et les règles pfSense avec la collection Ansible pfsensible.",
      "Inventaire réseau — Nous avons déployé NetBox avec PostgreSQL, Redis, Nginx et systemd. Son API nous a permis de renseigner automatiquement les sites, les équipements, les interfaces et les préfixes IP.",
      "DNS et DHCP — Nous avons configuré Unbound et le service DHCP sur chaque pfSense, ainsi que les clients Linux par automatisation. La redirection DNS entre les deux sites permet à chaque machine de résoudre les noms du site distant.",
      "Supervision des logs — Nous avons installé Filebeat sur toutes les machines, y compris les pare-feu pfSense. Les journaux sont envoyés à Elasticsearch et consultables dans Kibana.",
      "Sécurité — Nous avons réservé l’administration au bastion, utilisé des tunnels SSH pour accéder aux services sensibles et chiffré les secrets avec Ansible Vault.",
      "Coupe-circuit d’urgence — Notre playbook propose trois modes. Le mode « soft » isole les services sensibles avec des règles temporaires. Le mode « hard » coupe aussi le VPN. Le mode « off » rétablit le fonctionnement normal. L’accès par le bastion reste disponible dans les trois modes. Notre script de vérification a validé les 11 contrôles d’accès en mode « soft ».",
    ],
    stack: [
      { category: "Réseau & sécurité", tools: ["pfSense", "OpenVPN", "Segmentation LAN/DMZ", "Bastion SSH"] },
      { category: "Automatisation", tools: ["Ansible", "Rôles et inventaires", "Templates Jinja2", "Ansible Vault", "Collection pfsensible"] },
      { category: "Services", tools: ["NetBox", "PostgreSQL", "Redis", "Nginx", "Unbound (DNS)", "DHCP"] },
      { category: "Supervision", tools: ["Filebeat", "Elasticsearch", "Kibana"] },
      { category: "Systèmes", tools: ["Linux (Ubuntu)", "netplan", "systemd-resolved", "FreeBSD (pfSense)"] },
    ],
    takeaway: "J’ai appris à concevoir un réseau multi-sites sécurisé, à automatiser toute son infrastructure pour pouvoir la reproduire et à prévoir la gestion des incidents dès la conception. Avec du recul, j’ajouterais de la redondance aux services critiques, notamment Elasticsearch, pour éliminer les points de défaillance uniques. Je créerais aussi des tableaux de bord de supervision dans Kibana.",
    github: "https://github.com/Ayb-maarad/hybrid-infra",
  },
  {
    id: "virology",
    number: "06",
    title: "Virology",
    status: "in-progress",
    category: "Cybersécurité",
    description: "Projet académique de sécurité offensive : conception d’un outil de Command & Control en environnement de lab autorisé, analysé du point de vue attaquant et défenseur.",
    tags: ["Red Team", "C2", "MITRE ATT&CK", "Windows", "Cryptographie"],
    showOverview: true,
    info: "Projet Epitech (module Virology) · Équipe de 4",
    context: "Dans le cadre de ma formation, j'ai participé à un projet de simulation d'intrusion offensive (Red Team). L'objectif était de concevoir et développer (from scratch) un outil de type C2 (Command & Control). Le scénario : une entreprise d'audit de sécurité nous engage pour tester la capacité de détection d'un SOC (Security Operations Center). Nous devions déployer un implant furtif sur une machine Windows cible (hébergée sur Azure) depuis un serveur d'attaque (Kali Linux), tout en documentant chaque étape avec un double regard : celui de l'attaquant (comment contourner) et celui du défenseur (comment détecter).",
    approach: "J’ai d’abord étudié une capacité à partir de composants connus et documenté les traces qui la rendaient détectable. J’ai ensuite comparé ces observations à celles d’une implémentation développée en équipe. Cette comparaison m’a permis de discuter le compromis entre temps de développement et visibilité pour le SOC.",
    featuresTitle: "Axes de travail",
    features: [
      "J’ai étudié la répartition des responsabilités entre l’implant et le serveur C2. Des frameworks existants nous ont servi de références de conception, sans reprise de leur code.",
      "J’ai analysé dans Wireshark les échanges entre l’implant et le serveur pour examiner les effets du chiffrement asymétrique sur le trafic d’un protocole existant.",
      "J’ai étudié la persistance lors du redémarrage d’une machine ou d’un processus et les indices qu’un défenseur peut rechercher dans ces deux situations.",
      "J’ai examiné la furtivité du point de vue du SOC : quelles actions restaient visibles pour les outils de surveillance du laboratoire et que permettaient de reconstituer les journaux ?",
      "Pour chaque capacité étudiée, j’ai associé une technique MITRE ATT&CK à une note de détection destinée à l’équipe de défense.",
    ],
    skillsLearned: [
      "J’ai appris à analyser une même intrusion du point de vue de la red team et de l’équipe de défense.",
      "J’ai utilisé MITRE ATT&CK pour relier les comportements observés aux tactiques et techniques correspondantes.",
      "J’ai appliqué mes connaissances en cryptographie à l’étude de communications chiffrées.",
      "J’ai développé mes compétences en programmation système sous Windows.",
      "J’ai utilisé Wireshark pour interpréter des captures de trafic réseau.",
      "J’ai travaillé en équipe avec Git, sur plusieurs branches organisées selon Gitflow.",
    ],
    takeaway: "En travaillant du côté attaquant, j’ai appris à me poser une question de défenseur : après une action, quelles traces permettent de comprendre ce qui s’est passé ? Rédiger le README et construire la cartographie MITRE ATT&CK m’ont aidé à distinguer ce que j’avais observé de ce que j’en déduisais, et à justifier mes choix.",
  },
];

function Architecture({project}: {project: Project}) {
  const infrastructure = project.id === "5";
  const icons = infrastructure ? [Server, Network, Server] : [Monitor, Server, Database];
  const [node, setNode] = useState(0);
  const roles = project.architectureNotes ?? ["Interface utilisateur","Backend","Base de données"];
  if (!project.architecture) return null;
  const route = project.routes?.[node - project.architecture.length];
  const mailSelected = Boolean(project.apiMailService) && node === project.architecture.length;
  return <div className="project-architecture">
    {project.architectureEnvironment && <p>{project.architectureEnvironment}</p>}
    <div className="project-diagram">{project.architecture.map((name, i) => {
      const Icon = icons[i];
      return <div className="project-stage" key={name}><button type="button" aria-pressed={node === i} onClick={() => setNode(i)}><Icon size={24}/><span>{name}</span></button>{i < 2 && <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5H100"/><path className="project-flow" d="M0 5H100"/></svg>}</div>;
    })}</div>
    {project.routes && (
      <div className="gateway-routes">
        {project.routes.map((target, index) => (
          <button key={target.path} type="button" aria-pressed={route === target} onClick={() => setNode(3 + index)}>
            <code>{target.path}</code>
            <span>→ {target.service}</span>
            {target.database && <span>→ PostgreSQL 16 · base {target.database}</span>}
          </button>
        ))}
      </div>
    )}
    {project.apiMailService && (
      <div className="project-mail-branch">
        <button type="button" aria-label={project.apiMailService + " — service email relié à l’API"} aria-pressed={mailSelected} onClick={() => setNode(3)}>
          <Mail size={20}/>{project.apiMailService}
        </button>
      </div>
    )}
    <p aria-live="polite"><strong>{route?.service ?? (mailSelected ? project.apiMailService : project.architecture[node])}</strong> · {route?.detail ?? (mailSelected ? "Emails de développement" : roles[node])}{project.status === "in-progress" && " · En développement"}</p>
  </div>;
}

function Gallery({project}: {project: Project}) {
  const [frame, setFrame] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const images = project.screenshots ?? [];
  if (!images.length) return null;
  const image = <img src={images[frame]} loading="lazy" alt={project.title + " — capture " + (frame + 1)}/>;
  const controls = <div className="project-gallery-controls">
    {images.length > 1 && <button aria-label="Capture précédente" onClick={() => setFrame((frame + images.length - 1) % images.length)}><ChevronLeft size={16}/></button>}
    <span aria-live="polite">{frame + 1} / {images.length}</span>
    {images.length > 1 && <button aria-label="Capture suivante" onClick={() => setFrame((frame + 1) % images.length)}><ChevronRight size={16}/></button>}
  </div>;
  return <div className="project-gallery"><div className="project-gallery-bar"><h3>Captures d’écran</h3>{controls}</div><button className="project-preview" aria-label="Agrandir la capture" onClick={() => dialog.current?.showModal()}>{image}<Maximize2 size={16}/></button>
    <dialog ref={dialog} aria-label={"Captures de " + project.title} onClick={e => {if(e.target === dialog.current) dialog.current?.close()}}><header><strong>{project.title}</strong><button aria-label="Fermer la galerie" onClick={() => dialog.current?.close()}><X size={20}/></button></header>{image}{controls}</dialog>
  </div>;
}

function ProjectNotes({title, items}: {title: string; items: string[]}) {
  return <section>
    <h3>{title}</h3>
    <ul className="project-features">{items.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
  </section>;
}

function TechList({tools}: {tools: string[]}) {
  return <div className="project-tech">{tools.map(tool => <span key={tool}><Blocks size={14}/>{tool}</span>)}</div>;
}

export default function ProjectDetails({project}: {project: Project}) {
  return <article className="project-detail" key={project.id}>
    <header className="project-heading"><span className="project-symbol"><Folder size={28}/></span><div><small>{project.category}</small><h2>{project.title}</h2></div></header>
    <div className="project-content">
      {project.status && (
        <div className="project-metadata">
          <span className={'project-status ' + project.status}>{project.status === "completed" ? "Terminé" : "En cours"}</span>
        </div>
      )}
      {project.showOverview && <><p>{project.description}</p><TechList tools={project.tags}/></>}
      {project.info && <p className="project-meta-line">{project.info}</p>}
      <p>{project.pitch ?? project.description}</p>
      {project.context && (
        <section><h3>Contexte</h3><p>{project.context}</p></section>
      )}
      {project.approach && (
        <section><h3>Démarche</h3><p>{project.approach}</p></section>
      )}
      {project.role && (
        <section>
          <h3>Mon rôle</h3>
          <p>{project.role.summary}</p>
          {project.role.contributions && <ul className="project-features">{project.role.contributions.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>}
        </section>
      )}
      {project.architecture && (
        <section>
          <h3><Network size={17}/> Architecture {project.status === "in-progress" && "en développement"}</h3>
          <Architecture project={project}/>
        </section>
      )}
      {(project.stack?.length || !project.showOverview) && <section>
        <h3><Layers size={17}/> Technologies</h3>
        {project.stack?.length ? project.stack.map(group => (
          <div className="stack-group" key={group.category}>
            <h4>{group.category}</h4>
            <TechList tools={group.tools}/>
            {group.detail && <p>{group.detail}</p>}
          </div>
        )) : <TechList tools={project.tags}/>}
      </section>}
      {!!project.features?.length && (
        <section>
          <h3><FileCode2 size={17}/> {project.featuresTitle ?? "Fonctionnalités"}</h3>
          <ul className="project-features">{project.features.map(feature => <li key={feature}><Check size={16}/>{feature}</li>)}</ul>
        </section>
      )}
      {project.skillsLearned && <ProjectNotes title="Compétences développées" items={project.skillsLearned}/>}
      {project.security && <ProjectNotes title="Sécurité" items={project.security}/>}
      {project.results && <ProjectNotes title="Résultats" items={project.results}/>}
      {project.challenge && (
        <section><h3>Difficulté rencontrée</h3><p>{project.challenge}</p></section>
      )}
      {project.takeaway && (
        <section><h3>Ce que j’en retiens</h3><p>{project.takeaway}</p></section>
      )}
      <Gallery project={project}/>
    </div>
    {(project.github || project.link) && <footer className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/>Code source</a>}{project.link && <a href={project.link} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Démo</a>}</footer>}
  </article>;
}
