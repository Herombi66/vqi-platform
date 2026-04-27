import { useState } from "react";
import { TEAL, BLUE, G, MUT, BRD, BRD2, WH, TXT } from "../constants";
import { RESOURCES } from "../constants";
import { ss, Card, CardHd, CardBody, Btn, Badge } from "../components";

export default function ResourcesView({ onModal }) {
  const [resFilter, setResFilter] = useState("all");
  const cats      = ["all","sop","qi","jobaid","training","case"];
  const catLabels = { all:"All (12)", sop:"SOPs (3)", qi:"QI Tools (4)", jobaid:"Job Aids (3)", training:"Training (3)", case:"Case Studies (1)" };
  const filtered  = resFilter==="all" ? RESOURCES : RESOURCES.filter(r=>r.cat===resFilter);

  const mentorShared = [
    { icon:"📋", name:"PDSA Worksheet",               note:'Shared with note: "Please complete for ANC project"' },
    { icon:"📌", name:"HIV Index Testing Job Aid",     note:'Shared: "Use this for your counsellors"'            },
    { icon:"🧪", name:"TB Screening Checklist — Hausa",note:'Shared: "Share with your 4 CHPs"'                   },
  ];
  const recordings = [
    { title:"Your Mentor Session — 18 Mar",             meta:"Virtual · 52 min · Recorded" },
    { title:"HIV Linkage Best Practices — State Forum",  meta:"Mar 2025 · 45 min"           },
    { title:"QI Orientation — New Focal Persons",        meta:"Feb 2025 · 35 min"           },
  ];

  return (
    <div className="enter">
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
        {cats.map(c=>{
          const on = resFilter===c;
          return (
            <button key={c} onClick={()=>setResFilter(c)} style={{ padding:"6px 14px", borderRadius:20, fontSize:11.5, fontWeight:700, cursor:"pointer", border:`1.5px solid ${on?TEAL:BRD}`, color:on?G:MUT, background:on?`${TEAL}18`:WH, fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .15s" }}>
              {catLabels[c]}
            </button>
          );
        })}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 260px", gap:16 }}>
        <div>
          {filtered.map((r,i)=>(
            <div key={i} style={{ ...ss.card, marginBottom:9, padding:14, display:"flex", gap:12, alignItems:"flex-start", cursor:"pointer", transition:"all .15s" }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${TEAL}50`; e.currentTarget.style.boxShadow=`0 2px 8px rgba(19,53,36,.07)`; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor=BRD; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ width:40, height:40, borderRadius:10, background:`${TEAL}14`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{r.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12.5, fontWeight:800, color:TXT, lineHeight:1.35, marginBottom:3 }}>{r.name}</div>
                <div style={{ fontSize:11, color:MUT, fontWeight:600 }}>{r.meta} · {r.dl} downloads</div>
                <div style={{ marginTop:7 }}><Badge color={MUT} bg="#f3f4f6" small>{r.area}</Badge></div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:5, flexShrink:0 }}>
                <Btn small>↓ Download</Btn>
                <Btn small onClick={()=>onModal("shareResource")}>Share</Btn>
              </div>
            </div>
          ))}
        </div>
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Shared by Your Mentor" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {mentorShared.map((s,i)=>(
                <div key={i} style={{ display:"flex", gap:8, padding:"8px 0", borderBottom:`1px solid ${BRD2}`, cursor:"pointer" }}>
                  <span style={{ fontSize:18 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize:12.5, fontWeight:800, color:TXT }}>{s.name}</div>
                    <div style={{ fontSize:11, color:MUT, fontWeight:600, marginTop:2 }}>{s.note}</div>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Session Recordings" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {recordings.map((r,i)=>(
                <div key={i} style={{ display:"flex", gap:8, alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${BRD2}`, cursor:"pointer" }}>
                  <div style={{ width:40, height:30, background:`${TEAL}14`, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>🎬</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, fontWeight:800, color:TXT }}>{r.title}</div>
                    <div style={{ fontSize:10.5, color:MUT, fontWeight:600 }}>{r.meta}</div>
                  </div>
                  <Btn small>▷</Btn>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card>
            <CardHd title="Quick Reference" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {[
                [G,   "📞 Contact Your Mentor",  "Sule Garba · +234 803 xxx xxxx"],
                [BLUE,"🆘 State QI Hotline",      "Mon–Fri 8am–5pm WAT"           ],
                [TEAL,"💬 Ask the Peer Forum",    "150 facilities across the state"],
              ].map(([c,title,sub],i)=>(
                <div key={i} style={{ background:`${c}0d`, border:`1.5px solid ${c}30`, borderRadius:10, padding:"10px 12px", marginBottom:8, cursor:"pointer" }}>
                  <div style={{ fontSize:12.5, fontWeight:800, color:TXT, marginBottom:3 }}>{title}</div>
                  <div style={{ fontSize:11.5, color:MUT, fontWeight:600 }}>{sub}</div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
