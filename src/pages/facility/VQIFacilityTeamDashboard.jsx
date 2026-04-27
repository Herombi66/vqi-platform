import { useState, useCallback } from "react";
import {
  LayoutDashboard, BarChart2, FlaskConical, MessageSquare,
  BookOpen, CheckSquare, ChevronRight
} from "lucide-react";

import { FONT_STYLE, A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, RED } from "./constants";
import { PAGE_TITLES, CTX_CONFIG } from "./constants";
import { Btn, Modal } from "./components";

import {
  ModalFlag, ModalSubmit, ModalHistory, ModalNewProject,
  ModalIdeaToMentor, ModalSharePost, ModalAddAction, ModalContactMentor
} from "./Modals";

import DashboardView  from "./views/DashboardView";
import DataView       from "./views/DataView";
import ProjectsView   from "./views/ProjectsView";
import ForumView      from "./views/ForumView";
import ResourcesView  from "./views/ResourcesView";
import ActionsView    from "./views/ActionsView";

/* ── Sidebar Nav Config ── */
const NAV = [
  { id:"dashboard", label:"Dashboard",          icon:LayoutDashboard, section:"My Facility"  },
  { id:"data",      label:"Enter Monthly Data", icon:BarChart2,        section:null           },
  { id:"projects",  label:"My QI Projects",     icon:FlaskConical,     section:null, badge:"3", badgeType:"amber" },
  { id:"forum",     label:"Peer Forum",          icon:MessageSquare,   section:"Learn", badge:"New", badgeType:"green" },
  { id:"resources", label:"Resources",           icon:BookOpen,         section:null           },
  { id:"actions",   label:"My Action Plans",     icon:CheckSquare,      section:"Support", badge:"4", badgeType:"red" },
];

