import { T, MENTOR_SESSIONS } from "../constants";
import { Card, CardHeader, CardBody, Badge, Btn, StatusBadge } from "../components";

export default function MentorshipView({ openModal }) {
  const modeColor = { "Virtual":T.blue, "Onsite":T.teal };

  return (
    <div className="page-enter">
      <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["38",T.teal,"Sessions This Month","14 virtual · 24 onsite"],["61",T.amber,"Facilities Mentored","of 147 active"],["151",T.blue,"Actions Agreed","↑ 84% completion"],["24",T.red,"Overdue Actions","need follow-up"]].map(([v,c,l,s]) => (
          <div key={l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:16, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:c }} />
            <div style={{ fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>{l}</div>
            <div className="syne" style={{ fontSize:28, fontWeight:800, color:T.text, lineHeight:1, marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:10.5, color:T.dim }}>{s}</div>
          </div>
        ))}
      </div>
      <Card style={{ marginBottom:16 }}>
        <CardHeader title="Session Log" sub="Most recent mentorship interactions" actions={<Btn small primary onClick={() => openModal("logSession")}>+ Log Session</Btn>} />
        <CardBody style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5, minWidth:700 }}>
            <thead>
              <tr>{["Facility","LGA","Mentor","Mode","Date","Focus","Actions","Status"].map(h => (
                <th key={h} style={{ padding:"0 0 10px", textAlign:"left", fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".08em", borderBottom:`1px solid ${T.border}`, paddingRight:16 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {MENTOR_SESSIONS.map((s,i) => (
                <tr key={i} style={{ cursor:"pointer" }} onMouseEnter={e => e.currentTarget.style.background="rgba(0,0,0,.02)"} onMouseLeave={e => e.currentTarget.style.background=""}>
                  <td style={{ padding:"10px 16px 10px 0", fontWeight:600, color:T.text }}>{s.fac}</td>
                  <td style={{ paddingRight:16, color:T.muted }}>{s.lga}</td>
                  <td style={{ paddingRight:16, color:T.muted }}>{s.mentor}</td>
                  <td style={{ paddingRight:16 }}><Badge color={modeColor[s.mode]||T.dim} bg={`${modeColor[s.mode]||T.dim}22`}>{s.mode}</Badge></td>
                  <td style={{ paddingRight:16, fontSize:11.5, color:T.dim }}>{s.date}</td>
                  <td style={{ paddingRight:16, color:T.muted }}>{s.focus}</td>
                  <td style={{ paddingRight:16, color:T.dim }}>{s.actions} agreed</td>
                  <td><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
      <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Card>
          <CardHeader title="LGA Mentor Coverage" sub="Sessions per mentor · March 2025" />
          <CardBody>
            {[["Fatima Mohammed",9,T.teal],["Sule Garba",7,"#6ee7b7"],["Ibrahim Bello",6,"#a7f3d0"],["Musa Adamu",5,T.amber],["Aisha Umar",4,T.blue],["Yusuf Baba",4,T.purple],["Ramatu Musa",3,T.blue]].map(([name,sessions,col]) => (
              <div key={name} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
                <span style={{ fontSize:12.5, color:T.muted, minWidth:140, fontWeight:500 }}>{name}</span>
                <div style={{ flex:1, height:5, background:"rgba(0,0,0,.07)", borderRadius:3 }}><div style={{ width:`${sessions/9*100}%`, height:"100%", background:col, borderRadius:3 }} /></div>
                <span style={{ fontSize:11.5, fontWeight:700, color:col, minWidth:70, textAlign:"right" }}>{sessions} sessions</span>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Action Plan Monitor" sub="Outstanding follow-up actions" actions={<Badge color={T.red}>24 overdue</Badge>} />
          <CardBody>
            {[
              { text:"Introduce SMS reminders for ANC clients", fac:"Dukku PHC", due:"20 Mar 2025", status:"overdue" },
              { text:"Train 2 CHPs on TB symptom screening", fac:"Kalam PHC", due:"25 Mar 2025", status:"soon" },
              { text:"Update HIV testing register to MoH 2025 format", fac:"Dukku GH", due:"01 Apr 2025", status:"ok" },
              { text:"Community sensitisation for immunisation defaulters", fac:"Tumu PHC", due:"28 Mar 2025", status:"soon" },
              { text:"Review cold chain temperature logs weekly", fac:"Waziri PHC", due:"18 Mar 2025", status:"overdue" },
              { text:"Document RCA for maternal death", fac:"Funakaye PHC", due:"03 Apr 2025", status:"ok" },
            ].map((a,i) => {
              const dueCol = a.status==="overdue" ? T.red : a.status==="soon" ? T.amber : T.teal;
              return (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"9px 0", borderBottom:`1px solid ${T.border}` }}>
                  <div style={{ width:18, height:18, borderRadius:5, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, marginTop:1, background:a.status==="overdue" ? "rgba(220,38,38,0.1)" : a.status==="ok" ? T.tealBg : "rgba(217,119,6,0.1)", border:`1.5px solid ${a.status==="overdue" ? T.red : a.status==="ok" ? T.teal : T.amber}`, color:dueCol }}>
                    {a.status==="overdue" ? "!" : a.status==="ok" ? "✓" : ""}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12.5, color:T.muted, lineHeight:1.4 }}>{a.text}</div>
                    <div style={{ fontSize:10.5, color:T.dim, marginTop:2 }}>{a.fac}</div>
                  </div>
                  <div style={{ fontSize:11, fontWeight:700, color:dueCol, whiteSpace:"nowrap" }}>{a.due}</div>
                </div>
              );
            })}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
