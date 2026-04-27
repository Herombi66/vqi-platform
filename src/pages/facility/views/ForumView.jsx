import { useState } from "react";
import { Star } from "lucide-react";
import { A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT } from "../constants";
import { FORUM_POSTS } from "../constants";
import { Alert, Badge } from "../components";

export default function ForumView({ onModal }) {
  const [forumFilter, setForumFilter] = useState("all");

  const chips = [
    { id:"all",    label:"All Posts"  },
    { id:"hiv",    label:"HIV"        },
    { id:"tb",     label:"TB"         },
    { id:"mnch",   label:"ANC / MNCH" },
    { id:"malaria",label:"Malaria"    },
    { id:"mine",   label:"My Posts"   },
  ];

  const filtered = forumFilter==="all" ? FORUM_POSTS
    : forumFilter==="mine" ? FORUM_POSTS.filter(p=>p.mine)
    : FORUM_POSTS.filter(p=>p.area===forumFilter);

  return (
    <div className="enter">
      <Alert type="success">
        <Star size={16} style={{ flexShrink:0, marginTop:1 }} />
        <div><strong>Your post about the CHP ANC escort system got 24 reactions!</strong> 3 facilities have started replicating it. <span style={{ cursor:"pointer", fontWeight:900, textDecoration:"underline" }}>View your post →</span></div>
      </Alert>

      {/* Filters */}
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:18 }}>
        {chips.map(c=>{
          const on = forumFilter===c.id;
          return (
            <button key={c.id} onClick={()=>setForumFilter(c.id)}
              style={{ padding:"6px 14px", borderRadius:20, fontSize:11.5, fontWeight:800, cursor:"pointer", border:`2px solid ${on?A:BRD}`, color:on?A:MUT, background:on?AB:WH, fontFamily:"'Nunito',sans-serif", transition:"all .15s" }}>
              {c.label}
            </button>
          );
        })}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {filtered.map((p,i)=>(
          <div key={i}
            style={{ background:WH, border:`2px solid ${p.mine?AD:BRD}`, borderRadius:14, padding:16, transition:"border-color .15s" }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=AD}
            onMouseLeave={e=>e.currentTarget.style.borderColor=p.mine?AD:BRD}
          >
            <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:10 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:p.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, color:WH, flexShrink:0 }}>{p.av}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:800, color:TXT }}>
                  {p.name} {p.mine && <span style={{ fontSize:9.5, background:AB, color:A, padding:"2px 7px", borderRadius:8, fontWeight:800, marginLeft:4 }}>Your post</span>}
                </div>
                <div style={{ fontSize:11, color:MUT, marginTop:1 }}>{p.fac}</div>
              </div>
              <div style={{ background:"#dcfce7", color:"#15803d", fontSize:10.5, fontWeight:900, padding:"3px 10px", borderRadius:8 }}>{p.result}</div>
            </div>
            <div style={{ fontSize:13.5, fontWeight:800, color:TXT, marginBottom:8, lineHeight:1.35 }}>{p.title}</div>
            <div style={{ fontSize:13, color:"#555", lineHeight:1.6, marginBottom:10 }}>{p.body}</div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:10 }}>
              {p.tags.map(t=><span key={t} style={{ fontSize:10.5, fontWeight:700, padding:"2px 9px", borderRadius:10, background:BG, color:MUT, border:`2px solid ${BRD}` }}>{t}</span>)}
            </div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span style={{ fontSize:12, fontWeight:800, color:A }}>♥ {p.likes} facilities found this useful</span>
              {!p.mine
                ? <button onClick={()=>onModal("idea")}
                    style={{ fontSize:11.5, fontWeight:800, padding:"6px 13px", background:AB, border:`2px solid ${AD}`, borderRadius:9, color:A, cursor:"pointer", fontFamily:"'Nunito',sans-serif", transition:"all .15s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background=A;e.currentTarget.style.color=WH;}}
                    onMouseLeave={e=>{e.currentTarget.style.background=AB;e.currentTarget.style.color=A;}}>
                    Replicate at Dukku PHC
                  </button>
                : <Badge color={A} bg={AB2} small>Shared by you</Badge>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