/* ── Root App ── */
export default function App() {
  const [page,  setPage]  = useState("dashboard");
  const [modal, setModal] = useState(null);

  const openModal  = useCallback(id => { if (id) setModal(id); }, []);
  const closeModal = useCallback(()  => setModal(null), []);

  const ctx = CTX_CONFIG[page] || CTX_CONFIG.dashboard;

  const MODAL_MAP = {
    flag:       { title:"🚩 Raise a Rapid Response Flag", titleColor:RED,
                  el:<ModalFlag onClose={closeModal} /> },
    submit:     { title:"Submit Monthly Data — March 2025",
                  el:<ModalSubmit onClose={closeModal} /> },
    history:    { title:"Submission History",
                  el:<ModalHistory onClose={closeModal} /> },
    newProject: { title:"Start New QI Project",
                  el:<ModalNewProject onClose={closeModal} /> },
    idea:       { title:"Submit Change Idea to Mentor",
                  el:<ModalIdeaToMentor onClose={closeModal} /> },
    post:       { title:"💡 Share an Innovation",
                  el:<ModalSharePost onClose={closeModal} /> },
    addAction:  { title:"Add Action Plan Item",
                  el:<ModalAddAction onClose={closeModal} /> },
    contact:    { title:"Contact Your Mentor", width:400,
                  el:<ModalContactMentor onClose={closeModal} onRaiseFlag={()=>openModal("flag")} /> },
  };

  const renderPage = () => {
    const props = { onNav:setPage, onModal:openModal };
    switch (page) {
      case "dashboard": return <DashboardView  {...props} />;
      case "data":      return <DataView       {...props} />;
      case "projects":  return <ProjectsView   {...props} />;
      case "forum":     return <ForumView      {...props} />;
      case "resources": return <ResourcesView  {...props} />;
      case "actions":   return <ActionsView    {...props} />;
      default:          return <DashboardView  {...props} />;
    }
  };

  const m = modal ? MODAL_MAP[modal] : null;

  return (
    <>
      <style>{FONT_STYLE}</style>
      <div style={{ fontFamily:"'Nunito',sans-serif", background:BG, minHeight:"100vh", color:TXT }}>

        {/* ── TOPBAR ── */}
        <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:900, height:54, background:WH, borderBottom:`2px solid ${BRD}`, display:"flex", alignItems:"center", padding:"0 20px", gap:12, boxShadow:"0 1px 6px rgba(0,0,0,.04)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, paddingRight:16, borderRight:`2px solid ${BRD}` }}>
            <div style={{ width:34, height:34, background:AB, border:`2px solid ${AD}`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🏥</div>
            <div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:800, color:TXT, lineHeight:1.2 }}>Dukku PHC</div>
              <div style={{ fontSize:10, color:A, fontWeight:700, letterSpacing:".03em" }}>Dukku LGA · Gombe State</div>
            </div>
          </div>
          <div style={{ fontSize:12, color:MUT, display:"flex", alignItems:"center", gap:5 }}>
            Facility Team <ChevronRight size={12} /> <strong style={{ color:A, fontWeight:800 }}>{PAGE_TITLES[page]}</strong>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ background:AB, border:`2px solid ${AD}`, borderRadius:8, padding:"5px 13px", fontSize:12, fontWeight:800, color:A }}>Q1 2025 · March</div>
            <Btn onClick={()=>openModal(ctx.ghostM||"history")}>{ctx.ghost}</Btn>
            <Btn amber onClick={()=>openModal(ctx.mainM)}>{ctx.main}</Btn>
            <div style={{ width:34, height:34, borderRadius:"50%", background:AB, border:`2px solid ${AD}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, color:A }}>FN</div>
          </div>
        </div>

        {/* ── LAYOUT ── */}
        <div style={{ display:"flex", paddingTop:54, minHeight:"100vh" }}>

          {/* ── SIDEBAR ── */}
          <nav style={{ width:204, flexShrink:0, background:WH, borderRight:`2px solid ${BRD}`, position:"fixed", top:54, left:0, height:"calc(100vh - 54px)", display:"flex", flexDirection:"column", overflowY:"auto", zIndex:100 }}>
            <div style={{ padding:"18px 16px 14px", borderBottom:`2px solid ${BRD}` }}>
              <div style={{ width:44, height:44, background:AB, border:`2px solid ${AD}`, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:9 }}>🏥</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:800, color:TXT }}>Dukku PHC</div>
              <div style={{ fontSize:11, color:A, fontWeight:700, marginTop:2 }}>Dukku LGA · Gombe State</div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:4, marginTop:8, background:AB, border:`2px solid ${AD}`, borderRadius:20, padding:"3px 10px", fontSize:10.5, fontWeight:800, color:"#92400e" }}>
                <span style={{ fontSize:7, color:A }}>●</span> Facility QI Team
              </div>
            </div>

            <div style={{ padding:"10px 10px", flex:1 }}>
              {NAV.map(item => {
                const Icon = item.icon;
                const isActive = page === item.id;
                const badgeBg  = { red:`${RED}1a`, amber:AB2, green:"#dcfce7" }[item.badgeType];
                const badgeCol = { red:RED, amber:"#a16207", green:"#15803d" }[item.badgeType];
                return (
                  <div key={item.id}>
                    {item.section && (
                      <div style={{ fontSize:9.5, fontWeight:900, color:DIM, textTransform:"uppercase", letterSpacing:".14em", padding:"10px 8px 5px" }}>
                        {item.section}
                      </div>
                    )}
                    <button
                      onClick={()=>setPage(item.id)}
                      style={{ display:"flex", alignItems:"center", gap:9, padding:"9px 10px", borderRadius:10, cursor:"pointer", marginBottom:2, color:isActive?A:DIM, fontSize:13, fontWeight:800, transition:"all .15s", position:"relative", border:isActive?`2px solid ${AD}`:"2px solid transparent", background:isActive?AB:"none", width:"100%", textAlign:"left", fontFamily:"'Nunito',sans-serif" }}
                    >
                      {isActive && <div style={{ position:"absolute", left:-1, top:"50%", transform:"translateY(-50%)", width:3, height:20, background:A, borderRadius:"0 3px 3px 0" }} />}
                      <Icon size={14} style={{ flexShrink:0 }} />
                      {item.label}
                      {item.badge && (
                        <span style={{ marginLeft:"auto", background:badgeBg, color:badgeCol, fontSize:9.5, fontWeight:900, padding:"2px 7px", borderRadius:10 }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Flag CTA */}
            <div style={{ padding:"12px 14px 14px" }}>
              <button
                onClick={()=>openModal("flag")}
                style={{ width:"100%", padding:"13px 16px", background:RED, color:WH, border:"none", borderRadius:12, fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:900, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:7, animation:"flag-pulse 3s infinite", letterSpacing:".01em" }}
              >
                🚩 Raise a Flag
              </button>
              <div style={{ fontSize:10, fontWeight:700, color:DIM, textAlign:"center", marginTop:5 }}>Request rapid response support</div>
            </div>

            {/* User Footer */}
            <div style={{ padding:"12px 14px", borderTop:`2px solid ${BRD}`, display:"flex", alignItems:"center", gap:9 }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:AB, border:`2px solid ${AD}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, color:A }}>FN</div>
              <div>
                <div style={{ fontSize:12.5, fontWeight:800, color:TXT }}>Fatima Nura</div>
                <div style={{ fontSize:10.5, color:MUT }}>QI Focal Person</div>
              </div>
            </div>
          </nav>

          {/* ── MAIN CONTENT ── */}
          <main style={{ marginLeft:204, flex:1, padding:"24px 26px 48px", minHeight:"calc(100vh - 54px)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
              <div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, color:TXT }}>
                  Dukku PHC — <em style={{ color:A, fontStyle:"normal" }}>{PAGE_TITLES[page]}</em>
                </div>
                <div style={{ fontSize:12, color:MUT, marginTop:3 }}>Mentor: Sule Garba · Next visit: 01 Apr 2025 · March 2025</div>
              </div>
            </div>
            {renderPage()}
          </main>
        </div>

        {/* ── MODAL ── */}
        {m && (
          <Modal title={m.title} open={true} onClose={closeModal} width={m.width||520} titleColor={m.titleColor}>
            {m.el}
          </Modal>
        )}
      </div>
    </>
  );
}
