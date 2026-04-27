import { T, PEER_SESSIONS, INNOVATIONS } from "../constants";
import { Card, CardHeader, CardBody, Badge, Btn } from "../components";

export default function PeerSessionsView({ openModal }) {
  return (
    <div className="page-enter">
      <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        {[["22",T.teal,"Sessions This Quarter","↑ 4 from last"],["134",T.amber,"Facilities Participated","of 147 active"],["47",T.blue,"Innovations Shared","↑ 18 this quarter"],["16",T.purple,"Session Recordings","in library"]].map(([v,c,l,s]) => (
          <div key={l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:16, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:c }} />
            <div style={{ fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".1em", marginBottom:7 }}>{l}</div>
            <div className="syne" style={{ fontSize:28, fontWeight:800, color:T.text, lineHeight:1, marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:10.5, color:T.dim }}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".1em", marginBottom:12 }}>Upcoming Sessions</div>
          {PEER_SESSIONS.map((s,i) => (
            <div key={i} onClick={() => openModal("scheduleSession")} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:16, marginBottom:10, display:"flex", gap:14, cursor:"pointer", transition:"border-color .15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor=T.tealBd}
              onMouseLeave={e => e.currentTarget.style.borderColor=T.border}
            >
              <div style={{ background:T.tealBg, border:`1px solid ${T.tealBd}`, borderRadius:9, padding:"9px 13px", textAlign:"center", minWidth:52, flexShrink:0 }}>
                <div className="syne" style={{ fontSize:22, fontWeight:800, color:T.teal, lineHeight:1 }}>{s.day}</div>
                <div style={{ fontSize:9, fontWeight:700, color:T.dim, textTransform:"uppercase" }}>{s.mon}</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13.5, fontWeight:600, color:T.text, marginBottom:4 }}>{s.title}</div>
                <div style={{ fontSize:12, color:T.dim, marginBottom:8 }}>{s.detail}</div>
                <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                  <Badge color={T.dim} bg="rgba(0,0,0,.06)">{s.type}</Badge>
                  {s.status==="open"        && <Btn small primary onClick={e => e.stopPropagation()}>Join →</Btn>}
                  {s.status==="registering" && <Badge color={T.amber} bg="rgba(217,119,6,0.1)">Registering</Badge>}
                  {s.status==="upcoming"    && <Badge color={T.dim} bg="rgba(0,0,0,.06)">Upcoming</Badge>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".1em", marginBottom:12 }}>Recordings & Materials</div>
          {[
            ["Q4 2024 Billiri LGA Peer Review",              "15 Mar 2025 · 11 facilities · 1h 20min"],
            ["RMNCH Innovation Showcase — Feb 2025",          "28 Feb 2025 · State-wide · 3 presentations"],
            ["HIV Linkage Best Practices Forum",              "20 Feb 2025 · 8 LGAs · 45 min"],
            ["TB Community Screening Deep-dive",             "15 Jan 2025 · Nafada, Funakaye, Balanga"],
            ["ANC Dropout Strategies — State Level",          "10 Jan 2025 · All LGAs · 1h 05min"],
          ].map(([title,meta]) => (
            <div key={title} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:14, display:"flex", gap:12, alignItems:"center", marginBottom:8, cursor:"pointer", transition:"border-color .15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor=T.tealBd}
              onMouseLeave={e => e.currentTarget.style.borderColor=T.border}
            >
              <div style={{ width:50, height:38, background:T.tealBg, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>🎬</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:T.text }}>{title}</div>
                <div style={{ fontSize:11, color:T.dim, marginTop:2 }}>{meta}</div>
              </div>
              <div style={{ display:"flex", gap:5 }}><Btn small>▷ Watch</Btn><Btn small>↓ Slides</Btn></div>
            </div>
          ))}
        </div>
      </div>
      <Card style={{ marginTop:16 }}>
        <CardHeader title="Innovation & Change Ideas — Shared by Facilities" sub="Ideas that can be replicated across the state" actions={<Btn small>View All (47)</Btn>} />
        <CardBody>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {INNOVATIONS.map((p,i) => (
              <div key={i} style={{ background:"rgba(0,0,0,.03)", border:`1px solid ${T.border}`, borderRadius:10, padding:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                  <div style={{ width:30, height:30, borderRadius:"50%", background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:800, color:"#fff", flexShrink:0 }}>{p.av}</div>
                  <div style={{ fontSize:11, color:T.dim, flex:1 }}>{p.fac}</div>
                  <div style={{ background:T.tealBg, color:T.teal, fontSize:9.5, fontWeight:700, padding:"2px 8px", borderRadius:8 }}>{p.result}</div>
                </div>
                <div style={{ fontSize:12.5, fontWeight:600, color:T.text, lineHeight:1.4, marginBottom:8 }}>{p.title}</div>
                <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:8 }}>{p.tags.map(t => <Badge key={t} color={T.dim} bg="rgba(0,0,0,.06)">{t}</Badge>)}</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:11, color:T.amber }}>♥ {p.likes} facilities</span>
                  <Btn small>Replicate</Btn>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
