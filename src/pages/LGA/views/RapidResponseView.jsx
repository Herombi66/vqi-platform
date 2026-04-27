import { Flag, CheckCircle } from "lucide-react";
import { TEAL, AMBER, RED, BLUE, G, MUT, BRD2, WH, BRD } from "../constants";
import { RR_FLAGS, RR_RESOLVED } from "../constants";
import { ss, Card, CardHd, CardBody, Btn, Badge, ProgBar } from "../components";

export default function RapidResponseView({ onModal }) {
  const priCfg = { urgent:[RED,"Urgent"], medium:[AMBER,"Medium"], routine:[TEAL,"Routine"] };

  return (
    <div className="enter">
      <div style={{ background:"#fef2f2", border:`1.5px solid #fecaca`, borderRadius:11, padding:"12px 16px", marginBottom:18, fontSize:12.5, fontWeight:600, display:"flex", gap:10, color:RED }}>
        <Flag size={16} style={{ flexShrink:0, marginTop:1 }} />
        <div><strong>Kalam PHC</strong> raised an urgent flag 2 hours ago regarding ARV supply. Immediate response required.</div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        {[["1",RED,"Urgent · <2 hrs"],["1",AMBER,"Medium · 24 hrs"],["1",TEAL,"Routine"],["11",BLUE,"Resolved this month"]].map(([v,c,l])=>(
          <div key={l} style={{ ...ss.card, marginBottom:0, padding:14, textAlign:"center" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10, color:MUT, marginTop:5, fontWeight:700 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:800, color:RED, textTransform:"uppercase", letterSpacing:".1em", marginBottom:10 }}>Open Flags</div>
          {RR_FLAGS.map((f,i)=>{
            const [col,label] = priCfg[f.pri];
            return (
              <div key={i} style={{ ...ss.card, marginBottom:10, padding:"13px 14px", display:"flex", gap:11, cursor:"pointer", transition:"all .15s" }}
                onMouseEnter={e=>e.currentTarget.style.boxShadow="0 2px 10px rgba(0,0,0,.07)"}
                onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}
                onClick={()=>onModal("respond")}
              >
                <div style={{ width:4, borderRadius:2, alignSelf:"stretch", flexShrink:0, background:col }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:800, color:"#0f2416", marginBottom:3 }}>{f.title}</div>
                  <div style={{ fontSize:11.5, color:MUT, marginBottom:7 }}>
                    {f.fac} · <Badge color={col} bg={`${col}18`} small>{label}</Badge> · {f.cat} · {f.time}
                  </div>
                  <div style={{ fontSize:12, color:"#666", lineHeight:1.5 }}>{f.body}</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6, flexShrink:0 }}>
                  <Btn small primary onClick={e=>{e.stopPropagation();onModal("respond");}}>Respond →</Btn>
                  <Btn small onClick={e=>{e.stopPropagation();onModal("escalate");}}>Escalate</Btn>
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Resolution History" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {[["Supply Chain",72,TEAL],["Clinical Protocol",91,TEAL],["Equipment",60,AMBER],["QI Process",95,TEAL]].map(([l,v,c])=>(
                <ProgBar key={l} label={l} val={v} target={100} col={c} />
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:14, borderTop:`1.5px solid ${BRD2}`, paddingTop:14 }}>
                {[["3.8h","Avg response",TEAL],["94%","Resolution rate",TEAL]].map(([v,l,c])=>(
                  <div key={l} style={{ background:"#f0ede4", border:`1.5px solid ${BRD2}`, borderRadius:9, padding:14, textAlign:"center" }}>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, color:c }}>{v}</div>
                    <div style={{ fontSize:10.5, color:MUT, marginTop:4, fontWeight:700 }}>{l}</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHd title="Recently Resolved" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {RR_RESOLVED.map((r,i)=>(
                <div key={i} style={{ display:"flex", gap:8, padding:"8px 0", borderBottom:`1px solid ${BRD2}`, alignItems:"flex-start" }}>
                  <CheckCircle size={15} color={TEAL} style={{ flexShrink:0, marginTop:2 }} />
                  <div>
                    <div style={{ fontSize:12, fontWeight:700, color:"#0f2416" }}>{r.fac} — {r.title}</div>
                    <div style={{ fontSize:11, color:MUT, marginTop:2 }}>{r.res}</div>
                    <div style={{ fontSize:10.5, color:TEAL, marginTop:2, fontWeight:700 }}>Resolved {r.date}</div>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
