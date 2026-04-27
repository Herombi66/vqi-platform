import { useState } from "react";
import { A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, GRN, RED, BLUE } from "../constants";
import { MNCH_DATA, HIV_DATA, TB_DATA, MAL_DATA, MONTH_TREND, ALL_INDICATORS } from "../constants";
import { Alert, Card, CardHd, CardBody, Badge, DataTable, ProgBar, ChartTooltip } from "../components";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DataView({ onModal }) {
  const [mnch, setMnch] = useState(MNCH_DATA.map(r=>r.val));
  const [hiv,  setHiv]  = useState(HIV_DATA.map(r=>r.val));
  const [tb,   setTb]   = useState(TB_DATA.map(r=>r.val));
  const [mal,  setMal]  = useState(MAL_DATA.map(r=>r.val));

  const makeUpdater = (setter) => (i, v) => setter(prev => { const n=[...prev]; n[i]=v; return n; });

  return (
    <div className="enter">
      <Alert type="info">
        <span style={{ fontSize:16, flexShrink:0 }}>ℹ</span>
        <div>Enter your actual counts for March 2025. Percentages are calculated automatically against state targets. <strong>Deadline: 5 April 2025.</strong></div>
      </Alert>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card>
          <CardHd title="MNCH — Maternal & Child Health" actions={<Badge color={A} bg={AB} small>March 2025</Badge>} />
          <CardBody><DataTable data={MNCH_DATA} values={mnch} onChange={makeUpdater(setMnch)} /></CardBody>
        </Card>
        <Card>
          <CardHd title="HIV / PMTCT" actions={<Badge color={A} bg={AB} small>March 2025</Badge>} />
          <CardBody><DataTable data={HIV_DATA} values={hiv} onChange={makeUpdater(setHiv)} /></CardBody>
        </Card>
        <Card>
          <CardHd title="Tuberculosis" actions={<Badge color={A} bg={AB} small>March 2025</Badge>} />
          <CardBody><DataTable data={TB_DATA} values={tb} onChange={makeUpdater(setTb)} /></CardBody>
        </Card>
        <Card>
          <CardHd title="Malaria" actions={<Badge color={A} bg={AB} small>March 2025</Badge>} />
          <CardBody><DataTable data={MAL_DATA} values={mal} onChange={makeUpdater(setMal)} /></CardBody>
        </Card>
      </div>

      {/* 12-Month Trend Chart */}
      <Card style={{ marginBottom:16 }}>
        <CardHd
          title="12-Month Trend — Dukku PHC"
          sub="Key indicators April 2024 – March 2025"
          actions={
            <div style={{ display:"flex", gap:14 }}>
              {[[A,"ANC4+"],[GRN,"HIV Testing"],[BLUE,"TB Finding"]].map(([c,l])=>(
                <span key={l} style={{ fontSize:10.5, color:c, display:"flex", alignItems:"center", gap:4 }}>
                  <span style={{ width:14, height:2, background:c, display:"inline-block", borderRadius:1 }} />{l}
                </span>
              ))}
            </div>
          }
        />
        <CardBody>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={MONTH_TREND} margin={{ top:5, right:5, left:-20, bottom:5 }}>
              <CartesianGrid stroke={BRD2} strokeDasharray="4 4" />
              <XAxis dataKey="m" tick={{ fill:MUT, fontSize:9, fontFamily:"Nunito,sans-serif" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:MUT, fontSize:9, fontFamily:"Nunito,sans-serif" }} domain={[20,100]} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="ANC" name="ANC4+"      stroke={A}    strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="HIV" name="HIV Testing" stroke={GRN}  strokeWidth={2.2} dot={false} strokeDasharray="6 3" />
              <Line type="monotone" dataKey="TB"  name="TB Finding"  stroke={BLUE} strokeWidth={2}   dot={false} strokeDasharray="3 3" />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Comparison */}
      <Card>
        <CardHd title="Dukku PHC vs State Average vs Target" sub="March 2025 · vertical markers show state avg and target" />
        <CardBody>
          {ALL_INDICATORS.map(i=><ProgBar key={i.name} name={i.name} pct={i.pct} target={i.target} col={i.col} state={i.state} showMarkers />)}
          <div style={{ display:"flex", gap:16, marginTop:10, fontSize:10, fontWeight:700, color:MUT }}>
            <span style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ width:10, height:2, background:"#aaa", display:"inline-block" }} />State average</span>
            <span style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ width:10, height:2, background:TXT, display:"inline-block" }} />State target</span>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
