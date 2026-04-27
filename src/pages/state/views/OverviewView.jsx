import { T, LGA_DATA, TREND_DATA, DOCS } from "../constants";
import { Card, CardHeader, CardBody, Badge, Btn, KpiStrip, SparkLine, LGAMap, CustomTooltip } from "../components";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function OverviewView({ setPage, openModal }) {
  const sorted = [...LGA_DATA].sort((a, b) => b.score - a.score);
  return (
    <div className="page-enter">
      <KpiStrip items={[
        { label:"Active Facilities",  value:"147", accent:T.teal,   delta:"↑ 3 onboarded this month",  upTrend:true  },
        { label:"QI Projects Running",value:"84",  accent:T.amber,  delta:"↑ 12 new this quarter",      upTrend:true  },
        { label:"Open RR Flags",      value:"17",  accent:T.red,    delta:"5 urgent · action needed",   downTrend:true},
        { label:"HCWs Trained",       value:"850", accent:T.blue,   delta:"+300 CHPs included"                        },
        { label:"State Avg Score",    value:"71%", accent:T.purple, delta:"↑ 8 pts vs Q3 2024",         upTrend:true  },
      ]} />

      <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:16, marginBottom:16 }}>
        <Card>
          <CardHeader title="LGA Performance Heat Map" sub="Click any LGA for details · Q1 2025"
            actions={<select style={{ background:"rgba(0,0,0,.03)", border:`1px solid ${T.border2}`, color:T.muted, fontSize:11, padding:"5px 9px", borderRadius:6, fontFamily:"'DM Sans',sans-serif" }}><option>Composite Score</option><option>ANC4+</option><option>HIV Testing</option><option>TB Case Finding</option></select>}
          />
          <CardBody>
            <LGAMap lgaData={LGA_DATA} selectedLGA={null} onSelectLGA={() => setPage("heatmap")} />
            <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginTop:8 }}>
              {[["#064e24","≥85%"],["#14532d","80–84%"],["#166634","70–79%"],["#1d5e40","60–69%"],["#7f3a12","<60%"]].map(([c,l]) => (
                <div key={l} style={{ display:"flex", alignItems:"center", gap:4, fontSize:10.5, color:T.dim }}>
                  <div style={{ width:10, height:10, borderRadius:2, background:c }} />{l}
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="RR Allocation" sub="Flags by LGA · 17 open" actions={<Badge color={T.red}>5 urgent</Badge>} />
          <CardBody>
            {LGA_DATA.filter(d => d.flags > 0).sort((a,b) => b.flags - a.flags).map(d => {
              const col = d.flags >= 4 ? T.red : d.flags >= 2 ? T.amber : T.teal;
              return (
                <div key={d.lga} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom:`1px solid ${T.border}` }}>
                  <span style={{ fontSize:12.5, color:"rgba(15,23,42,.65)", minWidth:80, fontWeight:500 }}>{d.lga}</span>
                  <div style={{ flex:1, height:6, background:"rgba(0,0,0,.07)", borderRadius:3 }}>
                    <div style={{ width:`${d.flags / 5 * 100}%`, height:"100%", background:col, borderRadius:3 }} />
                  </div>
                  <span style={{ fontSize:12, fontWeight:700, color:col, minWidth:18 }}>{d.flags}</span>
                </div>
              );
            })}
          </CardBody>
        </Card>
      </div>

      <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:16, marginBottom:16 }}>
        <Card>
          <CardHeader title="Disease Area Trend Analytics — All 150 Facilities" sub="Q2 2023 → Q1 2025"
            actions={<div style={{ display:"flex", gap:12 }}>
              {[["#0d9488","HIV"],["#2563eb","TB"],["#d97706","Malaria"],["#7c3aed","MNCH"]].map(([c,n]) => (
                <span key={n} style={{ fontSize:10.5, color:T.dim, display:"flex", alignItems:"center", gap:4 }}>
                  <span style={{ width:16, height:2, background:c, display:"inline-block", borderRadius:1 }} />{n}
                </span>
              ))}
            </div>}
          />
          <CardBody style={{ paddingTop:6 }}>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={TREND_DATA} margin={{ top:5, right:5, left:-20, bottom:5 }}>
                <CartesianGrid stroke="rgba(0,0,0,.06)" strokeDasharray="4 4" />
                <XAxis dataKey="q" tick={{ fill:T.dim, fontSize:9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:T.dim, fontSize:9 }} domain={[30,100]} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="HIV"    stroke="#0d9488" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="TB"     stroke="#2563eb" strokeWidth={2}   dot={false} strokeDasharray="6 3" />
                <Line type="monotone" dataKey="Malaria"stroke="#d97706" strokeWidth={2}   dot={false} />
                <Line type="monotone" dataKey="MNCH"   stroke="#7c3aed" strokeWidth={1.8} dot={false} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="LGA Performance Ranking" sub="Composite score · Q1 2025" />
          <CardBody style={{ padding:0 }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
              <thead><tr>{["#","LGA","Score","Trend","RR"].map(h => <th key={h} style={{ padding:"0 14px 10px", textAlign:"left", fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".08em", borderBottom:`1px solid ${T.border}` }}>{h}</th>)}</tr></thead>
              <tbody>
                {sorted.map((d,i) => (
                  <tr key={d.lga} style={{ cursor:"pointer" }} onMouseEnter={e => e.currentTarget.style.background="rgba(0,0,0,.02)"} onMouseLeave={e => e.currentTarget.style.background=""}>
                    <td style={{ padding:"9px 14px", color:T.dim, fontSize:10.5 }}>{i+1}</td>
                    <td style={{ padding:"9px 0", fontWeight:500, color:T.muted }}>{d.lga}</td>
                    <td style={{ fontWeight:700, color:d.color }}>{d.score}%</td>
                    <td style={{ padding:"9px 10px" }}><SparkLine data={d.trend} color={d.color} /></td>
                    <td style={{ color:d.flags >= 4 ? T.red : d.flags >= 2 ? T.amber : "rgba(15,23,42,.2)", fontWeight:700, fontSize:11 }}>{d.flags > 0 ? d.flags : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader title="Policy Repository — Recent Uploads" sub="SOPs, guidelines and training materials"
          actions={<Btn primary small onClick={() => openModal("upload")}>+ Add Document</Btn>} />
        <CardBody>
          <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
            {DOCS.slice(0,8).map(d => (
              <div key={d.name} onClick={() => setPage("policy")} style={{ background:"rgba(0,0,0,.03)", border:`1px solid ${T.border}`, borderRadius:10, padding:13, cursor:"pointer", display:"flex", gap:10, alignItems:"flex-start", transition:"all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=T.tealBd; e.currentTarget.style.background=T.tealBg; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.background="rgba(0,0,0,.03)"; }}
              >
                <div style={{ width:36, height:36, borderRadius:8, background:T.tealBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{d.icon}</div>
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:"rgba(15,23,42,.85)", lineHeight:1.3, marginBottom:3 }}>{d.name}</div>
                  <div style={{ fontSize:10.5, color:T.dim }}>{d.meta} · {d.downloads} downloads</div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
