import { useEffect, useId, useRef, useState } from "react";
import { Clock3, Wallet, RadioTower, Network, ShieldCheck } from "lucide-react";
import ProjectPreview from "./ProjectPreview";
import "./Ecosystem.css";

import { projects } from "./ProjectsSection";

const positions = [
  { icon: Clock3, color: "#69c8fb", position: [160,65], narrow: [83,72] },
  { icon: Wallet, color: "#63d8c4", position: [595,65], narrow: [274,72] },
  { icon: RadioTower, color: "#a9a4ef", position: [125,218], narrow: [79,293] },
  { icon: Network, color: "#e4b371", position: [610,218], narrow: [277,293] },
  { icon: ShieldCheck, color: "#f2a1a1", position: [380,291], narrow: [180,367] },
];
const nodes = projects.map((project, index) => ({ ...positions[index], project }));

function labelLines(title: string) {
  const lines: string[] = [];
  for (const word of title.split(" ")) {
    const last = lines.length - 1;
    if (last >= 0 && lines[last].length + word.length < 16) lines[last] += " " + word;
    else lines.push(word);
  }
  return lines;
}

function ServerCore() {
  return (
    <g strokeLinejoin="round">
      <path d="M-81 9 0-31 81 9 0 49Z" fill="#0e2039" stroke="#3269ad" strokeDasharray="3 3" />
      <path d="M-73 7 0-28 73 7 0 43Z" fill="#142b4c" stroke="#4a88e3" />
      <path d="M-73 7 0 43 73 7v5L0 48-73 12Z" fill="#16345b" stroke="#346eb8" />
      {[0, -17, -34].map((offset, index) => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <path d="M-61-10 0-40 61-10 0 20Z" fill={index === 2 ? "#377ef6" : "#294d88"} stroke="#79adff" />
          <path d="M-61-10 0 20v12L-61 2Z" fill="#153e79" stroke="#71a4fb" />
          <path d="M0 20 61-10V2L0 32Z" fill="#102e5c" stroke="#5592eb" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${12 + i * 5} ${20 - (12 + i * 5) / 2}v5`} stroke="#5794ef" strokeWidth="1.5" />
          ))}
          <path d="m-53-1 4 2m5 2 4 2" stroke="#86d6ff" strokeWidth="2.5" />
          <path d="m-29 11 17 8" stroke="#3978bf" strokeWidth="2" />
        </g>
      ))}
      <path d="m-48-44 48-23 48 23L0-20Z" fill="#2563d7" stroke="#8dbdff" />
      <g transform="matrix(1 .48 -1 .48 0 -45)" fill="none" stroke="#e5f2ff" strokeWidth="3" strokeLinecap="square">
        <path d="m-9-6-7 6 7 6m18-12 7 6-7 6M3-9-3 9" />
      </g>
    </g>
  );
}

export default function Ecosystem({ selected, onSelect }: { selected: string | undefined; onSelect: (name: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width < 550));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  const [width, height] = narrow ? [360, 428] : [760, 354];
  const cx = width / 2;
  const cy = narrow ? 209 : 181;
  const activate = (project: typeof projects[number]) => ({
    id: "map-project-" + project.id, role: "button", tabIndex: 0, "aria-label": project.title, "aria-pressed": selected === project.id,
    onClick: () => onSelect(project.id),
    onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect(project.id);
      }
    },
  });

  return (
    <div className="eco-canvas" ref={container}>
      <svg viewBox={`0 0 ${width} ${height}`} aria-label="Carte interactive des projets" role="group">
        <defs>
          <pattern id={id + "grid"} width="46" height="23" patternUnits="userSpaceOnUse">
            <path d="M0 0 46 23M46 0 0 23" fill="none" stroke="#6685b5" strokeOpacity=".12" strokeWidth=".7" />
          </pattern>
          <radialGradient id={id + "aura"}>
            <stop stopColor="#255ccc" stopOpacity=".25" />
            <stop offset="1" stopColor="#18305b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={width} height={height} fill={`url(#${id}grid)`} />
        <ellipse cx={cx} cy={cy} rx={narrow ? 155 : 280} ry="130" fill={`url(#${id}aura)`} />
        {nodes.map(({ project, color, position, narrow: compact }) => {
          const [x, y] = narrow ? compact : position;
          const direction = Math.sign(x - cx);
          const bendX = cx + direction * Math.min(Math.abs(x - cx) * .62, 106);
          const bendY = cy + Math.sign(y - cy) * Math.abs(bendX - cx) * .5;
          const path = `M${cx} ${cy} L${bendX} ${bendY} L${x} ${y + 6}`;
          return <g key={project.id} fill="none">
            <path d={path} stroke={selected === project.id ? color : "#4977bd"} strokeWidth={selected === project.id ? 2 : 1.2} />
            <path d={path} className="eco-packet" stroke={color} pathLength="100" strokeDasharray="2 98" />
          </g>;
        })}
        {nodes.map(({ project, icon: Icon, color, position, narrow: compact }) => {
          const [x, y] = narrow ? compact : position;
          return <ProjectPreview key={project.id} project={project}><g {...activate(project)} className="eco-node" transform={`translate(${x} ${y})`} style={{ color }}>
            <rect x="-52" y="-26" width="104" height="80" fill="transparent" />
            <path d="m-30 7 30-14 30 14v6L0 28-30 13Z" fill="#111f32" stroke="currentColor" strokeOpacity=".55" />
            <path className="eco-top" d="M-30 7 0-8 30 7 0 22Z" fill="#182b44" stroke="currentColor" />
            <path d="m-23 8 6 3m3 2 3 1" stroke="currentColor" opacity=".7"/>
            <Icon x="-15" y="-23" width="30" height="30" strokeWidth={1.6} fill="#142136" />
            <text y="47" className="eco-name">{labelLines(project.title).map((line, i) => <tspan key={i} x="0" dy={i ? 15 : 0}>{line}</tspan>)}</text>
          </g></ProjectPreview>;
        })}
        <g aria-hidden="true" className="eco-core" transform={`translate(${cx} ${cy})`}>
          <rect x="-85" y="-79" width="170" height="152" fill="transparent" />
          <g transform={narrow ? "scale(.78)" : undefined}><ServerCore /></g>
          <g transform={`translate(0 ${narrow ? 51 : 62})`}>
            <rect x="-67" y="-12" width="134" height="25" fill="#152b50" stroke="#4883db" />
            <text y="5" className="eco-name">Mes projets</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
