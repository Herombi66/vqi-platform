import { G, BG, WH, BRD, BRD2, MUT, DIM, TXT, TEAL, AMBER, RED, BLUE, PURPLE, GA, GR } from "./constants";

/* ── Card System ── */
export const ss = {
  card: { background:WH, border:`1.5px solid ${BRD}`, borderRadius:13, overflow:"hidden", marginBottom:16 },
  cardHd: (noBorder) => ({ padding:"15px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom: noBorder ? "none" : `1.5px solid ${BRD2}` }),
  cardBody: { padding:"16px 20px" },
};

export function Card({ children, style }) {
  return <div style={{ ...ss.card, ...style }}>{children}</div>;
}
export function CardHd({ title, sub, actions, noBorder }) {
  return (
    <div style={ss.cardHd(noBorder)}>
      <div>
        <div style={{ fontSize:13.5, fontWeight:800, color:TXT }}>{title}</div>
        {sub && <div style={{ fontSize:11, color:DIM, marginTop:2 }}>{sub}</div>}
      </div>
      {actions && <div style={{ display:"flex", gap:6, alignItems:"center" }}>{actions}</div>}
    </div>
  );
}
export function CardBody({ children, style }) {
  return <div style={{ ...ss.cardBody, ...style }}>{children}</div>;
}

/* ── Button ── */
export function Btn({ children, primary, danger, small, onClick, style }) {
  const base = { padding: small ? "5px 12px" : "7px 15px", borderRadius:8, fontSize: small ? 11.5 : 12.5, fontWeight:700, cursor:"pointer", border:"none", fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .15s", ...style };
  if (primary) return <button onClick={onClick} style={{ ...base, background:G,   color:WH }}>{children}</button>;
  if (danger)  return <button onClick={onClick} style={{ ...base, background:RED, color:WH }}>{children}</button>;
  return         <button onClick={onClick} style={{ ...base, background:"transparent", color:MUT, border:`1.5px solid ${BRD}` }}>{children}</button>;
}

/* ── Badge ── */
export function Badge({ children, color, bg, small }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding: small ? "1px 7px" : "2px 9px", borderRadius:20, fontSize:10.5, fontWeight:700, color: color || TXT, background: bg || `${color}22`, whiteSpace:"nowrap" }}>
      {children}
    </span>
  );
}

/* ── KPI Row ── */
export function KpiRow({ items }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:`repeat(${items.length},1fr)`, gap:13, marginBottom:20 }}>
      {items.map((kpi,i) => (
        <div key={i} style={{ ...ss.card, marginBottom:0, padding:"15px 16px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:3, borderRadius:"13px 13px 0 0", background:kpi.accent }} />
          <div style={{ fontSize:10.5, fontWeight:700, color:DIM, textTransform:"uppercase", letterSpacing:".06em", marginBottom:6 }}>{kpi.label}</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:TXT, lineHeight:1, marginBottom:4 }}>{kpi.value}</div>
          <div style={{ fontSize:11.5, fontWeight:700, color: kpi.good ? TEAL : kpi.bad ? RED : MUT }}>{kpi.sub}</div>
        </div>
      ))}
    </div>
  );
}

