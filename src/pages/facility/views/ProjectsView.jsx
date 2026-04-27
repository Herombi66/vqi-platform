import { useState } from "react";
import { A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, GRN, RED, BLUE } from "../constants";
import { PROJECTS, WIZ_STEPS } from "../constants";
import { Card, CardHd, CardBody, Btn, Badge, PdsaSteps } from "../components";

export default function ProjectsView({ onModal }) {
  const [activeProj, setActiveProj] = useState(0);
  const [wizStep, setWizStep]       = useState(2);
  const [wizAnswers, setWizAnswers] = useState({});

  const p = PROJECTS[activeProj];
  const phaseNames  = ["Plan","Do","Study","Act"];
  const phaseBadges = [
    { color:A,    bg:AB2 },
    { color:GRN,  bg:"#dcfce7" },
    { color:BLUE, bg:"#dbeafe" },
  ];

  return (
    <div className="enter">
      {/* Project Tabs */}
      <div style={{ display:"flex", gap:4, background:BG, borderRadius:11, padding:4, marginBottom:20 }}>
        {PROJECTS.map((proj,i)=>(
          <button key={i} onClick={()=>setActiveProj(i)}
            style={{ flex:1, padding:"9px 10px", borderRadius:8, fontSize:12, fontWeight:800, cursor:"pointer", color:activeProj===i?A:DIM, background:activeProj===i?WH:"none", border:"none", fontFamily:"'Nunito',sans-serif", transition:"all .18s", boxShadow:activeProj===i?"0 1px 4px rgba(0,0,0,.1)":"none", textAlign:"center" }}>
            {proj.title.split(" — ")[0].split(" ").slice(0,3).join(" ")}
          </button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {/* Project Detail */}
        <div>
          <Card>
            <CardHd
              title={p.title}
              sub={`${p.area} · Dukku PHC`}
              actions={<Badge color={phaseBadges[activeProj]?.color||A} bg={phaseBadges[activeProj]?.bg||AB2} small>{phaseNames[p.phase]} Phase</Badge>}
            />
            <CardBody>
              <div style={{ marginBottom:14 }}><PdsaSteps phase={p.phase} /></div>

              <div style={{ background:BG, borderRadius:9, padding:12, marginBottom:10 }}>
                <div style={{ fontSize:9.5, fontWeight:900, color:MUT, textTransform:"uppercase", letterSpacing:".08em", marginBottom:5 }}>Problem Statement</div>
                <div style={{ fontSize:12.5, color:"#555", fontWeight:600, lineHeight:1.55 }}>{p.problem}</div>
              </div>

              <div style={{ background:AB2, border:`1.5px solid ${AD}`, borderRadius:9, padding:12, marginBottom:10 }}>
                <div style={{ fontSize:9.5, fontWeight:900, color:"#a16207", textTransform:"uppercase", letterSpacing:".08em", marginBottom:6 }}>Root Causes Identified</div>
                {p.rootCauses.map((rc,i)=><div key={i} style={{ fontSize:12, color:"#555", fontWeight:600, lineHeight:1.5, marginBottom:4 }}>• {rc}</div>)}
              </div>

              <div style={{ background:"#f0fdf4", border:`2px solid #86efac`, borderRadius:9, padding:12, marginBottom:10 }}>
                <div style={{ fontSize:9.5, fontWeight:900, color:"#15803d", textTransform:"uppercase", letterSpacing:".08em", marginBottom:5 }}>Change Idea Being Tested</div>
                <div style={{ fontSize:12.5, color:TXT, fontWeight:700, lineHeight:1.55 }}>{p.changeIdea}</div>
              </div>

              <div style={{ fontSize:11.5, color:MUT, fontWeight:700 }}>👥 Team: {p.team}</div>

              <div style={{ display:"flex", gap:8, marginTop:14 }}>
                <Btn amber small onClick={()=>onModal("idea")}>Submit Change Idea</Btn>
                <Btn small onClick={()=>onModal("newProject")}>Log Update</Btn>
              </div>
            </CardBody>
          </Card>
        </div>

        <div>
          {/* Progress Chart */}
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Progress — Monthly Trend" sub={`From ${p.results[0].v}% to ${p.results[p.results.length-1].v}%`} noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:90, marginBottom:8 }}>
                {p.results.map((r,i)=>(
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                    <div style={{ fontSize:9, fontWeight:800, color:p.color }}>{r.v}%</div>
                    <div style={{ width:"100%", background:p.color, borderRadius:"3px 3px 0 0", height:Math.round(r.v*.8), opacity:.85 }} />
                    <div style={{ fontSize:8, color:MUT, textAlign:"center", fontWeight:700, lineHeight:1.2 }}>{r.m.split(" ")[0]}</div>
                  </div>
                ))}
              </div>
              <div style={{ background:"#f0fdf4", border:`1.5px solid #86efac`, borderRadius:8, padding:"7px 10px", fontSize:11.5, color:"#15803d", fontWeight:800, textAlign:"center" }}>
                📈 Improving trend · {p.results[0].v}% → {p.results[p.results.length-1].v}%
              </div>
            </CardBody>
          </Card>

          {/* Steps */}
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Implementation Steps" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {p.steps.map((s,i)=>(
                <div key={i} style={{ fontSize:12, fontWeight:700, color:s.done?GRN:s.active?A:DIM, marginBottom:7, lineHeight:1.4 }}>
                  <span style={{ fontWeight:900, marginRight:5 }}>{s.icon}</span>{s.text}
                </div>
              ))}
            </CardBody>
          </Card>

          {/* Lessons */}
          <Card>
            <CardHd title="Lessons Learned" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ fontSize:12.5, color:"#555", fontWeight:600, lineHeight:1.6, marginBottom:10 }}>{p.lessons}</div>
              <div style={{ background:AB, border:`2px solid ${AD}`, borderRadius:9, padding:10 }}>
                <div style={{ fontSize:9.5, fontWeight:900, color:"#a16207", textTransform:"uppercase", letterSpacing:".07em", marginBottom:4 }}>Next Steps</div>
                <div style={{ fontSize:12, color:"#555", fontWeight:600, lineHeight:1.5 }}>{p.nextSteps}</div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* PDSA Workspace */}
      <Card style={{ marginTop:0 }}>
        <CardHd
          title="PDSA Workspace — Log Your Progress"
          actions={
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <Badge color={A} bg={AB2} small>{WIZ_STEPS[wizStep].label} Phase</Badge>
              <span style={{ fontSize:11, color:MUT, fontWeight:700 }}>Step {wizStep+1} of {WIZ_STEPS.length}</span>
            </div>
          }
        />
        <CardBody>
          {/* Step tabs */}
          <div style={{ display:"flex", borderRadius:10, overflow:"hidden", border:`2px solid ${BRD2}`, marginBottom:16 }}>
            {WIZ_STEPS.map((s,i)=>(
              <div key={i} onClick={()=>setWizStep(i)} style={{ flex:1, padding:"9px 6px", textAlign:"center", fontSize:11, fontWeight:800, cursor:"pointer", background:i<wizStep?"#dcfce7":i===wizStep?A:BG, color:i<wizStep?"#15803d":i===wizStep?WH:DIM, borderRight:i<WIZ_STEPS.length-1?`2px solid ${BRD2}`:"none", transition:"all .18s" }}>
                {i<wizStep?`✓ ${s.label}`:s.label}
              </div>
            ))}
          </div>
          <div style={{ background:BG, borderRadius:12, padding:18 }}>
            <div style={{ fontSize:13.5, fontWeight:800, color:TXT, marginBottom:5, lineHeight:1.4 }}>{WIZ_STEPS[wizStep].q}</div>
            <div style={{ fontSize:11.5, color:MUT, fontWeight:600, marginBottom:12, lineHeight:1.5 }}>{WIZ_STEPS[wizStep].hint}</div>
            <textarea
              placeholder={WIZ_STEPS[wizStep].ph}
              value={wizAnswers[wizStep]||""}
              onChange={e=>setWizAnswers(prev=>({...prev,[wizStep]:e.target.value}))}
              rows={3}
              style={{ width:"100%", padding:"11px 13px", border:`2px solid ${BRD}`, borderRadius:10, fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:600, color:TXT, background:WH, resize:"vertical", outline:"none" }}
            />
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:12 }}>
              <div style={{ fontSize:11, color:MUT, fontWeight:700 }}>Active project: <strong style={{ color:A }}>ANC4+ Coverage Improvement</strong></div>
              <div style={{ display:"flex", gap:8 }}>
                <Btn small onClick={()=>setWizStep(Math.max(0,wizStep-1))}>← Back</Btn>
                <Btn amber small onClick={()=>setWizStep(Math.min(WIZ_STEPS.length-1,wizStep+1))}>Next →</Btn>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
