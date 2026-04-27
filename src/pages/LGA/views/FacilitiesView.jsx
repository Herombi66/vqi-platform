import { useState } from "react";
import { TEAL, AMBER, RED, BLUE, PURPLE, MUT, DIM, TXT, WH, BRD, BRD2, G } from "../constants";
import { FACILITIES, REPORT_INDICATORS } from "../constants";
import { ss, Card, CardHd, CardBody, Btn, Badge, ProgBar } from "../components";

export default function FacilitiesView({ onModal }) {
  const [search, setSearch]           = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = FACILITIES.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter==="all" || f.status===statusFilter;
    return matchSearch && matchStatus;
  });
  const behind = FACILITIES.filter(f=>f.status==="behind");

  return (
    <div className="enter">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["11",TEAL,"On Track"],["3",AMBER,"Watch List"],["2",RED,"Behind Target"],["16",BLUE,"Total Facilities"]].map(([v,c,l])=>(
          <div key={l} style={{ ...ss.card, marginBottom:0, padding:14, textAlign:"center" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10.5, color:MUT, marginTop:4, fontWeight:700 }}>{l}</div>
          </div>
        ))}
      </div>

      <Card style={{ marginBottom:16 }}>
        <CardHd title="All Facilities — Dukku LGA" sub="Click any row to schedule a visit"
          actions={
            <div style={{ display:"flex", gap:8 }}>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search facilities…" style={{ background:WH, border:`1.5px solid ${BRD}`, fontSize:12.5, padding:"6px 12px", borderRadius:8, fontFamily:"'Plus Jakarta Sans',sans-serif", outline:"none", width:190 }} />
              <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} style={{ background:WH, border:`1.5px solid ${BRD}`, fontSize:12, padding:"6px 9px", borderRadius:8, fontFamily:"'Plus Jakarta Sans',sans-serif", outline:"none" }}>
                <option value="all">All Status</option>
                <option value="ok">On Track</option>
                <option value="watch">Watch List</option>
                <option value="behind">Behind Target</option>
              </select>
            </div>
          }
        />
        <CardBody style={{ overflowX:"auto", padding:"0 0 4px" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5, minWidth:700 }}>
            <thead>
              <tr>{["Facility","Type","Score","HIV","TB","ANC4+","Last Visit","Next Visit","Status",""].map(h=>(
                <th key={h} style={{ padding:"0 16px 10px 16px", textAlign:"left", fontSize:9.5, fontWeight:800, color:DIM, textTransform:"uppercase", letterSpacing:".07em", borderBottom:`1.5px solid ${BRD2}`, whiteSpace:"nowrap" }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.map((f,i) => {
                const cfg = { ok:[TEAL,"On Track"], watch:[AMBER,"Watch"], behind:[RED,"Behind"] }[f.status];
                return (
                  <tr key={i} style={{ cursor:"pointer" }} onMouseEnter={e=>e.currentTarget.style.background="#faf8f3"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                    <td style={{ padding:"10px 16px", fontWeight:700, color:TXT }}>{f.name}</td>
                    <td style={{ paddingRight:16 }}><Badge color={MUT} bg="#f3f4f6" small>{f.type}</Badge></td>
                    <td style={{ fontWeight:800, color:cfg[0], paddingRight:16 }}>{f.composite}%</td>
                    <td style={{ color: f.hiv>=80?TEAL:f.hiv>=65?AMBER:RED, fontWeight:700 }}>{f.hiv}%</td>
                    <td style={{ color: f.tb>=70?TEAL:f.tb>=55?AMBER:RED,  fontWeight:700 }}>{f.tb}%</td>
                    <td style={{ color: f.anc>=75?TEAL:f.anc>=60?AMBER:RED,fontWeight:700 }}>{f.anc}%</td>
                    <td style={{ fontSize:11.5, color:MUT, paddingRight:16 }}>{f.last}</td>
                    <td style={{ fontSize:11.5, color:G,   fontWeight:700,  paddingRight:16 }}>{f.next}</td>
                    <td><Badge color={cfg[0]} bg={`${cfg[0]}18`} small>{cfg[1]}</Badge></td>
                    <td style={{ paddingRight:16 }}><Btn small onClick={()=>onModal("schedule")}>Visit →</Btn></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardBody>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Card>
          <CardHd title="Behind Target — Priority Action" sub="Facilities requiring urgent attention" />
          <CardBody>
            {behind.map((f,i)=>(
              <div key={i} style={{ background:"#fff7f7", border:`1.5px solid #fca5a5`, borderRadius:10, padding:14, marginBottom:12 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                  <span style={{ fontSize:14, fontWeight:800, color:RED }}>{f.name}</span>
                  <Badge color={RED} bg={`${RED}18`} small>Behind Target</Badge>
                  <span style={{ fontSize:11, color:MUT, marginLeft:"auto" }}>Score: {f.composite}%</span>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:10 }}>
                  {[["HIV",f.hiv],["TB",f.tb],["ANC4+",f.anc]].map(([label,val])=>(
                    <div key={label} style={{ background:WH, borderRadius:7, padding:"8px", textAlign:"center" }}>
                      <div style={{ fontSize:17, fontWeight:800, color:RED }}>{val}%</div>
                      <div style={{ fontSize:9, color:MUT, fontWeight:700, textTransform:"uppercase" }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize:11.5, color:MUT, marginBottom:8 }}>Last visit: {f.last} · Next: {f.next}</div>
                <div style={{ display:"flex", gap:6 }}>
                  <Btn danger small onClick={()=>onModal("schedule")}>Schedule Urgent Visit</Btn>
                  <Btn small>Log Support</Btn>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHd title="Indicators — Dukku LGA Average" sub="vs state targets · Q1 2025" />
          <CardBody>
            {REPORT_INDICATORS.map(ind => <ProgBar key={ind.name} label={ind.name} val={ind.val} target={ind.target} col={ind.col} />)}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
