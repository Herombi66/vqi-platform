import { useState, useCallback } from "react";
import {
  LayoutDashboard, Map, TrendingUp, AlertTriangle, FolderKanban,
  Users, BookOpen, Video, ChevronRight
} from "lucide-react";

import { fontStyle, T, pageTitles, ctxActions } from "./constants";
import { Btn, Modal } from "./components";

import {
  ModalUpload, ModalExport, ModalRespond, ModalLogSession,
  ModalScheduleSession, ModalProject, ModalCompare
} from "./Modals";

import OverviewView      from "./views/OverviewView";
import HeatMapView       from "./views/HeatMapView";
import AnalyticsView     from "./views/AnalyticsView";
import RapidResponseView from "./views/RapidResponseView";
import ProjectsView      from "./views/ProjectsView";
import MentorshipView    from "./views/MentorshipView";
import PolicyView        from "./views/PolicyView";
import PeerSessionsView  from "./views/PeerSessionsView";

/* ── Sidebar icon map ── */
const ICON_MAP = {
  LayoutDashboard, Map, TrendingUp, AlertTriangle,
  FolderKanban, Users, BookOpen, Video
};

const NAV_ITEMS = [
  { id:"overview",   label:"Overview",         icon:"LayoutDashboard", section:"Strategic"  },
  { id:"heatmap",    label:"LGA Heat Map",      icon:"Map",             section:null         },
  { id:"analytics",  label:"Trend Analytics",   icon:"TrendingUp",      section:null         },
  { id:"rapid",      label:"Rapid Response",    icon:"AlertTriangle",   section:"Operations", badge:"17", badgeRed:true },
  { id:"projects",   label:"QI Projects",       icon:"FolderKanban",    section:null,         badge:"84"               },
  { id:"mentorship", label:"Mentorship Log",    icon:"Users",           section:null         },
  { id:"policy",     label:"Policy Repository", icon:"BookOpen",        section:"Resources"  },
  { id:"peer",       label:"Peer Sessions",     icon:"Video",           section:null         },
];

