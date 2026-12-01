import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Blocks, ChevronRight, CircuitBoard, CodeXml, CreditCard, FolderCode, Github, Layers3, Mail, MapPin, Maximize2, Minimize2, Minus, Menu, Network, PanelRight, Phone, X } from "lucide-react";
import Ecosystem from "@/components/Ecosystem";
import ProjectDetails, { projects } from "@/components/ProjectsSection";
import { domains, experiences, github, sections, skills } from "@/data/workspace";
import "@/App.css";

const intro = "Étudiant en Master 2 Architecte des systèmes d’informations et développeur web & mobile.";
const descriptions: Record<string,ReactNode> = {
  overview: <strong>Étudiant en MSc2 Architecture des Systèmes d’Information à Epitech Lille, je recherche une alternance ou un stage en développement logiciel.<br/>Je suis disponible immédiatement.</strong>,
  about:"Mon profil et les domaines qui orientent mon parcours.",
  skills:"Technologies, outils et méthodes utilisés dans mes projets.",
  projets:"Parcourez les réalisations et inspectez leur architecture.",
  experience:"Mon parcours professionnel.",
  contact:"Échangeons autour d’un projet, d’un stage ou d’une alternance.",
};

function locationState() {
  const [key, id] = window.location.hash.slice(1).split("/");
  return {section:key === "projets" ? "overview" : sections.some(s=>s.id===key)?key:"overview", project:projects.find(p=>p.id===id)};
}

