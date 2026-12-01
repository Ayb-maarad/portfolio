import { LayoutDashboard, UserRound, Blocks, BriefcaseBusiness, Mail, Braces, Monitor, Server, Database, Workflow, Network, ShieldCheck, Wrench, ChartNoAxesCombined } from "lucide-react";

export const sections = [
  {id:"overview", label:"Vue d’ensemble", icon:LayoutDashboard},
  {id:"about", label:"À propos", icon:UserRound},
  {id:"skills", label:"Compétences", icon:Blocks},
  {id:"experience", label:"Expérience", icon:BriefcaseBusiness},
  {id:"contact", label:"Contact", icon:Mail},
];
export const domains = [
  {name:"Génie logiciel", icon:Braces, description:"Développement d’applications web et mobiles, de la conception à la mise en production.", stack:["React.js","NestJS","PostgreSQL","Docker"]},
  {name:"Frontend", icon:Monitor, description:"Interfaces web et mobiles et gestion de l’état applicatif.", stack:["React.js","React Native","Redux","Tailwind CSS"]},
  {name:"Backend", icon:Server, description:"Services applicatifs, authentification et développement d’API REST.", stack:["NestJS","Spring Boot","Express.js","JWT"]},
  {name:"Bases de données", icon:Database, description:"Stockage des données applicatives pour le suivi du temps et des budgets.", stack:["PostgreSQL", "MongoDB"]},
  {name:"DevOps", icon:Workflow, description:"Conteneurisation et automatisation des pipelines de livraison.", stack:["Docker","CI/CD"]},
  {name:"Infrastructure & Réseaux", icon:Network, description:"Virtualisation, interconnexion de sites et administration réseau.", stack:["Proxmox VE","Linux & Bash","Réseaux informatiques","VPN site-to-site"]},
  {name:"Cybersécurité", icon:ShieldCheck, description:"Sécurisation des accès et des communications entre sites.", stack:["Outils de sécurité (Nmap, Metasploit…)","Développement sécurisé (OWASP Top 10)","Notions en cryptographie","Wireshark"]},
];
export const skills = [
  {name:"Langages",icon:Braces,items:["JavaScript","Java","Python","HTML/CSS"]},
  ...domains.slice(1).filter(d=>d.stack.length).map(d=>({name:d.name,icon:d.icon,items:d.stack})),
  {name:"Outils & méthodologies",icon:Wrench,items:["Git","GitHub","VS Code","Figma","AGILE","Cycle en V","UML/SysML"]},
  {name:"Analyse",icon:ChartNoAxesCombined,items:["Statistiques","Analyse de données"]},
];
export const github = "https://github.com/Ayb-maarad";

export const experiences = [
  {
    role: "Stage développeur full stack",
    employer: "ARTEM5", location: "Paris", period: "Juin à septembre 2026",
    description: "Développement et amélioration de l’application web et mobile Socializus.",
    missions: [
      "Correction de bugs sur les versions web (React) et mobile (React Native) de l’application.",
      "Développement de nouvelles fonctionnalités, du front à l’API NestJS, avec leur documentation technique.",
      "Participation au diagnostic d’incidents techniques avec l’équipe.",
    ],
    technologies: ["React", "React Native", "Redux", "NestJS","MongoDB"],
  },
  {
    role: "Ingénieur qualité",
    employer: "FORVIA", location: "Maroc", period: "Février à août 2025",
    description: "Développement d’outils d’analyse de données de production, automatisation des rapports et création de visualisations de données.",
  },
  {
    role: "Stage de fin d’études (5ᵉ année)",
    employer: "OCP", location: "Maroc", period: "Février à juin 2024",
    description: "Conduite à distance des bulldozers D11T de Caterpillar.",
    missions: [
      "Analyse fonctionnelle de la conduite à distance du bulldozer D11T.",
      "Modélisation du système en SysML pour relier ses composants et ses protocoles de communication (CAN et J1939) aux exigences et aux contraintes.",
      "Conception d’une interface de simulation de la conduite à distance avec Node-RED et C++.",
      "Rédaction du cahier des charges général pour la mise en œuvre de la solution sur le terrain.",
    ],
  },
  {
    role: "Stage ingénieur de fin d’année (4ᵉ année)",
    employer: "ONEE", location: "Maroc", period: "Juillet à septembre 2023",
    description: "Suivi des consommations d’eau et d’électricité.",
    missions: [
      "Étude de la mise en place d’un compteur intelligent basé sur un ESP32 pour suivre les consommations d’eau et d’électricité.",
      "Conception d’une interface JavaFX pour afficher les relevés et les enregistrer dans une base de données MySQL.",
    ],
  },
  {
    role: "Stage d’initiation",
    employer: "Facility and Property Management (FPM)", location: "Maroc", period: "Juillet à août 2022",
    description: "Maintenance multitechnique des machines électriques et services associés aux bâtiments et à leurs occupants.",
  },
];
