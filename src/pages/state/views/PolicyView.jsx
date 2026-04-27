import { useState } from "react";
import { T, DOCS } from "../constants";
import { Card, CardHeader, CardBody, Badge, Btn, MfSelect } from "../components";

export default function PolicyView({ openModal }) {
  const [filter, setFilter] = useState("all");
  const categories = ["all","sop","qi","jobaid","training","case"];
  const catLabels  = { all:"All (12)", sop:"Clinical SOPs (3)", qi:"QI Guidelines (3)", jobaid:"Job Aids (3)", training:"Training (2)", case:"Case Studies (1)" };
  const filtered   = filter === "all" ? DOCS : DOCS.filter(d => d.cat === filter);

  return (
    <div className="page-enter">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:16 }}>
        <div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
            <input placeholder="🔍  Search documents…" style={{ background:T.surface, border:`1px solid ${T.border2}`, color:T.muted, fontSize:12.5, padding:"7px 12px", borderRadius:7, fontFamily:"'DM Sans',sans-serif", outline:"none", width:230 }} />
            <MfSelect><option>All Disease Areas</option><option>HIV</option><option>TB</option><option>MNCH</option><option>Malaria</option></MfSelect>
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{ padding:"6px 14px", borderRadius:20, fontSize:11.5, fontWeight:600, cursor:"pointer", border:`1px solid ${filter===c ? T.tealBd : T.border}`, color:filter===c ? T.teal : T.dim, background:filter===c ? T.tealBg : "transparent", fontFamily:"'DM Sans',sans-serif", transition:"all .15s" }}>
                {catLabels[c]}
              </button>
            ))}
          </div>
          {filtered.map(d => (
            <div key={d.name} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:10, padding:14, display:"flex", gap:12, alignItems:"flex-start", marginBottom:9, cursor:"pointer", transition:"all .15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor=T.tealBd}
              onMouseLeave={e => e.currentTarget.style.borderColor=T.border}
            >
              <div style={{ width:40, height:40, borderRadius:9, background:T.tealBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{d.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600, color:T.text, marginBottom:3, lineHeight:1.35 }}>{d.name}</div>
                <div style={{ fontSize:11, color:T.dim }}>{d.meta} · {d.downloads} downloads</div>
                <div style={{ display:"flex", gap:5, marginTop:7 }}><Badge color={T.dim} bg="rgba(0,0,0,.06)">{d.area}</Badge></div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:5, flexShrink:0 }}>
                <Btn small>↓ Download</Btn>
                <Btn small>Share</Btn>
              </div>
            </div>
          ))}
        </div>
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHeader title="Repository Stats" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                {[[24,"Total docs"],["2,340","Total downloads"],[16,"Recordings"],[8,"Uploaded this month"]].map(([num,label]) => (
                  <div key={label} style={{ background:"rgba(0,0,0,.03)", borderRadius:9, padding:14, textAlign:"center" }}>
                    <div className="syne" style={{ fontSize:24, fontWeight:800, color:T.text, lineHeight:1 }}>{num}</div>
                    <div style={{ fontSize:10.5, color:T.dim, marginTop:5 }}>{label}</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
          <Card style={{ marginBottom:14 }}>
            <CardHeader title="Most Downloaded" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {[...DOCS].sort((a,b) => b.downloads - a.downloads).slice(0,5).map(d => (
                <div key={d.name} style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 0", borderBottom:`1px solid ${T.border}` }}>
                  <span style={{ fontSize:16 }}>{d.icon}</span>
                  <div style={{ flex:1 }}><div style={{ fontSize:12, fontWeight:600, color:T.muted, lineHeight:1.3 }}>{d.name.substring(0,32)}…</div></div>
                  <span style={{ fontSize:11, fontWeight:700, color:T.teal, minWidth:36 }}>{d.downloads}</span>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Recent Activity" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {[["📄","ANC Protocol 2025 uploaded","2h ago"],["↓","QI Guide downloaded 4×","3h ago"],["📋","PDSA Sheet shared to Dukku","Yesterday"],["🎬","HIV recording: 3 new views","2 days ago"]].map(([icon,text,time],i) => (
                <div key={i} style={{ display:"flex", gap:8, fontSize:11.5, color:T.dim, padding:"7px 0", borderBottom:`1px solid ${T.border}` }}>
                  <span style={{ color:T.teal, minWidth:16 }}>{icon}</span>
                  <span style={{ flex:1 }}>{text}</span>
                  <span style={{ color:T.dim, whiteSpace:"nowrap" }}>{time}</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
