import { useState, useCallback } from "react";
import {
  LayoutDashboard, Building2, CalendarDays, FlaskConical,
  CheckSquare, Flag, BookOpen, BarChart2, ChevronRight, Bell
} from "lucide-react";

import { FONT_STYLE, G, GA, GR, BG, WH, BRD, MUT, DIM, TXT, RED } from "./constants";
import { PAGE_TITLES, CTX_BTNS } from "./constants";
import { Btn, Badge, Modal } from "./components";

import {
  ModalSchedule, ModalLogSession, ModalNewPdsa, ModalNewAction,
  ModalRespond, ModalEscalate, ModalShareResource, ModalShareIdea,
  ModalExport, ModalNotifications
} from "./Modals";

import DashboardView     from "./views/DashboardView";
import FacilitiesView    from "./views/FacilitiesView";
import CalendarView      from "./views/CalendarView";
import PDSAView          from "./views/PDSAView";
import ActionsView       from "./views/ActionsView";
import RapidResponseView from "./views/RapidResponseView";
import ResourcesView     from "./views/ResourcesView";
import ReportsView       from "./views/ReportsView";

/* ── Sidebar Nav Config ── */
const NAV_ITEMS = [
  { id:"dashboard",  label:"My Dashboard",    icon:LayoutDashboard, section:"Overview"  },
  { id:"facilities", label:"Facility Status",  icon:Building2,       section:null        },
  { id:"calendar",   label:"Session Calendar", icon:CalendarDays,    section:"Mentoring" },
  { id:"pdsa",       label:"PDSA Cycles",      icon:FlaskConical,    section:null, badge:"8 active", badgeType:"green" },
  { id:"actions",    label:"Action Plans",     icon:CheckSquare,     section:null, badge:"6 due",    badgeType:"red"   },
  { id:"rapid",      label:"Rapid Response",   icon:Flag,            section:"Support", badge:"3",   badgeType:"red"   },
  { id:"resources",  label:"Resources",        icon:BookOpen,        section:null        },
  { id:"reports",    label:"Reports",          icon:BarChart2,       section:null        },
];

