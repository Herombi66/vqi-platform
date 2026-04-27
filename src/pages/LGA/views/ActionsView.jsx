import { TEAL, AMBER, RED, G, MUT, BRD2, WH, TXT } from "../constants";
import { ALL_ACTIONS } from "../constants";
import { ss, Card, CardHd, CardBody, Badge, ApRow, SectionDivider } from "../components";

export default function ActionsView({ onModal }) {
  const overdue = ALL_ACTIONS.filter(a=>a.status==="overdue");
  const inprog  = ALL_ACTIONS.filter(a=>a.status==="inprog");
  const done    = ALL_ACTIONS.filter(a=>a.status==="done");

  const facCompletion = [
    { name:"Tumu PHC",       rate:100, col:TEAL  },
    { name:"Dukku PHC",      rate:83,  col:TEAL  },
    { name:"Bage PHC",       rate:90,  col:TEAL  },
    { name:"Fara PHC",       rate:75,  col:AMBER },
    { name:"Dukku GH",       rate:67,  col:AMBER },
    { name:"Kalam PHC",      rate:50,  col:RED   },
    { name:"Gwio-Kura HC",   rate:60,  col:RED   },
  ];

  return (
    <div className="enter">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[["6",RED,"Overdue"],["12",AMBER,"In Progress"],["20",TEAL,"Completed"],["84%",G,"Completion Rate"]].map(([v,c,l])=>(
          <div key={l} style={{ ...ss.card, marginBottom:0, padding:"14px", textAlign:"center" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10.5, color:MUT, marginTop:5, fontWeight:700 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>
          <SectionDivider label="⚠ Overdue Actions" color={RED} />
          {overdue.map((a,i)=><ApRow key={i} action={a} />)}
          <SectionDivider label="◐ In Progress" color={AMBER} />
          {inprog.map((a,i)=><ApRow key={i} action={a} />)}
        </div>
        <div>
          <SectionDivider label="✓ Recently Completed" color={TEAL} />
          {done.map((a,i)=><ApRow key={i} action={a} />)}
          <Card style={{ marginTop:16 }}>
            <CardHd title="Completion Rate by Facility" noBorder />
            <CardBody style={{ paddingTop:0 }}>
              {facCompletion.map(f=>(
                <div key={f.name} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:9 }}>
                  <span style={{ fontSize:12, color:"#555", fontWeight:600, minWidth:120 }}>{f.name}</span>
                  <div style={{ flex:1, height:6, background:BRD2, borderRadius:3, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${f.rate}%`, background:f.col, borderRadius:3 }} />
                  </div>
                  <span style={{ fontSize:12, fontWeight:800, color:f.col, minWidth:36, textAlign:"right" }}>{f.rate}%</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
