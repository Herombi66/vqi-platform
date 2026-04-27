import { useState } from "react";
import { A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, GRN, BLUE } from "../constants";
import { RESOURCES_LIST } from "../constants";
import { Card, CardHd, CardBody, Btn, Badge } from "../components";

export default function ResourcesView({ onModal }) {
  const [resFilter, setResFilter] = useState("all");

  const cats = [
    { id:"all",      label:"All Resources (14)" },
    { id:"sop",      label:"Clinical SOPs (4)"  },
    { id:"jobaid",   label:"Job Aids (3)"        },
    { id:"training", label:"Training (3)"        },
    { id:"qi",       label:"QI Tools (4)"        },
  ];

  const filtered = resFilter==="all" ? RESOURCES_LIST : RESOURCES_LIST.filter(r=>r.cat===resFilter);

  const mentorShared = [
    { icon:"📋", name:"PDSA Worksheet",               note:'"Please complete for ANC project"'  },
    { icon:"📌", name:"HIV Index Testing Job Aid",     note:'"Use this for your counsellors"'    },
    { icon:"🧪", name:"TB Screening Checklist — Hausa",note:'"Share with your 4 CHPs"'           },
  ];

  const recordings = [
    { title:"Your Mentor Session — 18 Mar",             meta:"Virtual · 52 min · Recorded" },
    { title:"HIV Linkage Best Practices — State Forum",  meta:"Mar 2025 · 45 min"           },
    { title:"QI Orientation — New Focal Persons",        meta:"Feb 2025 · 35 min"           },
  ];

  return (
    <div className="enter">
      {/* Category Filters */}
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:18 }}>
        {cats.map(c=>{
          const on = resFilter===c.id;
          return (
            <button key={c.id} onClick={()=>setResFilter(c.id)}
              style={{ padding:"6px 14px", borderRadius:20, fontSize:11.5, fontWeight:800, cursor:"pointer", border:`2px solid ${on?A:BRD}`, color:on?A:MUT, background:on?AB:WH, fontFamily:"'Nunito',sans-serif", transition:"all .15s" }}>
              {c.label}
            </button>
          );
        })}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 260px", gap:16 }}>
        {/* Resource List */}
        <div>
          {filtered.map((r,i)=>(
            <div key={i}
              style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:12, padding:14, display:"flex", gap:12, alignItems:"flex-start", marginBottom:9, cursor:"pointer", transition:"all .15s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=AD;e.currentTarget.style.boxShadow=`0 2px 10px rgba(217,119,6,.08)`;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=BRD;e.currentTarget.style.boxShadow="none";}}
            >
              <div style={{ width:40, height:40, borderRadius:10, background:`rgba(217,119,6,.1)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{r.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12.5, fontWeight:800, color:TXT, lineHeight:1.35, marginBottom:3 }}>{r.name}</div>
                <div style={{ fontSize:11, color:MUT, fontWeight:600 }}>{r.meta}</div>
                <div style={{ marginTop:7 }}><Badge color={MUT} bg="#f3f4f6" small>{r.area}</Badge></div>
              </div>
              <button style={{ fontSize:10.5, fontWeight:800, padding:"5px 12px", background:AB, border:`2px solid ${AD}`, borderRadius:8, color:A, cursor:"pointer", fontFamily:"'Nunito',sans-serif", flexShrink:0 }}>↓ Download</button>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Shared by Your Mentor" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {mentorShared.map((s,i)=>(
                <div key={i} style={{ display:"flex", gap:8, padding:"8px 0", borderBottom:`1.5px solid ${BRD2}`, cursor:"pointer" }}>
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
                <div key={i} style={{ display:"flex", gap:8, alignItems:"center", padding:"8px 0", borderBottom:`1.5px solid ${BRD2}`, cursor:"pointer" }}>
                  <div style={{ width:40, height:30, background:AB, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>🎬</div>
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
                { col:A,    icon:"📞", title:"Contact Your Mentor", sub:"Sule Garba · +234 803 xxx xxxx", action:()=>onModal("contact") },
                { col:BLUE, icon:"🆘", title:"State QI Hotline",    sub:"Mon–Fri 8am–5pm WAT"            },
                { col:GRN,  icon:"💬", title:"Ask the Peer Forum",  sub:"150 facilities across the state", action:()=>{} },
              ].map((c,i)=>(
                <div key={i} onClick={c.action}
                  style={{ background:`${c.col}0d`, border:`2px solid ${c.col}33`, borderRadius:10, padding:"10px 12px", marginBottom:8, cursor:"pointer", transition:"all .15s" }}
                  onMouseEnter={e=>e.currentTarget.style.background=`${c.col}1a`}
                  onMouseLeave={e=>e.currentTarget.style.background=`${c.col}0d`}
                >
                  <div style={{ fontSize:12.5, fontWeight:800, color:TXT, marginBottom:3 }}>{c.icon} {c.title}</div>
                  <div style={{ fontSize:11.5, color:MUT, fontWeight:600 }}>{c.sub}</div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
