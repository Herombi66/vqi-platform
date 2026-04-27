import { T } from "./constants";

/* ── Card ── */
export const Card = ({ children, style, className }) => (
  <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden", ...style }} className={className}>
    {children}
  </div>
);

export const CardHeader = ({ title, sub, actions, noBorder }) => (
  <div style={{ padding: "14px 18px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", borderBottom: noBorder ? "none" : `1px solid ${T.border}` }}>
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: T.text }}>{title}</div>
      {sub && <div style={{ fontSize: 11, color: T.dim, marginTop: 2 }}>{sub}</div>}
    </div>
    {actions && <div style={{ display: "flex", gap: 6, alignItems: "center" }}>{actions}</div>}
  </div>
);

export const CardBody = ({ children, style }) => (
  <div style={{ padding: "14px 18px", ...style }}>{children}</div>
);

/* ── Badge ── */
export const Badge = ({ children, color = T.teal, bg }) => (
  <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 9px", borderRadius: 20, fontSize: 10.5, fontWeight: 700, color, background: bg || `${color}22`, border: `1px solid ${color}33`, whiteSpace: "nowrap" }}>
    {children}
  </span>
);

/* ── Button ── */
export const Btn = ({ children, primary, small, onClick, style }) => (
  <button onClick={onClick} style={{ padding: small ? "5px 12px" : "7px 15px", borderRadius: 7, fontSize: small ? 11.5 : 12.5, fontWeight: 600, cursor: "pointer", border: primary ? "none" : `1px solid ${T.border2}`, background: primary ? T.teal : "rgba(0,0,0,0.05)", color: primary ? "#ffffff" : "rgba(15,23,42,0.65)", fontFamily: "'DM Sans',sans-serif", transition: "all .15s", ...style }}>
    {children}
  </button>
);

