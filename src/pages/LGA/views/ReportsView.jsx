import { TEAL, AMBER, RED, BLUE, PURPLE, G, MUT, DIM, WH, BRD, BRD2, TXT } from "../constants";
import { FACILITIES, REPORT_INDICATORS, TREND_DATA } from "../constants";
import { ss, Card, CardHd, CardBody, Btn, Badge, ProgBar, CustomTooltip } from "../components";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ReportsView({ onModal }) {
  const reportCards = [
    { icon:"📊", name:"LGA Performance Summary",    desc:"Composite scores for all 16 facilities vs state targets.", tags:[["Q1 2025",TEAL],["PDF / Excel","#6b7280"]], last:"20 Mar 2025" },
    { icon:"📋", name:"Mentorship Activity Log",     desc:"All sessions, action plans, completion rates by facility.", tags:[["Monthly",BLUE],  ["PDF","#6b7280"]], last:"18 Mar 2025" },
    { icon:"🔬", name:"PDSA Progress Report",        desc:"Status of all active QI projects and lessons learned.",    tags:[["Quarterly",PURPLE],["PDF","#6b7280"]], last:"15 Mar 2025" },
    { icon:"⚑",  name:"Rapid Response Log",          desc:"All flags raised, response times and resolution rates.",   tags:[["Monthly",RED],    ["PDF / CSV","#6b7280"]], last:"22 Mar 2025" },
    { icon:"📈", name:"Facility Trend Analysis",     desc:"Quarter-over-quarter trend per facility with trajectory.",  tags:[["Quarterly",AMBER], ["Excel / PDF","#6b7280"]], last:"10 Mar 2025" },
    { icon:"👥", name:"Custom Report Builder",       desc:"Select facilities, indicators and dates to build any report.", tags:[["Custom",TEAL],["All formats","#6b7280"]], last:"Build from scratch" },
  ];

  return (
    <div className="enter">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:20 }}>
        {reportCards.map((r,i)=>(
          <div key={i} onClick={()=>onModal("export")} style={{ ...ss.card, marginBottom:0, padding:16, cursor:"pointer", transition:"all .15s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${TEAL}50`; e.currentTarget.style.background="#f0ede4"; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=BRD; e.currentTarget.style.background=WH; }}
          >
            <div style={{ fontSize:28, marginBottom:10 }}>{r.icon}</div>
            <div style={{ fontSize:13, fontWeight:800, color:TXT, marginBottom:5 }}>{r.name}</div>
            <div style={{ fontSize:11.5, color:MUT, lineHeight:1.5, marginBottom:10 }}>{r.desc}</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
              {r.tags.map(([l,c])=><Badge key={l} color={c} bg={`${c}18`} small>{l}</Badge>)}
            </div>
            <div style={{ fontSize:10.5, color:DIM, fontWeight:600 }}>Last generated: {r.last}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Card>
          <CardHd title="Dukku LGA — Q1 2025 Summary" sub="Key indicators vs state targets" />
          <CardBody>{REPORT_INDICATORS.map(ind=><ProgBar key={ind.name} label={ind.name} val={ind.val} target={ind.target} col={ind.col} />)}</CardBody>
        </Card>
        <div>
          <Card style={{ marginBottom:14 }}>
            <CardHd title="Quarter-over-Quarter Progress" />
            <CardBody>
              <ResponsiveContainer width="100%" height={170}>
                <LineChart data={TREND_DATA} margin={{ top:5, right:5, left:-20, bottom:5 }}>
                  <CartesianGrid stroke={BRD2} strokeDasharray="4 4" />
                  <XAxis dataKey="q" tick={{ fill:DIM, fontSize:9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:DIM, fontSize:9 }} domain={[40,100]} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="HIV"  stroke={TEAL}   strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="TB"   stroke={BLUE}   strokeWidth={2}   dot={false} strokeDasharray="5 3" />
                  <Line type="monotone" dataKey="MNCH" stroke={PURPLE} strokeWidth={2}   dot={false} strokeDasharray="3 3" />
                </LineChart>
              </ResponsiveContainer>
              <div style={{ display:"flex", gap:14, marginTop:6 }}>
                {[["HIV",TEAL],["TB",BLUE],["MNCH",PURPLE]].map(([l,c])=>(
                  <span key={l} style={{ fontSize:10.5, color:c, display:"flex", alignItems:"center", gap:4 }}>
                    <span style={{ width:14, height:2, background:c, display:"inline-block", borderRadius:1 }} />{l}
                  </span>
                ))}
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHd title="Top Performing Facilities" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {FACILITIES.filter(f=>f.status==="ok").slice(0,5).map((f,i)=>(
                <div key={f.name} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:`1px solid ${BRD2}` }}>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:800, color:[AMBER,"#aaa","#cd7f32",MUT,MUT][i], minWidth:20 }}>{i+1}</span>
                  <span style={{ flex:1, fontSize:12.5, fontWeight:700, color:TXT }}>{f.name}</span>
                  <span style={{ fontSize:14, fontWeight:800, color:TEAL }}>{f.composite}%</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
