import { Flag, AlertTriangle, CalendarDays, CheckCircle } from "lucide-react";
import { useState } from "react";
import { G, WH, BRD, BRD2, TXT, MUT, DIM, TEAL, AMBER, RED, BLUE } from "./constants";
import { Btn, Badge, MfGroup, MfSelect, MfInput, MfTextarea, MfRow, MfActions } from "./components";

/* ── Schedule Visit ── */
export function ModalSchedule({ onClose }) {
  return (
    <>
      <MfGroup label="Facility">
        <MfSelect><option>Select facility…</option><option>Dukku PHC</option><option>Kalam PHC</option><option>Bima PHC</option><option>Gwio-Kura HC</option><option>Waziri PHC</option></MfSelect>
      </MfGroup>
      <MfRow>
        <MfGroup label="Visit Type"><MfSelect><option>Virtual (Video Call)</option><option>Onsite Visit</option><option>Phone Check-in</option></MfSelect></MfGroup>
        <MfGroup label="Date & Time"><MfInput type="datetime-local" /></MfGroup>
      </MfRow>
      <MfGroup label="Focus Areas">
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:4 }}>
          {["ANC/MNCH","HIV Testing","TB Case Finding","PDSA Coaching","Data Quality"].map(f=>(
            <label key={f} style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#666", cursor:"pointer" }}>
              <input type="checkbox" defaultChecked={f==="ANC/MNCH"} style={{ accentColor:G }} /> {f}
            </label>
          ))}
        </div>
      </MfGroup>
      <MfGroup label="Preparation Notes"><MfTextarea placeholder="What to review before the visit…" /></MfGroup>
      <MfRow>
        <MfGroup label="Duration"><MfSelect><option>30 min</option><option>45 min</option><option selected>60 min</option><option>90 min</option></MfSelect></MfGroup>
        <MfGroup label="Notify Facility?"><MfSelect><option>Yes — SMS</option><option>Yes — Email</option><option>No notification</option></MfSelect></MfGroup>
      </MfRow>
      <MfActions onClose={onClose} submitLabel="Schedule Visit" />
    </>
  );
}

/* ── Log Session ── */
export function ModalLogSession({ onClose }) {
  return (
    <>
      <MfRow>
        <MfGroup label="Facility"><MfSelect><option>Dukku PHC</option><option>Kalam PHC</option><option>Bage PHC</option><option>Tumu PHC</option></MfSelect></MfGroup>
        <MfGroup label="Mode"><MfSelect><option>Virtual</option><option>Onsite</option><option>Phone</option></MfSelect></MfGroup>
      </MfRow>
      <MfRow>
        <MfGroup label="Session Date"><MfInput type="date" defaultValue="2025-03-25" /></MfGroup>
        <MfGroup label="Duration (min)"><MfInput type="number" defaultValue="60" /></MfGroup>
      </MfRow>
      <MfGroup label="Issues Identified"><MfTextarea placeholder="Key challenges discussed during this session…" /></MfGroup>
      <MfGroup label="Positive Findings"><MfTextarea placeholder="What is working well at this facility?…" /></MfGroup>
      <MfGroup label="Agreed Action Plan"><MfTextarea placeholder="List agreed actions, responsible persons, and due dates…" /></MfGroup>
      <MfRow>
        <MfGroup label="PDSA Phase Reviewed"><MfSelect><option>N/A</option><option>Plan</option><option>Do</option><option>Study</option><option>Act</option></MfSelect></MfGroup>
        <MfGroup label="Follow-up Date"><MfInput type="date" /></MfGroup>
      </MfRow>
      <MfActions onClose={onClose} submitLabel="Save Session" />
    </>
  );
}

