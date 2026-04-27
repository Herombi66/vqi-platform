import {
  A, A2, AB, AB2, AD, BG, WH, BRD, BRD2,
  TXT, MUT, DIM, GRN, RED, BLUE
} from "./constants";

/* ── Layout: Card ── */
export function Card({ children, style }) {
  return (
    <div style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:14, overflow:"hidden", marginBottom:16, ...style }}>
      {children}
    </div>
  );
}

export function CardHd({ title, sub, actions, noBorder }) {
  return (
    <div style={{ padding:"15px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom: noBorder ? "none" : `2px solid ${BRD2}` }}>
      <div>
        <div style={{ fontSize:13.5, fontWeight:800, color:TXT }}>{title}</div>
        {sub && <div style={{ fontSize:11, color:MUT, marginTop:2 }}>{sub}</div>}
      </div>
      {actions && <div style={{ display:"flex", gap:6, alignItems:"center" }}>{actions}</div>}
    </div>
  );
}

export function CardBody({ children, style }) {
  return <div style={{ padding:"16px 20px", ...style }}>{children}</div>;
}

/* ── Button ── */
export function Btn({ children, amber, danger, small, onClick, style, full }) {
  const base = {
    padding:small?"5px 12px":"7px 15px", borderRadius:9, fontSize:small?11.5:12.5,
    fontWeight:800, cursor:"pointer", border:"none", fontFamily:"'Nunito',sans-serif",
    transition:"all .15s", width:full?"100%":"auto", display:"flex",
    alignItems:"center", justifyContent:"center", gap:5, ...style
  };
  if (amber)  return <button onClick={onClick} style={{ ...base, background:A,   color:WH  }}>{children}</button>;
  if (danger) return <button onClick={onClick} style={{ ...base, background:RED, color:WH  }}>{children}</button>;
  return        <button onClick={onClick} style={{ ...base, background:"transparent", color:MUT, border:`1.5px solid ${BRD}` }}>{children}</button>;
}

/* ── Badge ── */
export function Badge({ children, color, bg, small }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding:small?"1px 8px":"2px 9px", borderRadius:20, fontSize:10.5, fontWeight:800, color, background:bg||`${color}1a`, whiteSpace:"nowrap" }}>
      {children}
    </span>
  );
}

/* ── Alert ── */
export function Alert({ type, children }) {
  const cfg = {
    warning: [A,   AB2, `${A}40`],
    danger:  [RED, "#fef2f2", "#fecaca"],
    success: [GRN, "#f0fdf4", "#86efac"],
    info:    [BLUE,"#eff6ff", "#bfdbfe"],
  }[type] || [A,AB2,`${A}40`];
  return (
    <div style={{ background:cfg[1], border:`1.5px solid ${cfg[2]}`, borderRadius:11, padding:"12px 16px", marginBottom:16, fontSize:12.5, fontWeight:600, display:"flex", gap:10, alignItems:"flex-start", color:cfg[0] }}>
      {children}
    </div>
  );
}

/* ── Modal Wrapper ── */
export function Modal({ title, open, onClose, children, width=520, titleColor }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:9000, background:"rgba(0,0,0,.45)", backdropFilter:"blur(5px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:16, padding:28, width, maxWidth:"94vw", maxHeight:"88vh", overflowY:"auto", boxShadow:"0 14px 50px rgba(0,0,0,.14)" }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:800, color:titleColor||TXT }}>{title}</div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:MUT, fontSize:24, lineHeight:1, padding:2 }}>×</button>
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
      <label style={{ display:"block", fontSize:10, fontWeight:900, textTransform:"uppercase", letterSpacing:".08em", color:MUT, marginBottom:5 }}>{label}</label>
      {children}
    </div>
  );
}

const mfBase = {
  width:"100%", padding:"9px 12px", borderRadius:9, background:BG,
  border:`2px solid ${BRD}`, color:TXT, fontFamily:"'Nunito',sans-serif",
  fontSize:13, fontWeight:600, outline:"none"
};

export const MfInput    = (props) => <input    {...props} style={{ ...mfBase, ...props.style }} />;
export const MfSelect   = ({ children }) => <select style={mfBase}>{children}</select>;
export const MfTextarea = ({ placeholder, rows=3 }) => <textarea placeholder={placeholder} rows={rows} style={{ ...mfBase, resize:"vertical" }} />;
export const MfRow      = ({ children }) => <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>{children}</div>;

export function MfActions({ onClose, label="Save" }) {
  return (
    <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:18 }}>
      <Btn onClick={onClose}>Cancel</Btn>
      <Btn amber onClick={onClose}>{label}</Btn>
    </div>
  );
}

/* ── SVG Gauge ── */
export function Gauge({ pct, target, label, status }) {
  const col = status==="meet" ? GRN : status==="near" ? A : RED;
  const r=38, circ=2*Math.PI*r;
  const fill=(pct/100)*circ;
  const chip = status==="meet"?"On Target":status==="near"?"Near Target":"Below Target";
  const chipBg = status==="meet"?"#dcfce7":status==="near"?AB2:"#fee2e2";
  return (
    <div
      style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:14, padding:"18px 14px", textAlign:"center", transition:"border-color .15s" }}
      onMouseEnter={e=>e.currentTarget.style.borderColor=AD}
      onMouseLeave={e=>e.currentTarget.style.borderColor=BRD}
    >
      <div style={{ position:"relative", width:92, height:92, margin:"0 auto 10px" }}>
        <svg width="92" height="92" viewBox="0 0 92 92">
          <circle cx="46" cy="46" r={r} fill="none" stroke={BRD2} strokeWidth="9" />
          <circle cx="46" cy="46" r={r} fill="none" stroke={col} strokeWidth="9"
            strokeDasharray={`${fill.toFixed(1)} ${(circ-fill).toFixed(1)}`}
            strokeLinecap="round" transform="rotate(-90 46 46)" />
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:19, fontWeight:800, color:col, lineHeight:1 }}>{pct}%</div>
        </div>
      </div>
      <div style={{ fontSize:12, fontWeight:800, color:TXT, marginBottom:2 }}>{label}</div>
      <div style={{ fontSize:10.5, color:MUT, marginBottom:5, fontWeight:600 }}>Target: {target}%</div>
      <span style={{ fontSize:10, fontWeight:800, padding:"2px 9px", borderRadius:10, background:chipBg, color:col, display:"inline-block" }}>{chip}</span>
    </div>
  );
}

