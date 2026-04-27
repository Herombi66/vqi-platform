import { AlertTriangle } from "lucide-react";
import { TEAL, AMBER, RED, BLUE } from "../constants";
import { FACILITIES, PDSA_PROJECTS, ALL_ACTIONS, SESSION_LIST } from "../constants";
import { Card, CardHd, CardBody, Btn, Badge, KpiRow, PdsaSteps, ApRow } from "../components";

export default function DashboardView({ onNav, onModal }) {
  const overdue  = ALL_ACTIONS.filter(a=>a.status==="overdue");
  const pdsaMini = PDSA_PROJECTS.slice(0,4);
  const timeline = [
    { dot:TEAL,  head:"Logged session — Dukku PHC (Virtual)",      sub:"PDSA review & ANC data · 4 action plans agreed",  time:"18 Mar 2025" },
    { dot:TEAL,  head:"Logged session — Bage PHC (Onsite)",         sub:"TB case finding RCA coaching",                    time:"16 Mar 2025" },
    { dot:AMBER, head:"Action plan updated — Gwio-Kura HC",         sub:"SMS reminder system tested — partial success",    time:"15 Mar 2025" },
    { dot:RED,   head:"RR Flag received — Kalam PHC",               sub:"ARV supply concern — responded within 1h",        time:"14 Mar 2025" },
    { dot:BLUE,  head:"Peer session joined — State HIV Showcase",   sub:"Shared Dukku index testing idea with all LGAs",   time:"10 Mar 2025" },
    { dot:TEAL,  head:"Action completed — Dukku GH",               sub:"HIV testing register updated to MoH 2025 format", time:"08 Mar 2025" },
  ];

  return (
    <div className="enter">
      {/* Alert */}
      <div style={{ background:"#fffbeb", border:`1.5px solid #fde68a`, borderRadius:11, padding:"12px 16px", marginBottom:18, fontSize:12.5, fontWeight:600, display:"flex", gap:10, alignItems:"flex-start", color:"#a16207" }}>
        <AlertTriangle size={16} style={{ flexShrink:0, marginTop:1 }} />
        <div><strong>2 facilities behind target</strong> — Kalam PHC and Bima PHC require urgent follow-up. 6 action plans are overdue. <span onClick={()=>onNav("actions")} style={{ cursor:"pointer", fontWeight:800, textDecoration:"underline" }}>View Action Plans →</span></div>
      </div>

      <KpiRow items={[
        { label:"On Track",            value:"11", accent:TEAL,  sub:"of 16 facilities (69%)", good:true  },
        { label:"Watch List",          value:"3",  accent:AMBER, sub:"need extra attention"               },
        { label:"Behind Target",       value:"2",  accent:RED,   sub:"urgent follow-up needed", bad:true  },
        { label:"Sessions This Month", value:"14", accent:BLUE,  sub:"8 virtual · 6 onsite"               },
      ]} />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        {/* Facility quick status */}
        <Card>
          <CardHd title="Facility Status — Quick View" sub="Performance vs state targets" actions={<Btn small onClick={()=>onNav("facilities")}>View all →</Btn>} />
          <CardBody>
            {FACILITIES.slice(0,8).map(f => {
              const cfg = { ok:[TEAL,"On Track"], watch:[AMBER,"Watch"], behind:[RED,"Behind"] }[f.status];
              return (
                <div key={f.name} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:`1.5px solid #f0ece2` }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:cfg[0], flexShrink:0 }} />
                  <div style={{ fontSize:12.5, fontWeight:700, color:"#0f2416", flex:1 }}>{f.name}</div>
                  <div style={{ width:80 }}>
                    <div style={{ height:5, background:"#f0ece2", borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${f.composite}%`, background:cfg[0] }} />
                    </div>
                    <div style={{ fontSize:11, fontWeight:800, color:cfg[0], textAlign:"right", marginTop:2 }}>{f.composite}%</div>
                  </div>
                  <Badge color={cfg[0]} bg={`${cfg[0]}18`} small>{cfg[1]}</Badge>
                </div>
              );
            })}
          </CardBody>
        </Card>

        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Upcoming Sessions" sub="This week & next" actions={<Btn small onClick={()=>onNav("calendar")}>Calendar →</Btn>} />
            <CardBody>
              {SESSION_LIST.slice(-3).map((s,i) => {
                const typeCol = { virtual:BLUE, onsite:TEAL, peer:AMBER }[s.type];
                return (
                  <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:`1.5px solid #f0ece2`, alignItems:"flex-start" }}>
                    <div style={{ background:`${typeCol}18`, border:`1px solid ${typeCol}33`, borderRadius:8, padding:"6px 10px", textAlign:"center", minWidth:44, flexShrink:0 }}>
                      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:typeCol, lineHeight:1 }}>{s.day}</div>
                      <div style={{ fontSize:9, fontWeight:700, color:"#999", textTransform:"uppercase" }}>{s.mon}</div>
                    </div>
                    <div>
                      <div style={{ fontSize:12.5, fontWeight:700, color:"#0f2416" }}>{s.title}</div>
                      <div style={{ fontSize:11, color:"#999", marginTop:2 }}>{s.detail}</div>
                      <Badge color={typeCol} bg={`${typeCol}18`} small style={{ marginTop:5 }}>{s.type.charAt(0).toUpperCase()+s.type.slice(1)}</Badge>
                    </div>
                  </div>
                );
              })}
            </CardBody>
          </Card>
          <Card>
            <CardHd title="Overdue Actions" sub="Agreed plans not yet completed" actions={<Badge color={RED} bg={`${RED}18`}>6 overdue</Badge>} />
            <CardBody>
              {overdue.slice(0,3).map((a,i) => <ApRow key={i} action={a} />)}
              <div style={{ textAlign:"center", paddingTop:8 }}>
                <Btn small onClick={()=>onNav("actions")}>View all →</Btn>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card>
          <CardHd title="PDSA Cycles — Active" sub="8 ongoing projects in Dukku LGA" actions={<Btn small onClick={()=>onNav("pdsa")}>View all →</Btn>} />
          <CardBody>
            {pdsaMini.map((p,i) => (
              <div key={i} style={{ padding:"9px 0", borderBottom:`1.5px solid #f0ece2` }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:13, fontWeight:800, color:"#0f2416" }}>{p.title}</span>
                  <Badge color={[AMBER,TEAL,BLUE,"#a78bfa"][p.phase]} bg={`${[AMBER,TEAL,BLUE,"#a78bfa"][p.phase]}18`} small>{["Plan","Do","Study","Act"][p.phase]}</Badge>
                </div>
                <div style={{ fontSize:11, color:"#999", marginBottom:7 }}>{p.fac}</div>
                <PdsaSteps phase={p.phase} small />
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHd title="Recent Activity" sub="Last 7 days" />
          <CardBody>
            <div style={{ position:"relative", paddingLeft:22 }}>
              <div style={{ position:"absolute", left:8, top:0, bottom:0, width:1.5, background:"#f0ece2", borderRadius:1 }} />
              {timeline.map((e,i) => (
                <div key={i} style={{ position:"relative", marginBottom:14 }}>
                  <div style={{ position:"absolute", left:-17, top:4, width:10, height:10, borderRadius:"50%", background:e.dot, border:`2.5px solid ${e.dot}` }} />
                  <div style={{ fontSize:13, fontWeight:800, color:"#0f2416", marginBottom:2 }}>{e.head}</div>
                  <div style={{ fontSize:11.5, color:"#999" }}>{e.sub}</div>
                  <div style={{ fontSize:10.5, color:"#ccc", marginTop:2, fontWeight:600 }}>{e.time}</div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