/* ── Register New PDSA Project ── */
export function ModalNewPdsa({ onClose }) {
  return (
    <>
      <MfGroup label="Project Title"><MfInput placeholder="e.g. Improving ANC4+ Coverage — Dukku PHC" /></MfGroup>
      <MfRow>
        <MfGroup label="Facility"><MfSelect><option>Dukku PHC</option><option>Kalam PHC</option><option>Bage PHC</option></MfSelect></MfGroup>
        <MfGroup label="Disease Area"><MfSelect><option>MNCH</option><option>HIV</option><option>TB</option><option>Malaria</option></MfSelect></MfGroup>
      </MfRow>
      <MfGroup label="Problem Statement"><MfTextarea placeholder="Describe the problem with current baseline data…" /></MfGroup>
      <MfGroup label="Root Cause Analysis Summary"><MfTextarea placeholder="Key root causes identified (fishbone / 5-Whys)…" /></MfGroup>
      <MfGroup label="Change Idea to Test"><MfTextarea placeholder="What specific intervention will be implemented?…" /></MfGroup>
      <MfRow>
        <MfGroup label="Starting PDSA Phase"><MfSelect><option>Plan</option><option>Do</option></MfSelect></MfGroup>
        <MfGroup label="Start Date"><MfInput type="date" /></MfGroup>
      </MfRow>
      <MfActions onClose={onClose} submitLabel="Register Project" />
    </>
  );
}

/* ── Add Action ── */
export function ModalNewAction({ onClose }) {
  return (
    <>
      <MfGroup label="Action Description"><MfTextarea placeholder="Describe exactly what needs to be done…" /></MfGroup>
      <MfRow>
        <MfGroup label="Facility"><MfSelect><option>Select…</option><option>Dukku PHC</option><option>Kalam PHC</option></MfSelect></MfGroup>
        <MfGroup label="Responsible Person"><MfInput placeholder="Name and role" /></MfGroup>
      </MfRow>
      <MfRow>
        <MfGroup label="Due Date"><MfInput type="date" /></MfGroup>
        <MfGroup label="Priority"><MfSelect><option>High</option><option>Medium</option><option>Low</option></MfSelect></MfGroup>
      </MfRow>
      <MfGroup label="Related Session">
        <MfSelect><option>Dukku PHC — 18 Mar (Virtual)</option><option>Kalam PHC — 15 Mar (Onsite)</option></MfSelect>
      </MfGroup>
      <MfActions onClose={onClose} submitLabel="Add Action" />
    </>
  );
}

/* ── Respond to Flag ── */
export function ModalRespond({ onClose, flag }) {
  return (
    <>
      {flag && (
        <div style={{ background:"#fff7ed", border:`1.5px solid #fed7aa`, borderRadius:9, padding:12, marginBottom:14, fontSize:12.5, color:"#92400e" }}>
          <strong>🚩 {flag.title}</strong><br />
          <span style={{ fontSize:11 }}>{flag.fac} · {flag.cat} · {flag.time}</span><br />
          <span style={{ display:"block", marginTop:5, fontSize:11.5 }}>{flag.body}</span>
        </div>
      )}
      <MfGroup label="Your Response / Guidance"><MfTextarea placeholder="Provide technical guidance, link to resources, or schedule a virtual call…" rows={4} /></MfGroup>
      <MfRow>
        <MfGroup label="Action Required"><MfInput placeholder="e.g. Contact LGA pharmacist immediately" /></MfGroup>
        <MfGroup label="Escalate to State?"><MfSelect><option>No — handle at LGA level</option><option>Yes — notify State Coordinator</option></MfSelect></MfGroup>
      </MfRow>
      <MfRow>
        <MfGroup label="Schedule Follow-up?"><MfSelect><option>No</option><option>Yes — within 2 hours</option><option>Yes — today</option><option>Yes — tomorrow</option></MfSelect></MfGroup>
        <MfGroup label="Update Status"><MfSelect><option>In Progress</option><option>Escalated</option><option>Resolved</option></MfSelect></MfGroup>
      </MfRow>
      <MfActions onClose={onClose} submitLabel="Send Response" />
    </>
  );
}

/* ── Escalate to State ── */
export function ModalEscalate({ onClose }) {
  return (
    <>
      <div style={{ background:"#fffbeb", border:`1.5px solid #fde68a`, borderRadius:9, padding:12, marginBottom:14, fontSize:12.5, color:"#a16207", fontWeight:600 }}>
        Escalation will immediately notify <strong>Abubakar Usman (State QI Coordinator)</strong> and flag this as requiring state-level intervention.
      </div>
      <MfGroup label="Select Flag to Escalate"><MfSelect><option>ARV stock-out — Kalam PHC (Urgent)</option><option>TB contact tracing backlog — Bima PHC</option></MfSelect></MfGroup>
      <MfGroup label="Reason for Escalation"><MfTextarea placeholder="Why can this not be resolved at LGA level? What resources or authority is needed from the state?…" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Escalate to State Team" />
    </>
  );
}