function Heading({icon:Icon, children, end}:{icon:typeof Network, children:ReactNode, end?:ReactNode}){
  return <header className="panel-head"><Icon size={17}/><h2>{children}</h2>{end && <div className="end">{end}</div>}</header>
}
function Badges({items}:{items:string[]}) {
  return <div className="badges">{items.map(x=><span key={x}>{x}</span>)}</div>
}
export default function Index(){
  const [{section},setLocation]=useState(locationState);
  const [menu,setMenu]=useState(false);
  const [selected,setSelected]=useState(() => locationState().project?.id);
  const [panelSize, setPanelSize] = useState<"normal" | "large">("normal");
  useEffect(()=>{
    const sync=()=>{
      const next = locationState();
      setLocation(next);
      if (next.section === "overview") setSelected(next.project?.id);
      setPanelSize("normal");
      setMenu(false);
      window.scrollTo(0,0);
    };
    window.addEventListener("hashchange",sync);return ()=>window.removeEventListener("hashchange",sync)
  },[]);
  useEffect(()=>{document.title=sections.find(s=>s.id===section)!.label+" | Ayoub Maarad"},[section]);
  const active=sections.find(s=>s.id===section)!;
  const inspectedProject=projects.find(p=>p.id===selected);
  function selectProject(id: string) {
    setSelected(id);
    setPanelSize("normal");
    window.history.replaceState(null, "", "#overview/" + id);
  }
  function hideProject() {
    setSelected(undefined);
    setPanelSize("normal");
    window.history.replaceState(null, "", "#overview");
    requestAnimationFrame(() => document.getElementById("map-project-" + selected)?.focus());
  }
  const layoutMode = inspectedProject ? panelSize : "map";
  const selectedPanel = inspectedProject && <section className="panel" aria-live="polite"><Heading icon={CircuitBoard}>Projet sélectionné</Heading><div key={inspectedProject.id} className="pad project-summary"><div className="node-type"><span><FolderCode size={19}/></span><small>{inspectedProject.category}</small></div><h3>{inspectedProject.title}</h3><p>{section === "overview" ? inspectedProject.description.split(/(?<=\.)\s+/, 1)[0] : inspectedProject.description}</p><Badges items={inspectedProject.tags}/><a className="text-link project-open" href={"#projets/"+inspectedProject.id}>Ouvrir la fiche projet <ChevronRight size={14}/></a></div></section>;
  return <div className="app-shell"><a href="#workspace" className="skip" onClick={e=>{e.preventDefault();document.getElementById("workspace")?.focus()}}>Aller au contenu</a>
    <header className="topbar">
      <button className="mobile-menu" aria-expanded={menu} aria-controls="explorer" aria-label="Navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <a className="identity" href="#overview"><div><strong>AYOUB MAARAD</strong><small>Ingénieur | Développeur web & mobile</small></div></a>
      <div className="top-actions"><a className="github" href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/><span>GitHub</span><ArrowUpRight size={12}/></a></div>
    </header>
    <div className="app-layout">
      <aside id="explorer" className={"sidebar "+(menu?"mobile-open":"")}>
        <div className="sidebar-title"><span className="micro">Explorateur</span><PanelRight size={14}/></div>
        <nav aria-label="Sections du portfolio">{sections.map(s=><a key={s.id} aria-current={s.id===section?"page":undefined} href={"#"+s.id} onClick={()=>setMenu(false)}><s.icon size={16}/>{s.label}{s.id==="projets"&&<small>{String(projects.length).padStart(2,"0")}</small>}</a>)}</nav>
        <div className="side-foot"><span className="micro"><i/> Disponibilité</span><b>Recherche de stage ou d’alternance</b><small>Dès maintenant</small></div>
      </aside>
      <main id="workspace" className={section === "overview" ? "overview" : undefined} tabIndex={-1}>
        <div className="page-title"><h1 className={section === "overview" ? "sr-only" : undefined}>{active.label}</h1><p>{descriptions[section]}</p></div>
        <article className="content" data-panel-size={section === "overview" ? layoutMode : undefined} key={section}>
          {section==="overview"&&<MotionConfig reducedMotion="user" transition={{ layout: { duration: 0.45, ease: "easeInOut" } }}>
            <motion.section layout layoutDependency={layoutMode} className="panel"><Heading icon={Network} end={<span className="map-status"><i/> Interactif</span>}>Carte des projets</Heading>
            <Ecosystem selected={selected} onSelect={selectProject}/><div className="map-footer"><span><span className="legend-core"/> Portfolio</span><span><span className="legend-domain"/> Projet</span><b>{projects.length} projets</b></div></motion.section>
            {inspectedProject && <motion.section layout layoutDependency={layoutMode} className="panel project-window" aria-label="Projet sélectionné">
              <Heading icon={CircuitBoard} end={<div className="window-actions">
                <button type="button" aria-label="Masquer la fiche" title="Masquer la fiche" onClick={hideProject}><Minus size={16}/></button>
                <button type="button" aria-label={panelSize === "large" ? "Rétablir la vue partagée" : "Agrandir la fiche"} title={panelSize === "large" ? "Rétablir la vue partagée" : "Agrandir"} onClick={() => setPanelSize(panelSize === "large" ? "normal" : "large")}>
                  {panelSize === "large" ? <Minimize2 size={16}/> : <Maximize2 size={16}/>}
                </button>
              </div>}>Projet sélectionné</Heading>
              <div className="project-window-body project-summary" key={selected} tabIndex={0} aria-label={"Fiche " + inspectedProject.title}>
                <ProjectDetails project={inspectedProject}/>
              </div>
            </motion.section>}
          </MotionConfig>}
          {section==="about"&&<><section className="panel"><Heading icon={CodeXml}>Ayoub Maarad</Heading><div className="pad"><p>{intro}</p><p>Je recherche un stage ou une alternance et suis disponible dès maintenant.</p><Badges items={domains.slice(1).map(d=>d.name)}/></div></section>{selectedPanel}</>}
          {section==="skills"&&<section className="panel"><Heading icon={Blocks}>Répertoire technique</Heading>{skills.map(s=><div key={s.name} className="skill-row"><s.icon size={20}/><div><h3>{s.name}</h3><Badges items={s.items}/></div></div>)}</section>}
          {section==="experience" && (
            <section className="panel">
              <Heading icon={Layers3}>Expériences professionnelles</Heading>
              <ol>
                {experiences.map(entry => (
                  <li className="timeline" key={entry.employer}>
                    <small>{entry.period}</small>
                    <h3>{entry.role}</h3>
                    <div>{entry.employer} · {entry.location}</div>
                    <p>{entry.description}</p>
                    {entry.missions && (
                      <ul className="experience-missions">
                        {entry.missions.map(mission => <li key={mission}>{mission}</li>)}
                      </ul>
                    )}
                    {entry.technologies && <Badges items={entry.technologies}/>}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {section==="contact"&&<section className="panel"><Heading icon={Mail}>Coordonnées</Heading><div className="link-list contact-list">
            <a href="mailto:ayoub.maarad@epitech.eu"><Mail/>ayoub.maarad@epitech.eu<ArrowUpRight/></a>
            <a href="tel:+33688726595"><Phone/>+33 6 88 72 65 95<ChevronRight/></a><a href={github}><Github/>GitHub · @Ayb-maarad<ArrowUpRight/></a><div><MapPin/>39 rue de l’ouest, Roubaix</div><div><CreditCard/>Permis B</div></div></section>}
        </article>
      </main>
    </div></div>
}
