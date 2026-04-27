import { useState } from "react";
import { TEAL, AMBER, RED, BLUE, PURPLE, G, WH, MUT, BRD, BRD2, TXT } from "../constants";
import { PDSA_PROJECTS } from "../constants";
import { ss, Card, CardHd, CardBody, Btn, Badge, PdsaSteps } from "../components";

export default function PDSAView({ onModal }) {
  const [phaseFilter, setPhaseFilter] = useState("all");
  const phaseLabels  = ["Plan","Do","Study","Act"];
  const phaseBgCol   = [AMBER, TEAL, BLUE, PURPLE];
  const areaCol      = { MNCH:PURPLE, HIV:TEAL, TB:BLUE, Malaria:AMBER };
  const filtered     = phaseFilter==="all" ? PDSA_PROJECTS : PDSA_PROJECTS.filter(p=>phaseLabels[p.phase]===phaseFilter);
  const phaseCounts  = [0,1,2,3].map(i=>PDSA_PROJECTS.filter(p=>p.phase===i).length);

  return (
    <div className="enter">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {phaseLabels.map((l,i)=>(
          <div key={l} style={{ ...ss.card, marginBottom:0, padding:"12px", textAlign:"center" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:phaseBgCol[i] }}>{phaseCounts[i]}</div>
            <div style={{ fontSize:10.5, color:MUT, marginTop:4, fontWeight:700 }}>{l} Phase</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
        {["All (8)",...phaseLabels.map((l,i)=>`${l} (${phaseCounts[i]})`)].map((label,i)=>{
          const val = i===0 ? "all" : phaseLabels[i-1];
          const isOn = phaseFilter===val;
          return (
            <button key={label} onClick={()=>setPhaseFilter(val)} style={{ padding:"6px 14px", borderRadius:20, fontSize:11.5, fontWeight:700, cursor:"pointer", border:`1.5px solid ${isOn?TEAL:BRD}`, color: isOn?G:MUT, background: isOn?`${TEAL}18`:WH, fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .15s" }}>
              {label}
            </button>
          );
        })}
        <div style={{ marginLeft:"auto" }}><Btn primary small onClick={()=>onModal("newPdsa")}>+ Register Project</Btn></div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }}>
        {filtered.map((p,i)=>{
          const col = areaCol[p.area];
          const hasResult = !["Still in implementation","Starting data collection","Planning stage"].some(s=>p.result.includes(s.split(" ")[0]));
          return (
            <div key={i} style={{ ...ss.card, marginBottom:0, padding:15, cursor:"pointer", transition:"all .15s" }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${TEAL}50`; e.currentTarget.style.boxShadow=`0 2px 10px rgba(19,53,36,.07)`; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor=BRD; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <Badge color={col} bg={`${col}20`} small>{p.area}</Badge>
                <Badge color={phaseBgCol[p.phase]} bg={`${phaseBgCol[p.phase]}18`} small>{phaseLabels[p.phase]} Phase</Badge>
              </div>
              <div style={{ fontSize:13, fontWeight:800, color:TXT, marginBottom:3, lineHeight:1.35 }}>{p.title}</div>
              <div style={{ fontSize:11, color:MUT, marginBottom:9 }}>{p.fac}</div>
              <PdsaSteps phase={p.phase} />
              <div style={{ marginTop:10, background:`${TEAL}0d`, border:`1px solid ${TEAL}33`, borderRadius:7, padding:"8px 10px" }}>
                <div style={{ fontSize:9.5, fontWeight:800, color:G, textTransform:"uppercase", letterSpacing:".08em", marginBottom:3 }}>Change Idea</div>
                <div style={{ fontSize:12, color:"#555", lineHeight:1.45 }}>{p.idea}</div>
              </div>
              {hasResult && (
                <div style={{ marginTop:9, background:"#f0fdf4", border:`1px solid #86efac`, borderRadius:7, padding:"7px 10px", fontSize:11.5, color:G, fontWeight:800 }}>
                  📈 {p.result}
                </div>
              )}
              <div style={{ display:"flex", gap:6, marginTop:10 }}>
                <Btn small onClick={e=>{e.stopPropagation();onModal("logSession");}}>Log Update</Btn>
                <Btn small onClick={e=>{e.stopPropagation();onModal("shareIdea");}}>Share Idea</Btn>
              </div>
            </div>
          );
        })}
      </div>

      <Card>
        <CardHd title="Change Ideas — Documented in Dukku LGA" sub="Innovations tested and ready to share" actions={<Btn small onClick={()=>onModal("shareIdea")}>Share to State</Btn>} />
        <CardBody>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {PDSA_PROJECTS.filter(p=>p.phase>=2 && !["Still","Starting","Planning"].some(s=>p.result.startsWith(s))).map((p,i)=>(
              <div key={i} style={{ background:"#f0fdf4", border:`1.5px solid #86efac`, borderRadius:10, padding:14 }}>
                <div style={{ fontSize:10, fontWeight:800, color:G, textTransform:"uppercase", letterSpacing:".08em", marginBottom:5 }}>{p.area} · {p.fac}</div>
                <div style={{ fontSize:12.5, fontWeight:800, color:TXT, marginBottom:7, lineHeight:1.35 }}>{p.title}</div>
                <div style={{ fontSize:11.5, color:"#555", lineHeight:1.45, marginBottom:9 }}>{p.idea}</div>
                <div style={{ background:TEAL, color:WH, fontSize:11, fontWeight:800, padding:"5px 10px", borderRadius:7, marginBottom:9, display:"inline-block" }}>📈 {p.result}</div>
                <br/>
                <Btn small onClick={()=>onModal("shareIdea")}>Share to State →</Btn>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