/* ── Share Resource ── */
export function ModalShareResource({ onClose }) {
  return (
    <>
      <MfGroup label="Select Resource"><MfSelect><option>WHO 4-Step QI Guide</option><option>PDSA Worksheet — Hausa</option><option>HIV Index Testing Job Aid</option></MfSelect></MfGroup>
      <MfGroup label="Share With">
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:4 }}>
          {["All 16 Facilities","Behind Target Only","Specific Facility"].map(f=>(
            <label key={f} style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#666", cursor:"pointer" }}>
              <input type="checkbox" defaultChecked={f==="Behind Target Only"} style={{ accentColor:G }} /> {f}
            </label>
          ))}
        </div>
      </MfGroup>
      <MfGroup label="Message (Optional)"><MfTextarea placeholder="Add a note to accompany this resource…" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Share Resource" />
    </>
  );
}

/* ── Share Change Idea ── */
export function ModalShareIdea({ onClose }) {
  return (
    <>
      <MfGroup label="Select Project"><MfSelect><option>ANC4+ CHP Escort System — Dukku PHC</option><option>TB Symptom Screening — Bage PHC</option><option>Immunisation Default Tracing — Tumu PHC</option></MfSelect></MfGroup>
      <MfGroup label="What Made This Work?"><MfTextarea placeholder="Key success factors, resources needed, and what you'd do differently…" /></MfGroup>
      <MfGroup label="Result Achieved"><MfInput placeholder="e.g. ANC4+ increased from 42% to 68% in 8 weeks" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Share to State Repository" />
    </>
  );
}

/* ── Export Report ── */
export function ModalExport({ onClose }) {
  return (
    <>
      <MfGroup label="Report Type"><MfSelect><option>LGA Performance Summary</option><option>Mentorship Activity Log</option><option>PDSA Progress Report</option><option>Rapid Response Log</option><option>Facility Trend Analysis</option></MfSelect></MfGroup>
      <MfRow>
        <MfGroup label="Period"><MfSelect><option>Q1 2025</option><option>Q4 2024</option><option>Full Year 2024</option></MfSelect></MfGroup>
        <MfGroup label="Format"><MfSelect><option>PDF</option><option>Excel (XLSX)</option><option>CSV</option></MfSelect></MfGroup>
      </MfRow>
      <MfGroup label="Facility Filter"><MfSelect><option>All 16 Facilities</option><option>Behind Target Only</option><option>Specific Facility</option></MfSelect></MfGroup>
      <MfActions onClose={onClose} submitLabel="↓ Generate Report" />
    </>
  );
}

/* ── Notifications ── */
export function ModalNotifications({ onClose }) {
  const notes = [
    { type:"danger",  icon:<Flag size={14}/>,          title:"Kalam PHC raised urgent flag",                sub:"ARV supply · 2h ago"          },
    { type:"warn",    icon:<AlertTriangle size={14}/>,  title:"6 action plans are overdue",                  sub:"across Dukku LGA"              },
    { type:"info",    icon:<CalendarDays size={14}/>,   title:"Upcoming: Gwio-Kura HC — today 09:00 AM",     sub:"Onsite supervision visit"      },
    { type:"success", icon:<CheckCircle size={14}/>,    title:"Dukku PHC completed all action plans",         sub:"From the 18 Mar session"       },
  ];
  const cfgs = {
    danger: [RED,  "#fef2f2", "#fecaca"],
    warn:   [AMBER,"#fffbeb", "#fde68a"],
    info:   [BLUE, "#eff6ff", "#bfdbfe"],
    success:[TEAL, "#f0fdf4", "#86efac"],
  };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
      {notes.map((n,i)=>{
        const [col,bg,bd] = cfgs[n.type];
        return (
          <div key={i} style={{ background:bg, border:`1.5px solid ${bd}`, borderRadius:10, padding:"10px 14px", display:"flex", gap:9, fontSize:12.5, color:col }}>
            <span style={{ flexShrink:0, marginTop:1 }}>{n.icon}</span>
            <div><strong>{n.title}</strong><div style={{ fontSize:11, marginTop:2, opacity:.8 }}>{n.sub}</div></div>
          </div>
        );
      })}
      <div style={{ display:"flex", justifyContent:"flex-end", marginTop:8 }}>
        <Btn onClick={onClose}>Close</Btn>
      </div>
    </div>
  );
}
