import { Clock3, Wallet, RadioTower, Network, Route } from "lucide-react";

const symbols = [Clock3,Wallet,RadioTower,Network,Route];
const colors = ["#579fff","#36c8b6","#b99bfb","#63b8ff","#e6b56b"];
export default function ProjectArt({index}:{index:number}) {
  const Icon = symbols[index % symbols.length];
  return <div className="project-art" style={{color:colors[index%colors.length]}}>
    <svg viewBox="0 0 220 100" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".28">
        <path d="m-20 82 75-43 24 14m55-4 32-18 70 41M0 70l45-26m99 8 48 28 31-18M34 97l45-26m50-2 48 28m-37-69 25-15 16 9"/>
        <circle cx="45" cy="44" r="2"/><circle cx="181" cy="22" r="2"/><circle cx="34" cy="97" r="2"/>
      </g>
      {[69,62,55].map((y,i)=><g key={y} stroke="currentColor" strokeWidth={i===2?1.4:.75}>
        <path d={`M69 ${y}l41-23 41 23v4l-41 24-41-24Z`} fill="#0c1729"/><path d={`m69 ${y} 41 23 41-23m-41 23v4`} fill="none"/>
      </g>)}
      <path d="m85 41 25-14 25 14-25 15Z" fill="currentColor" opacity=".15"/>
      <g transform="matrix(1 -.35 0 1 94 28)"><Icon width="34" height="34" strokeWidth="1.6" fill="#111d30"/></g>
    </svg>
  </div>
}
