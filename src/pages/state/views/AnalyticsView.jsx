import { useState } from "react";
import { T, LGA_DATA, TREND_DATA, INDICATOR_TABLE } from "../constants";
import { Card, CardHeader, CardBody, ProgBar, CustomTooltip } from "../components";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AnalyticsView() {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview","HIV","TB","Malaria","MNCH","Compare"];
  const tabLabels = { overview:"Overall Trend", HIV:"HIV", TB:"TB", Malaria:"Malaria", MNCH:"MNCH", Compare:"LGA Compare" };

  return (
    <div className="page-enter">
      <div className="grid-4col" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["82%","HIV Testing — Latest",T.teal],["62%","TB Case Finding — Latest",T.blue],["73%","Malaria Mgmt — Latest",T.amber],["70%","MNCH Composite — Latest",T.purple]].map(([v,l,c]) => (
          <div key={l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:9, padding:14, textAlign:"center" }}>
            <div className="syne" style={{ fontSize:26, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10.5, color:T.dim, marginTop:5 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:3, background:"rgba(0,0,0,.03)", borderRadius:8, padding:3, marginBottom:18 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex:1, padding:"7px 10px", borderRadius:6, fontSize:12, fontWeight:600, cursor:"pointer", color:activeTab===t ? T.text : T.muted, background:activeTab===t ? "rgba(0,0,0,.05)" : "none", border:"none", fontFamily:"'DM Sans',sans-serif", transition:"all .15s" }}>
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <Card>
            <CardHeader title="All Disease Areas — Quarterly Trend" sub="State-wide composite scores" />
            <CardBody>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={TREND_DATA} margin={{ top:5, right:5, left:-20, bottom:5 }}>
                  <CartesianGrid stroke="rgba(0,0,0,.06)" strokeDasharray="4 4" />
                  <XAxis dataKey="q" tick={{ fill:T.dim, fontSize:9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:T.dim, fontSize:9 }} domain={[30,100]} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="HIV"    stroke={T.teal}   strokeWidth={2.5} dot={i => i.index === TREND_DATA.length - 1 ? <circle cx={i.cx} cy={i.cy} r={4} fill={T.teal} /> : null} />
                  <Line type="monotone" dataKey="TB"     stroke={T.blue}   strokeWidth={2}   dot={false} strokeDasharray="6 3" />
                  <Line type="monotone" dataKey="Malaria"stroke={T.amber}  strokeWidth={2}   dot={false} />
                  <Line type="monotone" dataKey="MNCH"   stroke={T.purple} strokeWidth={1.8} dot={false} strokeDasharray="3 3" />
                </LineChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
          <div>
            <Card style={{ marginBottom:14 }}>
              <CardHeader title="Key Insights" noBorder />
              <CardBody style={{ paddingTop:0 }}>
                {[
                  [T.teal, T.tealBg, "HIV testing improved by 26pp since Q2 2023 — strongest performing area."],
                  [T.amber, "rgba(217,119,6,.06)", "TB case finding remains lowest at 62%. Funakaye and Balanga LGAs are the primary drag."],
                  [T.blue, "rgba(37,99,235,.06)", "Overall state composite shows consistent +6.8%/quarter improvement since interventions began."],
                ].map(([col,bg,text],i) => (
                  <div key={i} style={{ background:bg, border:`1px solid ${col}33`, borderRadius:9, padding:"11px 14px", marginBottom:10, fontSize:12.5, color:"rgba(15,23,42,.75)", lineHeight:1.5 }}>{text}</div>
                ))}
              </CardBody>
            </Card>
            <Card>
              <CardHeader title="Quarter-over-Quarter Change" noBorder />
              <CardBody style={{ paddingTop:0 }}>
                {INDICATOR_TABLE.slice(0,4).map(i => <ProgBar key={i.name} label={i.name} val={i.val} target={i.target} color={i.color} />)}
              </CardBody>
            </Card>
          </div>
        </div>
      )}

      {activeTab !== "overview" && activeTab !== "Compare" && (
        <div className="grid-2col" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <Card>
            <CardHeader title={`${activeTab} — Detailed Trend`} />
            <CardBody>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={TREND_DATA} margin={{ top:5, right:5, left:-20, bottom:5 }}>
                  <CartesianGrid stroke="rgba(0,0,0,.06)" strokeDasharray="4 4" />
                  <XAxis dataKey="q" tick={{ fill:T.dim, fontSize:9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:T.dim, fontSize:9 }} domain={[30,100]} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey={activeTab} stroke={activeTab==="HIV" ? T.teal : activeTab==="TB" ? T.blue : activeTab==="Malaria" ? T.amber : T.purple} strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title={`${activeTab} — LGA Breakdown`} />
            <CardBody>
              {LGA_DATA.sort((a,b) => b[activeTab==="HIV"?"hiv":activeTab==="TB"?"tb":activeTab==="Malaria"?"malaria":"mnch"] - a[activeTab==="HIV"?"hiv":activeTab==="TB"?"tb":activeTab==="Malaria"?"malaria":"mnch"]).map(d => {
                const key = activeTab==="HIV"?"hiv":activeTab==="TB"?"tb":activeTab==="Malaria"?"malaria":"mnch";
                const val = d[key];
                const col = val >= 80 ? T.teal : val >= 65 ? T.amber : T.red;
                return <ProgBar key={d.lga} label={d.lga} val={val} target={activeTab==="TB" ? 75 : 80} color={col} />;
              })}
            </CardBody>
          </Card>
        </div>
      )}

      {activeTab === "Compare" && (
        <Card>
          <CardHeader title="LGA Performance Comparison — All Indicators" sub="Q1 2025 · Sorted by composite score" />
          <CardBody style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5, minWidth:600 }}>
              <thead>
                <tr>{["LGA","Composite","HIV","TB","Malaria","MNCH","ANC4+","Trend"].map(h => (
                  <th key={h} style={{ padding:"0 0 10px", textAlign:"left", fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".08em", borderBottom:`1px solid ${T.border}` }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {[...LGA_DATA].sort((a,b) => b.score - a.score).map(d => (
                  <tr key={d.lga}>
                    <td style={{ padding:"9px 0", fontWeight:600, color:T.text }}>{d.lga}</td>
                    <td style={{ fontWeight:700, color:d.color }}>{d.score}%</td>
                    <td style={{ color:T.teal }}>{d.hiv}%</td>
                    <td style={{ color:T.blue }}>{d.tb}%</td>
                    <td style={{ color:T.amber }}>{d.malaria}%</td>
                    <td style={{ color:T.purple }}>{d.mnch}%</td>
                    <td style={{ color:T.purple }}>{d.anc}%</td>
                    <td>—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}

      <Card style={{ marginTop:16 }}>
        <CardHeader title="All Key Indicators — State Average" sub="Against national targets · Q1 2025" />
        <CardBody>{INDICATOR_TABLE.map(i => <ProgBar key={i.name} label={i.name} val={i.val} target={i.target} color={i.color} showVs />)}</CardBody>
      </Card>
    </div>
  );
}