/* ── Progress Bar ── */
export function ProgBar({ name, pct, target, col, state, showMarkers }) {
  const status = pct>=target ? "On Target" : pct/target>=.8 ? "Near" : "Below";
  const sc = pct>=target ? GRN : pct/target>=.8 ? A : RED;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
      <span style={{ fontSize:12, color:"#555", fontWeight:600, minWidth:175 }}>{name}</span>
      <div style={{ flex:1, height:6, background:BRD2, borderRadius:3, position:"relative", overflow:"visible" }}>
        <div style={{ height:"100%", width:`${pct}%`, background:col||sc, borderRadius:3, position:"absolute", top:0, left:0 }} />
        {showMarkers && state && <div title={`State avg: ${state}%`} style={{ position:"absolute", top:-3, left:`${state}%`, width:2, height:12, background:"#aaa", borderRadius:1 }} />}
        {showMarkers && target && <div title={`Target: ${target}%`}  style={{ position:"absolute", top:-3, left:`${Math.min(target,100)}%`, width:2, height:12, background:TXT, borderRadius:1 }} />}
      </div>
      <span style={{ fontSize:12, fontWeight:800, color:col||sc, minWidth:36, textAlign:"right" }}>{pct}%</span>
      <Badge color={sc} bg={`${sc}1a`} small>{status}</Badge>
    </div>
  );
}

/* ── Data Entry Table ── */
export function DataTable({ data, values, onChange }) {
  return (
    <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5 }}>
      <thead>
        <tr>
          {["Indicator","Target","Achieved","Score"].map(h=>(
            <th key={h} style={{ fontSize:9.5, fontWeight:900, color:DIM, textTransform:"uppercase", letterSpacing:".07em", textAlign:"left", padding:"0 0 10px", borderBottom:`2px solid ${BRD2}` }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row,i)=>{
          const val = values[i] ?? row.val;
          const pct = Math.round(val/row.target*100);
          const col = pct>=90?GRN:pct>=70?A:RED;
          return (
            <tr key={i}>
              <td style={{ padding:"9px 0", color:TXT, fontWeight:700, fontSize:12.5 }}>{row.ind}</td>
              <td style={{ color:MUT, textAlign:"center", fontWeight:700 }}>{row.target}</td>
              <td>
                <input type="number" value={val} min={0}
                  onChange={e=>onChange(i, Math.max(0, parseInt(e.target.value)||0))}
                  style={{ width:72, padding:"5px 9px", border:`2px solid ${BRD}`, borderRadius:8, fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:800, textAlign:"center", outline:"none", background:BG, color:TXT }}
                />
              </td>
              <td style={{ fontWeight:900, color:col, fontSize:13 }}>{pct}%</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/* ── Chart Tooltip ── */
export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:WH, border:`2px solid ${BRD}`, borderRadius:9, padding:"10px 14px", boxShadow:"0 4px 16px rgba(0,0,0,.1)" }}>
      <div style={{ fontSize:11, color:MUT, marginBottom:5, fontWeight:700 }}>{label}</div>
      {payload.map((p,i)=><div key={i} style={{ fontSize:12, fontWeight:800, color:p.stroke, marginBottom:2 }}>{p.name}: {p.value}%</div>)}
    </div>
  );
}

/* ── PDSA Step Bar ── */
export function PdsaSteps({ phase }) {
  const ls = ["Plan","Do","Study","Act"];
  return (
    <div>
      <div style={{ display:"flex", gap:3, marginBottom:4 }}>
        {ls.map((_,i)=><div key={i} style={{ flex:1, height:6, borderRadius:3, background:i<phase?GRN:i===phase?A:BRD2 }} />)}
      </div>
      <div style={{ display:"flex", gap:3 }}>
        {ls.map((l,i)=><div key={i} style={{ flex:1, fontSize:9, textAlign:"center", fontWeight:800, color:i<phase?GRN:i===phase?A:DIM }}>{l}</div>)}
      </div>
    </div>
  );
}

/* ── Action Row ── */
export function ApRow({ action }) {
  const dueCol = action.status==="overdue"?RED:action.status==="done"?GRN:A;
  const chkBg  = action.status==="done"?GRN:action.status==="overdue"?`${RED}22`:"transparent";
  const chkBd  = action.status==="done"?GRN:action.status==="overdue"?RED:BRD;
  const icon   = action.status==="done"?"✓":action.status==="overdue"?"!":"";
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"10px 0", borderBottom:`2px solid ${BRD2}` }}>
      <div style={{ width:20, height:20, borderRadius:6, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:900, marginTop:2, background:chkBg, border:`2px solid ${chkBd}`, color:action.status==="overdue"?RED:WH }}>{icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:13, fontWeight:700, color:TXT, lineHeight:1.4 }}>{action.text}</div>
        <div style={{ fontSize:11, color:MUT, marginTop:2, fontWeight:700 }}>{action.project} · {action.from}</div>
      </div>
      <div style={{ fontSize:11.5, fontWeight:800, color:dueCol, whiteSpace:"nowrap" }}>{action.due}</div>
    </div>
  );
}