/* ── Root App ── */
export default function App() {
  const [page,  setPage]  = useState("overview");
  const [modal, setModal] = useState(null);

  const openModal  = useCallback(id => setModal(id), []);
  const closeModal = useCallback(()  => setModal(null), []);

  const ctx = ctxActions[page] || ctxActions.overview;

  const MODAL_MAP = {
    upload:          ["Upload Policy / SOP",        <ModalUpload          onClose={closeModal} />],
    export:          ["Export Report",              <ModalExport          onClose={closeModal} />],
    respond:         ["Respond to Flag",            <ModalRespond         onClose={closeModal} />],
    logSession:      ["Log Mentorship Session",     <ModalLogSession      onClose={closeModal} />],
    scheduleSession: ["Schedule Peer Session",      <ModalScheduleSession onClose={closeModal} />],
    project:         ["Register New QI Project",    <ModalProject         onClose={closeModal} />],
    compare:         ["Compare LGAs",               <ModalCompare         onClose={closeModal} />],
  };

  const renderPage = () => {
    const props = { setPage, openModal };
    switch (page) {
      case "overview":   return <OverviewView      {...props} />;
      case "heatmap":    return <HeatMapView       {...props} />;
      case "analytics":  return <AnalyticsView     {...props} />;
      case "rapid":      return <RapidResponseView {...props} />;
      case "projects":   return <ProjectsView      {...props} />;
      case "mentorship": return <MentorshipView    {...props} />;
      case "policy":     return <PolicyView        {...props} />;
      case "peer":       return <PeerSessionsView  {...props} />;
      default:           return <OverviewView      {...props} />;
    }
  };

  return (
    <>
      <style>{fontStyle}</style>
      <div className="dm" style={{ background:T.bg, color:T.text, minHeight:"100vh", fontFamily:"'DM Sans',sans-serif" }}>

        {/* ── TOPBAR ── */}
        <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:900, height:52, background:"#ffffff", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", padding:"0 20px", gap:12 }}>
          <div className="syne" style={{ fontSize:15, fontWeight:800, color:T.text, paddingRight:18, borderRight:`1px solid ${T.border2}`, whiteSpace:"nowrap" }}>
            VQI <span style={{ color:T.teal }}>Platform</span>
          </div>
          <div style={{ fontSize:12, color:T.dim, display:"flex", alignItems:"center", gap:6 }}>
            Gombe State <ChevronRight size={12} /> <span style={{ color:T.teal, fontWeight:600 }}>{pageTitles[page]}</span>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:T.dim, marginRight:8 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:T.teal, animation:"pulse-dot 2s infinite" }} />
              Live · Updated 6 min ago
            </div>
            <Btn small onClick={() => openModal(ctx.ghostModal)}>{ctx.ghost}</Btn>
            <Btn small primary onClick={() => openModal(ctx.mainModal)}>{ctx.main}</Btn>
            <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg, ${T.teal}, #059669)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:800, color:"#fff" }}>AU</div>
          </div>
        </div>

        {/* ── LAYOUT ── */}
        <div style={{ display:"flex", paddingTop:52, minHeight:"100vh" }}>

          {/* ── SIDEBAR ── */}
          <nav className="sidebar-desktop" style={{ width:220, flexShrink:0, background:"#ffffff", borderRight:`1px solid ${T.border}`, position:"fixed", top:52, left:0, height:"calc(100vh - 52px)", display:"flex", flexDirection:"column", overflowY:"auto", zIndex:100 }}>
            <div style={{ padding:"20px 18px 16px", borderBottom:`1px solid ${T.border}` }}>
              <div style={{ fontSize:9.5, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".14em", marginBottom:5 }}>Gombe State</div>
              <div className="syne" style={{ fontSize:15, fontWeight:800, color:T.text, lineHeight:1.25 }}>VQI <span style={{ color:T.teal }}>Command</span><br />Center</div>
              <div style={{ fontSize:11, color:"rgba(15,23,42,.28)", marginTop:3 }}>150 facilities · 11 LGAs</div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:5, marginTop:10, background:T.tealBg, border:`1px solid ${T.tealBd}`, borderRadius:20, padding:"3px 10px", fontSize:10, fontWeight:600, color:T.teal }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:T.teal, animation:"pulse-dot 2s infinite" }} /> System Live
              </div>
            </div>

            <div style={{ padding:"12px 10px", flex:1 }}>
              {NAV_ITEMS.map(item => {
                const Icon     = ICON_MAP[item.icon];
                const isActive = page === item.id;
                return (
                  <div key={item.id}>
                    {item.section && <div style={{ fontSize:9, fontWeight:700, color:T.dim, textTransform:"uppercase", letterSpacing:".16em", padding:"12px 8px 5px" }}>{item.section}</div>}
                    <button
                      onClick={() => setPage(item.id)}
                      style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 10px", borderRadius:7, cursor:"pointer", marginBottom:1, color:isActive ? T.teal : T.muted, fontSize:13, fontWeight:isActive ? 500 : 400, transition:"all .15s", position:"relative", border:"none", background:isActive ? T.tealBg : "transparent", width:"100%", textAlign:"left", fontFamily:"'DM Sans',sans-serif" }}
                    >
                      {isActive && <div style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:18, background:T.teal, borderRadius:"0 2px 2px 0" }} />}
                      <Icon size={14} style={{ opacity:0.75, flexShrink:0 }} />
                      {item.label}
                      {item.badge && <span style={{ marginLeft:"auto", background:item.badgeRed ? "rgba(220,38,38,0.1)" : T.tealBg, color:item.badgeRed ? T.red : T.teal, fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:10 }}>{item.badge}</span>}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* User footer */}
            <div style={{ padding:"14px 16px", borderTop:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:9 }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg, ${T.teal}, #059669)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:800, color:"#fff", flexShrink:0 }}>AU</div>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:"rgba(15,23,42,.8)" }}>Abubakar Usman</div>
                <div style={{ fontSize:10, color:T.dim, marginTop:1 }}>State QI Coordinator</div>
              </div>
            </div>
          </nav>

          {/* ── MAIN CONTENT ── */}
          <main className="main-content" style={{ marginLeft:220, flex:1, padding:"24px 28px 48px", minHeight:"calc(100vh - 52px)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:22 }}>
              <div>
                <div className="syne" style={{ fontSize:20, fontWeight:800, color:T.text }}>
                  {pageTitles[page].split(" ").map((w,i,arr) => (
                    <span key={i}>{i === arr.length - 1 ? <span style={{ color:T.teal }}>{w}</span> : `${w} `}</span>
                  ))}
                </div>
                <div style={{ fontSize:12, color:T.dim, marginTop:4 }}>Gombe State · Q1 2025 · Last synced 14 min ago</div>
              </div>
            </div>
            {renderPage()}
          </main>
        </div>

        {/* ── MODALS ── */}
        {modal && MODAL_MAP[modal] && (
          <Modal title={MODAL_MAP[modal][0]} open={true} onClose={closeModal}>
            {MODAL_MAP[modal][1]}
          </Modal>
        )}
      </div>
    </>
  );
}
