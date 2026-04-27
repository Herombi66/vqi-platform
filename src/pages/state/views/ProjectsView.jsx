import { T, PROJECTS } from "../constants";
import { Card, CardHeader, CardBody, Badge, Btn } from "../components";

export default function ProjectsView({ openModal }) {
  const areaColor   = { HIV:T.teal, TB:T.blue, MNCH:T.purple, Malaria:T.amber };
  const phaseNames  = ["Plan","Do","Study","Act"];
  const phaseBgColor    = ["rgba(217,119,6,0.1)","rgba(13,148,136,0.1)","rgba(37,99,235,0.1)","rgba(124,58,237,0.1)"];
  const phaseTextColor  = [T.amber, T.teal, T.blue, T.purple];

  return (
    <div className="page-enter">
      <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["18",T.amber,"Plan Phase"],["31",T.teal,"Do Phase"],["22",T.blue,"Study Phase"],["13",T.purple,"Act Phase"]].map(([v,c,l]) => (
          <div key={l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:9, padding:12, textAlign:"center" }}>
            <div className="syne" style={{ fontSize:22, fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:10.5, color:T.dim, marginTop:4 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
        {PROJECTS.map((p,i) => {
          const col = areaColor[p.area];
          return (
            <div key={i} onClick={() => openModal("project")} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:15, cursor:"pointer", transition:"all .15s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=T.tealBd; e.currentTarget.style.background=T.tealBg; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.background=T.surface; }}
            >
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <Badge color={col} bg={`${col}22`}>{p.area}</Badge>
                <Badge color={phaseTextColor[p.phase]} bg={phaseBgColor[p.phase]}>{phaseNames[p.phase]}</Badge>
              </div>
              <div style={{ fontSize:13, fontWeight:600, color:T.text, marginBottom:4, lineHeight:1.35 }}>{p.title}</div>
              <div style={{ fontSize:11, color:T.dim, marginBottom:10 }}>{p.fac} · {p.lga} LGA</div>
              <div style={{ background:T.tealBg, border:`1px solid ${T.tealBd}`, borderRadius:7, padding:"8px 10px", marginBottom:10 }}>
                <div style={{ fontSize:9.5, fontWeight:700, color:T.teal, textTransform:"uppercase", letterSpacing:".09em", marginBottom:3 }}>Change Idea</div>
                <div style={{ fontSize:12, color:T.muted, lineHeight:1.45 }}>{p.idea}</div>
              </div>
              <div style={{ display:"flex", gap:3 }}>
                {phaseNames.map((s,j) => (
                  <div key={s} style={{ flex:1, height:5, borderRadius:3, background:j < p.phase ? "#22c55e" : j === p.phase ? T.amber : "rgba(0,0,0,.05)" }} />
                ))}
              </div>
              <div style={{ display:"flex", gap:3, marginTop:4 }}>
                {phaseNames.map((s,j) => <div key={s} style={{ flex:1, fontSize:8.5, textAlign:"center", fontWeight:700, color:j < p.phase ? "#22c55e" : j === p.phase ? T.amber : "rgba(15,23,42,.2)" }}>{s}</div>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
