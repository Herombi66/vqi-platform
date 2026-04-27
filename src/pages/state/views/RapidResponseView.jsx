import { T, RR_FLAGS } from "../constants";
import { Card, CardHeader, CardBody, Btn, Badge, ProgBar } from "../components";

export default function RapidResponseView({ openModal }) {
  const priorityConfig = {
    urgent:  [T.red,   "#fee2e2",          "Urgent"],
    medium:  [T.amber, "rgba(217,119,6,0.1)","Medium"],
    routine: [T.teal,  T.tealBg,            "Routine"],
  };

  return (
    <div className="page-enter">
      <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        {[["5",T.red,"Urgent · <2 hrs"],["7",T.amber,"Medium · 24 hrs"],["5","rgba(15,23,42,.5)","Routine · 3 days"],["43",T.teal,"Resolved this month"]].map(([v,c,l]) => (
          <div key={l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:9, padding:14, textAlign:"center" }}>
            <div className="syne" style={{ fontSize:24, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10, color:T.dim, marginTop:5 }}>{l}</div>
          </div>
        ))}
      </div>
      <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>
          {["urgent","medium","routine"].map(level => (
            <div key={level}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:700, color:priorityConfig[level][0], textTransform:"uppercase", letterSpacing:".1em", margin:"0 0 10px", display:"flex", alignItems:"center", gap:8 }}>
                ● {priorityConfig[level][2]} — {level==="urgent" ? "Response within 2 hours" : level==="medium" ? "Response within 24 hours" : "Response within 3 days"}
                <span style={{ flex:1, height:1, background:`${priorityConfig[level][0]}33` }} />
              </div>
              {RR_FLAGS[level].map((f,i) => (
                <div key={i} onClick={() => openModal("respond")} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:9, padding:"13px 14px", marginBottom:9, display:"flex", gap:11, cursor:"pointer", transition:"border-color .15s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor=T.border2}
                  onMouseLeave={e => e.currentTarget.style.borderColor=T.border}
                >
                  <div style={{ width:4, borderRadius:2, alignSelf:"stretch", flexShrink:0, background:priorityConfig[level][0] }} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:T.text, marginBottom:3 }}>{f.title}</div>
                    <div style={{ fontSize:11.5, color:T.dim, marginBottom:7 }}>{f.fac} · {f.lga} LGA · {f.cat} · {f.time}</div>
                    <div style={{ fontSize:12, color:T.muted, lineHeight:1.5 }}>{f.body}</div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:6, flexShrink:0 }}>
                    <Badge color={priorityConfig[level][0]} bg={priorityConfig[level][1]}>{priorityConfig[level][2]}</Badge>
                    <Btn small primary onClick={e => { e.stopPropagation(); openModal("respond"); }}>Respond →</Btn>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div>
          <Card style={{ marginBottom:16 }}>
            <CardHeader title="Resolution Activity" sub="Last 30 days" />
            <CardBody>
              {[["Supply Chain",72,T.teal],["Clinical Protocol",88,T.teal],["Equipment",60,T.amber],["QI Process",94,T.teal]].map(([l,v,c]) => (
                <ProgBar key={l} label={l} val={v} target={100} color={c} />
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:14, borderTop:`1px solid ${T.border}`, paddingTop:14 }}>
                {[["4.2h","Avg response time",T.teal],["91%","Resolution rate",T.teal]].map(([v,l,c]) => (
                  <div key={l} style={{ background:"rgba(0,0,0,.03)", borderRadius:9, padding:14, textAlign:"center" }}>
                    <div className="syne" style={{ fontSize:20, fontWeight:800, color:c }}>{v}</div>
                    <div style={{ fontSize:10.5, color:T.dim, marginTop:4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
