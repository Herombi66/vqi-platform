import { useState } from "react";
import { T, LGA_DATA } from "../constants";
import { Card, CardHeader, CardBody, Btn, SparkLine, LGAMap } from "../components";

export default function HeatMapView({ openModal }) {
  const [selectedLGA, setSelectedLGA] = useState(null);
  const selected = LGA_DATA.find(d => d.lga === selectedLGA);
  const sorted = [...LGA_DATA].sort((a, b) => b.score - a.score);

  return (
    <div className="page-enter">
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        <select style={{ background:"rgba(0,0,0,.03)", border:`1px solid ${T.border2}`, color:T.muted, fontSize:12, padding:"7px 10px", borderRadius:7, fontFamily:"'DM Sans',sans-serif", outline:"none" }}>
          <option>Composite Score</option><option>ANC4+</option><option>HIV Testing Rate</option><option>TB Case Finding</option>
        </select>
        <select style={{ background:"rgba(0,0,0,.03)", border:`1px solid ${T.border2}`, color:T.muted, fontSize:12, padding:"7px 10px", borderRadius:7, fontFamily:"'DM Sans',sans-serif", outline:"none" }}>
          <option>Q1 2025</option><option>Q4 2024</option><option>Q3 2024</option>
        </select>
        <Btn small onClick={() => openModal("compare")}>Compare LGAs</Btn>
      </div>

      <div className="grid-3col" style={{ display:"grid", gridTemplateColumns:"190px 1fr 280px", gap:16, marginBottom:16 }}>
        <Card style={{ margin:0 }}>
          <CardHeader title="All LGAs" noBorder />
          <div style={{ padding:"0 10px 12px" }}>
            {sorted.map(d => (
              <div key={d.lga} onClick={() => setSelectedLGA(d.lga)} style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 10px", borderRadius:7, cursor:"pointer", background:selectedLGA===d.lga ? T.tealBg : "transparent", border:selectedLGA===d.lga ? `1px solid ${T.tealBd}` : "1px solid transparent", marginBottom:2, transition:"all .15s" }}>
                <span className="syne" style={{ fontSize:14, fontWeight:800, color:d.color, minWidth:36 }}>{d.score}%</span>
                <span style={{ fontSize:13, color:selectedLGA===d.lga ? T.teal : T.muted, flex:1 }}>{d.lga}</span>
                {d.flags > 0 && <span style={{ fontSize:10, color:T.red }}>⚑{d.flags}</span>}
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ margin:0 }}>
          <CardHeader title="LGA Performance Map" sub={selectedLGA ? `Selected: ${selectedLGA}` : "Click any LGA region"} />
          <CardBody><LGAMap lgaData={LGA_DATA} selectedLGA={selectedLGA} onSelectLGA={setSelectedLGA} /></CardBody>
        </Card>
        <div style={{ margin:0 }}>
          <Card style={{ height:"100%", margin:0 }}>
            {selected ? (
              <>
                <CardBody>
                  <div className="syne" style={{ fontSize:20, fontWeight:800, color:T.teal, marginBottom:4 }}>{selected.lga} LGA</div>
                  <div style={{ fontSize:12, color:T.dim, marginBottom:14 }}>Composite: <span style={{ fontWeight:700, fontSize:16, color:selected.color }}>{selected.score}%</span> · {selected.flags} flag{selected.flags !== 1 ? "s" : ""}</div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:14 }}>
                    {[["HIV",selected.hiv,T.teal],["TB",selected.tb,T.blue],["Malaria",selected.malaria,T.amber],["MNCH",selected.mnch,T.purple],["ANC4+",selected.anc,T.purple],["RR Flags",selected.flags,T.red]].map(([label,val,col]) => (
                      <div key={label} style={{ background:"rgba(0,0,0,.03)", borderRadius:8, padding:10, textAlign:"center" }}>
                        <div className="syne" style={{ fontSize:20, fontWeight:800, color:col }}>{val}{label==="RR Flags" ? "" : "%"}</div>
                        <div style={{ fontSize:10, color:T.dim, marginTop:3 }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  {[["HIV Testing",selected.hiv,T.teal],["TB Case Finding",selected.tb,T.blue],["Malaria Mgmt",selected.malaria,T.amber],["MNCH Composite",selected.mnch,T.purple],["ANC4+ Coverage",selected.anc,T.purple]].map(([name,val,col]) => (
                    <div key={name} style={{ marginBottom:9 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.dim, marginBottom:3 }}><span>{name}</span><span style={{ fontWeight:700, color:col }}>{val}%</span></div>
                      <div style={{ height:5, background:"rgba(0,0,0,.07)", borderRadius:3 }}><div style={{ width:`${val}%`, height:"100%", background:col, borderRadius:3 }} /></div>
                    </div>
                  ))}
                  <div style={{ marginTop:12 }}>
                    <div style={{ fontSize:10.5, fontWeight:600, color:T.dim, marginBottom:6 }}>5-QUARTER TREND</div>
                    <SparkLine data={selected.trend} color={selected.color} />
                  </div>
                  <div style={{ display:"flex", gap:8, marginTop:14 }}>
                    <Btn primary small>Full Analytics</Btn>
                    <Btn small onClick={() => openModal("compare")}>Compare</Btn>
                  </div>
                </CardBody>
              </>
            ) : (
              <CardBody style={{ textAlign:"center", padding:"48px 20px" }}>
                <div style={{ fontSize:32, marginBottom:10 }}>⬡</div>
                <div style={{ fontSize:13, color:T.dim }}>Click an LGA on the map<br />to view detailed indicators</div>
              </CardBody>
            )}
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader title="All-LGA Indicator Comparison" sub="Composite performance scores · Q1 2025" />
        <CardBody>
          <div style={{ display:"flex", gap:8, alignItems:"flex-end", height:100 }}>
            {sorted.map(d => (
              <div key={d.lga} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                <span style={{ fontSize:10, fontWeight:700, color:d.color }}>{d.score}%</span>
                <div style={{ width:"100%", height:Math.round(d.score * 0.8), background:d.color, borderRadius:"3px 3px 0 0", opacity:0.85 }} />
                <span style={{ fontSize:8.5, color:T.dim, textAlign:"center", lineHeight:1.2 }}>{d.lga}</span>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