/* ── Progress Bar ── */
export const ProgBar = ({ label, val, target, color, stateVal, showVs }) => {
  const pct = val / target >= 1 ? "✓" : val / target >= 0.8 ? "~" : "↓";
  const statusColor = val >= target ? T.teal : val / target >= 0.8 ? T.amber : T.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 9 }}>
      <span style={{ fontSize: 12, color: "rgba(15,23,42,0.6)", minWidth: 190 }}>{label}</span>
      <div style={{ flex: 1, height: 6, background: "rgba(0,0,0,0.07)", borderRadius: 3, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${val}%`, background: color || statusColor, borderRadius: 3 }} />
        {stateVal && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${stateVal}%`, width: 1.5, background: "rgba(0,0,0,0.2)" }} />}
        {target && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${target}%`, width: 1.5, background: "rgba(0,0,0,0.1)" }} />}
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color: color || statusColor, minWidth: 36, textAlign: "right" }}>{val}%</span>
      <span style={{ fontSize: 10, padding: "1px 6px", borderRadius: 8, background: `${statusColor}22`, color: statusColor, minWidth: 20, textAlign: "center" }}>{pct}</span>
      {showVs && <span style={{ fontSize: 10, color: T.dim, minWidth: 60 }}>T: {target}%</span>}
    </div>
  );
};

/* ── Status Badge ── */
export const StatusBadge = ({ status }) => {
  const cfg = { "Completed": [T.teal, T.tealBg], "In Progress": [T.amber, "rgba(217,119,6,0.1)"], "Overdue": [T.red, "rgba(220,38,38,0.1)"] };
  const [col, bg] = cfg[status] || [T.dim, "rgba(0,0,0,.06)"];
  return <Badge color={col} bg={bg}>{status}</Badge>;
};

/* ── KPI Strip ── */
export const KpiStrip = ({ items }) => (
  <div className="kpi-strip" style={{ display: "grid", gridTemplateColumns: `repeat(${items.length},1fr)`, gap: 1, background: T.border, borderRadius: 12, overflow: "hidden", border: `1px solid ${T.border}`, marginBottom: 22 }}>
    {items.map((kpi, i) => (
      <div key={i} style={{ background: T.surface, padding: "16px 18px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: kpi.accent }} />
        <div style={{ fontSize: 9.5, fontWeight: 700, color: T.dim, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 7 }}>{kpi.label}</div>
        <div className="syne" style={{ fontSize: 28, fontWeight: 800, color: T.text, lineHeight: 1, marginBottom: 4 }}>{kpi.value}</div>
        <div style={{ fontSize: 10.5, color: kpi.upTrend ? T.teal : kpi.downTrend ? T.red : T.dim }}>{kpi.delta}</div>
      </div>
    ))}
  </div>
);

/* ── Modal Wrapper ── */
export const Modal = ({ title, open, onClose, children, width = 500 }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 8000, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#ffffff", border: `1px solid ${T.border2}`, borderRadius: 14, padding: 28, width, maxWidth: "94vw", maxHeight: "88vh", overflowY: "auto", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div className="syne" style={{ fontSize: 16, fontWeight: 800, color: T.text }}>{title}</div>
          <button onClick={onClose} style={{ cursor: "pointer", background: "none", border: "none", color: "rgba(15,23,42,.35)", fontSize: 22, lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

/* ── Form Helpers ── */
export const MfGroup = ({ label, children }) => (
  <div style={{ marginBottom: 13 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", color: T.dim, marginBottom: 5 }}>{label}</label>
    {children}
  </div>
);

const inputBase = { width: "100%", padding: "9px 12px", borderRadius: 8, background: "rgba(0,0,0,.03)", border: `1px solid ${T.border2}`, color: T.text, fontFamily: "'DM Sans',sans-serif", fontSize: 13, outline: "none" };
export const MfInput    = ({ placeholder, type = "text", value, onChange }) => <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={inputBase} />;
export const MfSelect   = ({ children }) => <select style={{ ...inputBase, color: "rgba(15,23,42,.75)", cursor: "pointer" }}>{children}</select>;
export const MfTextarea = ({ placeholder, rows = 3 }) => <textarea placeholder={placeholder} rows={rows} style={{ ...inputBase, resize: "vertical" }} />;

export const MfActions = ({ onClose, submitLabel = "Save" }) => (
  <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 18 }}>
    <Btn onClick={onClose}>Cancel</Btn>
    <Btn primary onClick={onClose}>{submitLabel}</Btn>
  </div>
);

/* ── Spark Line ── */
export const SparkLine = ({ data, color }) => {
  const max = Math.max(...data);
  const h = 22;
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: h }}>
      {data.map((v, i) => (
        <div key={i} style={{ width: 5, height: Math.round(v / max * h), background: color, borderRadius: 1, opacity: 0.3 + 0.7 * (i / (data.length - 1)) }} />
      ))}
    </div>
  );
};

/* ── Chart Tooltip ── */
export const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#ffffff", border: `1px solid ${T.border2}`, borderRadius: 8, padding: "10px 14px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)" }}>
      <div style={{ fontSize: 11, color: T.dim, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 12, fontWeight: 700, color: p.stroke || p.fill, marginBottom: 2 }}>{p.name}: {p.value}%</div>
      ))}
    </div>
  );
};

/* ── SVG LGA Map ── */
export const LGAMap = ({ selectedLGA, onSelectLGA, lgaData }) => {
  const lgaShapes = [
    { lga:"Nafada",   points:"165,20 278,16 292,68 236,81 182,70 163,48", cx:227, cy:48  },
    { lga:"Funakaye", points:"292,16 385,21 400,72 292,68",               cx:344, cy:43  },
    { lga:"Dukku",    points:"60,54 163,48 182,70 168,142 72,140 48,98",  cx:118, cy:100 },
    { lga:"Gombe",    points:"182,70 292,68 310,150 168,142",             cx:244, cy:110 },
    { lga:"Kwami",    points:"400,72 458,78 472,138 422,158 310,150 292,68", cx:382, cy:114 },
    { lga:"Yamaltu",  points:"458,78 516,92 530,150 472,155 472,138",    cx:500, cy:118 },
    { lga:"Akko",     points:"36,144 168,142 186,214 53,222 24,182",     cx:104, cy:185 },
    { lga:"Shongom",  points:"186,214 310,150 330,220 244,230",          cx:270, cy:194 },
    { lga:"Kaltungo", points:"422,158 472,155 500,204 454,226 356,220 334,182", cx:424, cy:194 },
    { lga:"Balanga",  points:"500,204 538,212 532,264 474,270 455,238 454,226", cx:498, cy:240 },
    { lga:"Billiri",  points:"53,222 244,230 232,270 70,274",            cx:150, cy:254 },
  ];
  const LGA_DATA = lgaData || [];
  const getColor = (lgaName) => {
    const d = LGA_DATA.find(x => x.lga === lgaName);
    if (!d) return "#1d5e40";
    if (d.score >= 85) return "#064e24";
    if (d.score >= 80) return "#14532d";
    if (d.score >= 70) return "#166534";
    if (d.score >= 60) return "#1d5e40";
    return "#7f3a12";
  };
  const getTextColor = (lgaName) => {
    const d = LGA_DATA.find(x => x.lga === lgaName);
    if (!d) return "#7ee8c0";
    if (d.score >= 80) return "#4ade80";
    if (d.score >= 70) return "#86efac";
    if (d.score >= 60) return "#7ee8c0";
    return "#fdba74";
  };
  return (
    <svg viewBox="0 0 560 295" width="100%" style={{ cursor: "pointer" }}>
      {lgaShapes.map(({ lga, points, cx, cy }) => {
        const d = LGA_DATA.find(x => x.lga === lga) || {};
        const isSelected = selectedLGA === lga;
        return (
          <g key={lga} onClick={() => onSelectLGA(lga)} style={{ transition: "opacity .2s" }}>
            <polygon points={points} fill={getColor(lga)} stroke={isSelected ? T.teal : T.bg} strokeWidth={isSelected ? 2.5 : 1.5} opacity={selectedLGA && !isSelected ? 0.7 : 1} />
            <text x={cx} y={cy} textAnchor="middle" fontSize={11} fontWeight={700} fill={getTextColor(lga)} fontFamily="DM Sans,sans-serif" style={{ pointerEvents: "none" }}>{lga}</text>
            <text x={cx} y={cy + 14} textAnchor="middle" fontSize={9.5} fill="rgba(15,23,42,.5)" fontFamily="DM Sans,sans-serif" style={{ pointerEvents: "none" }}>{d.score}%</text>
          </g>
        );
      })}
    </svg>
  );
};
