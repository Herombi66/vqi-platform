import { useState } from "react";
import { TEAL, AMBER, RED, BLUE, G, MUT, BRD, BRD2, WH, TXT } from "../constants";
import { CAL_SESSIONS, SESSION_LIST } from "../constants";
import { Card, CardHd, CardBody, Btn, Badge } from "../components";

export default function CalendarView({ onModal }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const typeConfig = {
    virtual: { col:BLUE,  bg:`${BLUE}18`,  label:"Virtual"      },
    onsite:  { col:TEAL,  bg:`${TEAL}18`,  label:"Onsite"       },
    peer:    { col:AMBER, bg:`${AMBER}18`, label:"Peer Session" },
  };
  const days  = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  const cells = [
    ...Array.from({length:6}, (_,i) => ({ day:25+i, type:null, otherMonth:true  })),
    ...Array.from({length:31},(_,i) => ({ day:i+1,  type:CAL_SESSIONS[i+1]||null, otherMonth:false, today:i+1===25 })),
    ...Array.from({length:4}, (_,i) => ({ day:i+1,  type:null, otherMonth:true  })),
  ];

  return (
    <div className="enter">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:16 }}>
        <div>
          <Card style={{ marginBottom:16 }}>
            <CardHd title="March 2025"
              actions={
                <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                  {Object.entries(typeConfig).map(([k,v])=>(
                    <span key={k} style={{ display:"flex", alignItems:"center", gap:4, fontSize:10.5, color:v.col }}>
                      <span style={{ width:10, height:10, background:v.bg, border:`1px solid ${v.col}44`, borderRadius:2, display:"inline-block" }} />{v.label}
                    </span>
                  ))}
                  <Btn small primary onClick={()=>onModal("schedule")}>+ Schedule</Btn>
                </div>
              }
            />
            <CardBody>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", marginBottom:6 }}>
                {days.map(d=><div key={d} style={{ textAlign:"center", fontSize:10, fontWeight:800, color:"#ccc", textTransform:"uppercase", padding:"4px 0" }}>{d}</div>)}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2 }}>
                {cells.map((cell,i)=>{
                  const cfg = cell.type ? typeConfig[cell.type] : null;
                  return (
                    <div key={i} onClick={()=>cell.type&&setSelectedDay(cell.day)}
                      style={{ textAlign:"center", padding:"7px 4px", borderRadius:7, fontSize:12.5, cursor:cell.type?"pointer":"default", opacity:cell.otherMonth?0.3:1,
                        background: cell.today ? G : cfg ? cfg.bg : "transparent",
                        color:      cell.today ? WH : cfg ? cfg.col : MUT,
                        fontWeight: (cell.today||cell.type) ? 800 : 400,
                        border:     selectedDay===cell.day ? `2px solid ${cfg?.col||G}` : "2px solid transparent",
                      }}
                    >
                      {cell.day}
                      {cell.type && <div style={{ width:4, height:4, borderRadius:"50%", background:"currentColor", margin:"2px auto 0", opacity:.7 }} />}
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHd title="All Scheduled Sessions — March" sub="Click to view details or edit" />
            <CardBody>
              {SESSION_LIST.map((s,i)=>{
                const cfg = typeConfig[s.type];
                return (
                  <div key={i} style={{ display:"flex", gap:10, padding:"9px", background:"#f0ede4", borderRadius:9, marginBottom:8, cursor:"pointer", border:`1.5px solid transparent`, transition:"all .15s" }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=`${TEAL}40`}
                    onMouseLeave={e=>e.currentTarget.style.borderColor="transparent"}
                  >
                    <div style={{ background:cfg.bg, border:`1px solid ${cfg.col}33`, borderRadius:8, padding:"6px 10px", textAlign:"center", minWidth:44, flexShrink:0 }}>
                      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:cfg.col, lineHeight:1 }}>{s.day}</div>
                      <div style={{ fontSize:9, fontWeight:700, color:MUT, textTransform:"uppercase" }}>{s.mon}</div>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12.5, fontWeight:700, color:"#0f2416" }}>{s.title}</div>
                      <div style={{ fontSize:11, color:MUT, marginTop:2 }}>{s.detail}</div>
                      <Badge color={cfg.col} bg={cfg.bg} small style={{marginTop:5}}>{cfg.label}</Badge>
                    </div>
                    <Btn small onClick={()=>onModal("logSession")}>Log</Btn>
                  </div>
                );
              })}
            </CardBody>
          </Card>
        </div>

        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Today — 25 March" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ background:"#f0fdf4", border:`1.5px solid #86efac`, borderRadius:10, padding:14 }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#0f2416", marginBottom:3 }}>Gwio-Kura HC — Supportive Supervision</div>
                <div style={{ fontSize:12, color:MUT, marginBottom:10 }}>Onsite · 09:00 AM · Focus: ANC performance</div>
                <div style={{ display:"flex", gap:6 }}>
                  <Btn small primary>Start Session</Btn>
                  <Btn small>View Notes</Btn>
                </div>
              </div>
              <div style={{ textAlign:"center", padding:"12px 0 4px", fontSize:11.5, color:"#ccc" }}>No other sessions today</div>
            </CardBody>
          </Card>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Session Statistics" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                {[["8",TEAL,"Virtual sessions"],["6",G,"Onsite visits"]].map(([v,c,l])=>(
                  <div key={l} style={{ background:"#f0ede4", border:`1.5px solid #f0ece2`, borderRadius:9, padding:"12px", textAlign:"center" }}>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
                    <div style={{ fontSize:10.5, color:MUT, marginTop:4, fontWeight:700 }}>{l}</div>
                  </div>
                ))}
              </div>
              {[["Facilities visited","87%",TEAL],["Avg session duration","52 min",BLUE],["Actions agreed","38 total",AMBER]].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid #f0ece2`, fontSize:12.5 }}>
                  <span style={{ color:"#555" }}>{l}</span>
                  <span style={{ fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card>
            <CardHd title="Past Sessions — March" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {SESSION_LIST.slice(0,5).reverse().map((s,i)=>{
                const cfg = typeConfig[s.type];
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 0", borderBottom:`1px solid #f0ece2`, fontSize:12 }}>
                    <span style={{ color:G, fontWeight:700, minWidth:24 }}>{s.day}</span>
                    <span style={{ flex:1, color:"#555" }}>{s.title.split("—")[0].trim()}</span>
                    <Badge color={cfg.col} bg={cfg.bg} small>{cfg.label}</Badge>
                  </div>
                );
              })}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