/* ── Root App ── */
export default function App() {
  const [page,        setPage]        = useState("dashboard");
  const [modal,       setModal]       = useState(null);
  const [respondFlag, setRespondFlag] = useState(null);

  const openModal  = useCallback(id => setModal(id), []);
  const closeModal = useCallback(()  => { setModal(null); setRespondFlag(null); }, []);

  const ctx = CTX_BTNS[page] || CTX_BTNS.dashboard;

  const MODAL_MAP = {
    schedule:      ["Schedule Mentoring Visit",       <ModalSchedule      onClose={closeModal} />],
    logSession:    ["Log Mentorship Session",         <ModalLogSession    onClose={closeModal} />],
    newPdsa:       ["Register New QI Project",        <ModalNewPdsa       onClose={closeModal} />],
    newAction:     ["Add Action Plan Item",           <ModalNewAction     onClose={closeModal} />],
    respond:       ["Respond to Flag",                <ModalRespond       onClose={closeModal} flag={respondFlag} />],
    escalate:      ["Escalate to State Team",         <ModalEscalate      onClose={closeModal} />],
    shareResource: ["Share Resource with Facilities", <ModalShareResource onClose={closeModal} />],
    shareIdea:     ["Share Change Idea to State",     <ModalShareIdea     onClose={closeModal} />],
    export:        ["Export Report",                  <ModalExport        onClose={closeModal} />],
    notifications: ["Notifications",                  <ModalNotifications onClose={closeModal} />],
  };

  const renderPage = () => {
    const props = { onNav:setPage, onModal:openModal };
    switch (page) {
      case "dashboard":  return <DashboardView     {...props} />;
      case "facilities": return <FacilitiesView    {...props} />;
      case "calendar":   return <CalendarView      {...props} />;
      case "pdsa":       return <PDSAView          {...props} />;
      case "actions":    return <ActionsView       {...props} />;
      case "rapid":      return <RapidResponseView {...props} />;
      case "resources":  return <ResourcesView     {...props} />;
      case "reports":    return <ReportsView       {...props} />;
      default:           return <DashboardView     {...props} />;
    }
  };

  return (
    <>
      <style>{FONT_STYLE}</style>
      <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:BG, minHeight:"100vh", color:TXT }}>

        {/* ── TOPBAR ── */}
        <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:900, height:54, background:WH, borderBottom:`1.5px solid ${BRD}`, display:"flex", alignItems:"center", padding:"0 22px", gap:12, boxShadow:"0 1px 6px rgba(0,0,0,.04)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:9, paddingRight:18, borderRight:`1.5px solid ${BRD}` }}>
            <div style={{ width:32, height:32, background:G, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:800, color:GR }}>VQ</div>
            <div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:800, color:TXT, lineHeight:1.2 }}>VQI Platform</div>
              <div style={{ fontSize:10, fontWeight:600, color:GR, letterSpacing:".04em" }}>LGA MENTOR</div>
            </div>
          </div>
          <div style={{ fontSize:12, color:DIM, display:"flex", alignItems:"center", gap:5 }}>
            Dukku LGA <ChevronRight size={12} />
            <strong style={{ color:G, fontWeight:800 }}>{PAGE_TITLES[page]}</strong>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
            <button
              onClick={()=>openModal("notifications")}
              style={{ position:"relative", width:34, height:34, border:`1.5px solid ${BRD}`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", background:"transparent", transition:"all .15s" }}
              onMouseEnter={e=>e.currentTarget.style.background=BG}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <Bell size={16} color={MUT} />
              <div style={{ position:"absolute", top:5, right:5, width:7, height:7, background:RED, borderRadius:"50%", border:`1.5px solid ${WH}` }} />
            </button>
            <Btn onClick={()=>openModal(ctx.ghostModal)}>{ctx.ghost}</Btn>
            <Btn primary onClick={()=>openModal(ctx.mainModal)}>{ctx.main}</Btn>
            <div style={{ width:34, height:34, borderRadius:"50%", background:`${GR}33`, border:`2px solid ${GR}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#166534" }}>SG</div>
          </div>
        </div>

        {/* ── LAYOUT ── */}
        <div style={{ display:"flex", paddingTop:54, minHeight:"100vh" }}>

          {/* ── SIDEBAR ── */}
          <nav style={{ width:224, flexShrink:0, background:G, position:"fixed", top:54, left:0, height:"calc(100vh - 54px)", display:"flex", flexDirection:"column", overflowY:"auto", zIndex:100 }}>
            <div style={{ padding:"20px 16px 16px", borderBottom:"1px solid rgba(255,255,255,.08)" }}>
              <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,.28)", textTransform:"uppercase", letterSpacing:".14em", marginBottom:5 }}>LGA Mentor Portal</div>
              <div style={{ fontSize:15, fontWeight:800, color:WH, lineHeight:1.3 }}>QI Mentorship<br/>Dashboard</div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:5, marginTop:10, background:`${GA}.14)`, border:`1px solid ${GA}.25)`, borderRadius:20, padding:"4px 11px", fontSize:11, fontWeight:700, color:GR }}>
                <span style={{ fontSize:7 }}>●</span> Dukku LGA · 16 Facilities
              </div>
            </div>

            <div style={{ padding:"12px 10px", flex:1 }}>
              {NAV_ITEMS.map((item) => {
                const Icon     = item.icon;
                const isActive = page === item.id;
                const badgeCol    = { red:`${GA}.18)`, green:`${GA}.18)`, amber:"rgba(251,191,36,.18)" }[item.badgeType];
                const badgeTxtCol = { red:"#fca5a5",   green:GR,          amber:"#fbbf24"              }[item.badgeType];
                return (
                  <div key={item.id}>
                    {item.section && (
                      <div style={{ fontSize:9, fontWeight:800, color:"rgba(255,255,255,.2)", textTransform:"uppercase", letterSpacing:".16em", padding:"12px 8px 5px" }}>
                        {item.section}
                      </div>
                    )}
                    <button
                      onClick={()=>setPage(item.id)}
                      style={{ display:"flex", alignItems:"center", gap:9, padding:"9px 10px", borderRadius:8, cursor:"pointer", marginBottom:1, color:isActive?GR:"rgba(255,255,255,.45)", fontSize:13, fontWeight:isActive?700:500, transition:"all .15s", position:"relative", border:"none", background:isActive?`${GA}.13)`:"transparent", width:"100%", textAlign:"left", fontFamily:"'Plus Jakarta Sans',sans-serif" }}
                    >
                      {isActive && <div style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:18, background:GR, borderRadius:"0 2px 2px 0" }} />}
                      <Icon size={14} style={{ opacity:.8, flexShrink:0 }} />
                      {item.label}
                      {item.badge && (
                        <span style={{ marginLeft:"auto", background:badgeCol, color:badgeTxtCol, fontSize:9.5, fontWeight:800, padding:"2px 7px", borderRadius:10 }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* User Footer */}
            <div style={{ padding:"14px 16px", borderTop:"1px solid rgba(255,255,255,.08)", display:"flex", alignItems:"center", gap:9 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:`${GA}.2)`, border:`2px solid ${GA}.35)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#166534" }}>SG</div>
              <div>
                <div style={{ fontSize:12.5, fontWeight:700, color:"rgba(255,255,255,.88)" }}>Sule Garba</div>
                <div style={{ fontSize:10.5, color:"rgba(255,255,255,.3)" }}>LGA QI Mentor · Dukku</div>
              </div>
            </div>
          </nav>

          {/* ── MAIN CONTENT ── */}
          <main style={{ marginLeft:224, flex:1, padding:"24px 28px 48px", minHeight:"calc(100vh - 54px)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:22 }}>
              <div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:21, fontWeight:800, color:TXT }}>
                  {PAGE_TITLES[page].split(" ").map((w,i,arr)=>(
                    <span key={i}>{i===arr.length-1 ? <em style={{ color:"#166534", fontStyle:"normal" }}>{w}</em> : `${w} `}</span>
                  ))}
                </div>
                <div style={{ fontSize:12, color:MUT, marginTop:4 }}>Dukku LGA · 16 facilities · March 2025</div>
              </div>
            </div>
            {renderPage()}
          </main>
        </div>

        {/* ── MODALS ── */}
        {modal && MODAL_MAP[modal] && (
          <Modal title={MODAL_MAP[modal][0]} open={true} onClose={closeModal} width={modal==="notifications" ? 420 : 520}>
            {MODAL_MAP[modal][1]}
          </Modal>
        )}
      </div>
    </>
  );
}