/* ── Progress Bar ── */
export function ProgBar({ label, val, target, col }) {
  const pct = val / (target || 100);
  const color = col || (pct >= 1 ? TEAL : pct >= .8 ? AMBER : RED);
  const statusTxt = pct >= 1 ? "On Target" : pct >= .8 ? "Near" : "Below";
  const statusCol = pct >= 1 ? TEAL : pct >= .8 ? AMBER : RED;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:9 }}>
      <span style={{ fontSize:12, color:"#555", fontWeight:600, minWidth:170 }}>{label}</span>
      <div style={{ flex:1, height:6, background:BRD2, borderRadius:3, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${val}%`, background:color, borderRadius:3 }} />
      </div>
      <span style={{ fontSize:12, fontWeight:800, color, minWidth:36, textAlign:"right" }}>{val}%</span>
      <Badge color={statusCol} bg={`${statusCol}18`} small>{statusTxt}</Badge>
    </div>
  );
}

/* ── Section Divider ── */
export function SectionDivider({ label, color }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, margin:"16px 0 10px", fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:800, color: color||MUT, textTransform:"uppercase", letterSpacing:".1em" }}>
      {label}
      <span style={{ flex:1, height:1.5, background:`${color||MUT}33`, display:"block" }} />
    </div>
  );
}

/* ── Modal Wrapper ── */
export function Modal({ title, open, onClose, children, width=500 }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:8000, background:"rgba(0,0,0,.45)", backdropFilter:"blur(5px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:WH, border:`1.5px solid ${BRD}`, borderRadius:16, padding:28, width, maxWidth:"94vw", maxHeight:"88vh", overflowY:"auto", boxShadow:"0 14px 50px rgba(0,0,0,.12)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:800, color:TXT }}>{title}</div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:DIM, fontSize:22, lineHeight:1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── Form Helpers ── */
export function MfGroup({ label, children }) {
  return (
    <div style={{ marginBottom:13 }}>
      <label style={{ display:"block", fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:".08em", color:DIM, marginBottom:5 }}>{label}</label>
      {children}
    </div>
  );
}

const mfBase = { width:"100%", padding:"9px 12px", borderRadius:8, background:"#faf8f2", border:`1.5px solid ${BRD}`, color:TXT, fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, outline:"none" };
export const MfInput    = (props)        => <input    {...props} style={mfBase} />;
export const MfSelect   = ({ children }) => <select   style={mfBase}>{children}</select>;
export const MfTextarea = ({ placeholder, rows=3 }) => <textarea placeholder={placeholder} rows={rows} style={{ ...mfBase, resize:"vertical" }} />;
export const MfRow      = ({ children }) => <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>{children}</div>;
export function MfActions({ onClose, submitLabel="Save" }) {
  return (
    <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:18 }}>
      <Btn onClick={onClose}>Cancel</Btn>
      <Btn primary onClick={onClose}>{submitLabel}</Btn>
    </div>
  );
}

/* ── Chart Tooltip ── */
export function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:WH, border:`1.5px solid ${BRD}`, borderRadius:9, padding:"10px 14px", boxShadow:"0 4px 16px rgba(0,0,0,.1)" }}>
      <div style={{ fontSize:11, color:MUT, marginBottom:5 }}>{label}</div>
      {payload.map((p,i) => <div key={i} style={{ fontSize:12, fontWeight:700, color:p.stroke||p.fill, marginBottom:2 }}>{p.name}: {p.value}%</div>)}
    </div>
  );
}

/* ── PDSA Step Bars ── */
export function PdsaSteps({ phase, small }) {
  const labels = ["Plan","Do","Study","Act"];
  const h = small ? 4 : 6;
  return (
    <div>
      <div style={{ display:"flex", gap:3, marginBottom:3 }}>
        {labels.map((_,i) => (
          <div key={i} style={{ flex:1, height:h, borderRadius:3, background: i<phase ? TEAL : i===phase ? AMBER : BRD2 }} />
        ))}
      </div>
      {!small && (
        <div style={{ display:"flex", gap:3 }}>
          {labels.map((l,i) => (
            <div key={i} style={{ flex:1, fontSize:9, textAlign:"center", fontWeight:800, color: i<phase ? TEAL : i===phase ? AMBER : DIM }}>{l}</div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Action Row ── */
export function ApRow({ action }) {
  const dueCol = action.status==="overdue" ? RED : action.status==="done" ? TEAL : AMBER;
  const chkBg  = action.status==="done" ? TEAL : action.status==="overdue" ? `${RED}22` : "transparent";
  const chkBd  = action.status==="done" ? TEAL : action.status==="overdue" ? RED : BRD;
  const icon   = action.status==="done" ? "✓" : action.status==="overdue" ? "!" : "";
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"10px 0", borderBottom:`1.5px solid ${BRD2}` }}>
      <div style={{ width:18, height:18, borderRadius:5, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, marginTop:2, background:chkBg, border:`2px solid ${chkBd}`, color: action.status==="overdue" ? RED : WH }}>{icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:12.5, fontWeight:600, color:TXT, lineHeight:1.4 }}>{action.text}</div>
        <div style={{ fontSize:11, color:MUT, marginTop:2, fontWeight:500 }}>{action.fac} · {action.from}</div>
      </div>
      <div style={{ fontSize:11, fontWeight:800, color:dueCol, whiteSpace:"nowrap" }}>{action.due}</div>
    </div>
  );
}
