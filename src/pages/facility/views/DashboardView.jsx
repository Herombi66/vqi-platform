import { AlertTriangle } from "lucide-react";
import { A, AB, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, GRN, RED, BLUE } from "../constants";
import { GAUGES, ALL_INDICATORS, ACTIONS } from "../constants";
import { Alert, Card, CardHd, CardBody, Btn, Badge, Gauge, ProgBar, ApRow } from "../components";

export default function DashboardView({ onNav, onModal }) {
  const timeline = [
    { dot:GRN,  head:"Data submitted — February 2025",           sub:"All 10 indicators entered · Verified by mentor · Accepted 4 Mar", time:"4 Mar 2025"  },
    { dot:A,    head:"Mentor session — Sule Garba (Virtual)",    sub:"Focus: ANC4+ PDSA review · 4 action plans agreed",               time:"18 Mar 2025" },
    { dot:GRN,  head:"Action completed — HIV index contacts",    sub:"All 7 February contacts reached and tested",                      time:"15 Mar 2025" },
    { dot:BLUE, head:"Peer forum post published",                sub:'"CHP-led ANC escort system" — 24 reactions',                      time:"12 Mar 2025" },
    { dot:GRN,  head:"Counselling screen installed",             sub:"HTS room now private — reported to mentor",                       time:"8 Mar 2025"  },
    { dot:A,    head:"Rapid response flag raised — ARV supply",  sub:"Responded by Sule Garba within 1.5 hours · Resolved",            time:"5 Mar 2025"  },
  ];

  return (
    <div className="enter">
      <Alert type="warning">
        <AlertTriangle size={16} style={{ flexShrink:0, marginTop:1 }} />
        <div><strong>ANC4+ and TB case finding remain below target.</strong> Your mentor has scheduled a coaching session for 01 April. <span onClick={()=>onNav("projects")} style={{ cursor:"pointer", fontWeight:900, textDecoration:"underline" }}>View your QI projects →</span></div>
      </Alert>

      {/* Gauges */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        {GAUGES.map(g=><Gauge key={g.label} {...g} />)}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card>
          <CardHd title="All Indicators vs State Target" sub="Dukku PHC · March 2025" actions={<Btn small onClick={()=>onNav("data")}>Update →</Btn>} />
          <CardBody>{ALL_INDICATORS.map(i=><ProgBar key={i.name} name={i.name} pct={i.pct} target={i.target} col={i.col} state={i.state} showMarkers />)}</CardBody>
        </Card>
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Next Mentor Session" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              <div style={{ background:AB, border:`2px solid ${AD}`, borderRadius:10, padding:14 }}>
                <div style={{ fontSize:13, fontWeight:800, color:TXT, marginBottom:4 }}>Sule Garba — Virtual Session</div>
                <div style={{ fontSize:12, color:MUT, fontWeight:600, marginBottom:10 }}>01 April 2025 · 10:00 AM · Focus: ANC4+ PDSA review + TB plan</div>
                <div style={{ display:"flex", gap:7 }}><Btn amber small>Join Meeting</Btn><Btn small>View Notes</Btn></div>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHd title="My Open Action Plans" noBorder actions={<Badge color={RED} bg={`${RED}1a`} small>4 overdue</Badge>} />
            <CardBody style={{ paddingTop:0 }}>
              {ACTIONS.filter(a=>a.status==="overdue").slice(0,3).map((a,i)=><ApRow key={i} action={a} />)}
              <div style={{ textAlign:"center", paddingTop:8 }}><Btn small onClick={()=>onNav("actions")}>View all →</Btn></div>
            </CardBody>
          </Card>
        </div>
      </div>

      <Card>
        <CardHd title="Recent Activity" sub="Data entries, session logs, flag responses" />
        <CardBody>
          <div style={{ position:"relative", paddingLeft:22 }}>
            <div style={{ position:"absolute", left:8, top:0, bottom:0, width:2, background:BRD2, borderRadius:1 }} />
            {timeline.map((e,i)=>(
              <div key={i} style={{ position:"relative", marginBottom:14 }}>
                <div style={{ position:"absolute", left:-17, top:4, width:10, height:10, borderRadius:"50%", background:e.dot, border:`2.5px solid ${e.dot}` }} />
                <div style={{ fontSize:13, fontWeight:800, color:TXT, marginBottom:2 }}>{e.head}</div>
                <div style={{ fontSize:11.5, color:MUT, fontWeight:600 }}>{e.sub}</div>
                <div style={{ fontSize:10.5, color:DIM, marginTop:2, fontWeight:700 }}>{e.time}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
