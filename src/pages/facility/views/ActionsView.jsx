import { A, AB2, BG, WH, BRD, BRD2, TXT, MUT, GRN, RED } from "../constants";
import { ACTIONS, MENTOR_SESSIONS } from "../constants";
import { Card, CardHd, CardBody, Badge, ApRow } from "../components";

export default function ActionsView({ onModal }) {
  const overdue = ACTIONS.filter(a=>a.status==="overdue");
  const inprog  = ACTIONS.filter(a=>a.status==="inprog");
  const done    = ACTIONS.filter(a=>a.status==="done");

  const SectionHead = ({ label, color, count }) => (
    <div style={{ display:"flex", alignItems:"center", gap:8, margin:"0 0 10px", fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:800, color, textTransform:"uppercase", letterSpacing:".1em" }}>
      {label} <Badge color={color} bg={`${color}1a`} small>{count}</Badge>
      <span style={{ flex:1, height:1.5, background:`${color}33`, display:"block" }} />
    </div>
  );

  return (
    <div className="enter">
      {/* Summary Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["4",RED,"Overdue"],["5",A,"In Progress"],["11",GRN,"Completed"],["73%",TXT,"Completion Rate"]].map(([v,c,l])=>(
          <div key={l} style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:10, padding:14, textAlign:"center" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10.5, color:MUT, marginTop:5, fontWeight:800 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>
          <SectionHead label="⚠ Overdue" color={RED} count={overdue.length} />
          {overdue.map((a,i)=><ApRow key={i} action={a} />)}
          <div style={{ marginTop:18 }}>
            <SectionHead label="◐ In Progress" color={A} count={inprog.length} />
            {inprog.map((a,i)=><ApRow key={i} action={a} />)}
          </div>
        </div>
        <div>
          <SectionHead label="✓ Completed" color={GRN} count={done.length} />
          {done.map((a,i)=><ApRow key={i} action={a} />)}

          <Card style={{ marginTop:16 }}>
            <CardHd title="From Mentorship Sessions" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {MENTOR_SESSIONS.map((s,i)=>(
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 0", borderBottom:`1.5px solid ${BRD2}` }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:800, color:TXT }}>{s.mentor} · {s.date}</div>
                    <div style={{ fontSize:11, color:MUT, marginTop:1, fontWeight:600 }}>{s.mode} · {s.actions} actions agreed</div>
                  </div>
                  <Badge color={s.active?A:GRN} bg={s.active?AB2:"#dcfce7"} small>{s.active?"Active":"Done"}</Badge>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
