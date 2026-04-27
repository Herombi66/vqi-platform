import { useState } from "react";
import { A, AB, AB2, AD, BG, WH, BRD, BRD2, TXT, MUT, DIM, GRN, RED, BLUE } from "./constants";
import { Alert, Btn, MfGroup, MfSelect, MfTextarea, MfInput, MfRow, MfActions, Badge } from "./components";

/* ── Raise a Flag ── */
export function ModalFlag({ onClose }) {
  const [priority, setPriority] = useState("urgent");
  const options = [
    { id:"urgent",  dot:RED,  label:"🔴 Urgent — needs response within 2 hours",  desc:"Patient safety risk, critical supply stock-out, immediate clinical guidance needed" },
    { id:"medium",  dot:A,    label:"🟡 Medium — needs response within 24 hours",  desc:"Equipment issue, protocol question, data problem with near-term impact"             },
    { id:"routine", dot:GRN,  label:"🟢 Routine — needs response within 3 days",   desc:"Training request, resource needed, general QI support"                              },
  ];
  return (
    <>
      <div style={{ background:"#fef2f2", border:`2px solid #fecaca`, borderRadius:10, padding:"12px 14px", marginBottom:16, fontSize:12.5, color:RED, fontWeight:600, lineHeight:1.5 }}>
        This will immediately alert <strong>Sule Garba (your LGA Mentor)</strong> and the State QI Team.
      </div>
      <MfGroup label="How urgent is this?">
        {options.map(o=>(
          <div key={o.id} onClick={()=>setPriority(o.id)} style={{ display:"flex", alignItems:"center", gap:10, padding:12, border:`2px solid ${priority===o.id?A:BRD}`, borderRadius:10, cursor:"pointer", marginBottom:8, background:priority===o.id?AB:WH, transition:"all .15s" }}>
            <div style={{ width:12, height:12, borderRadius:"50%", background:o.dot, flexShrink:0 }} />
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:TXT }}>{o.label}</div>
              <div style={{ fontSize:11, color:MUT, fontWeight:600 }}>{o.desc}</div>
            </div>
          </div>
        ))}
      </MfGroup>
      <MfGroup label="Category">
        <MfSelect><option>Supply Chain / Stock-out</option><option>Clinical Protocol Question</option><option>Equipment / Cold Chain Failure</option><option>QI Process Support</option><option>Data Reporting Issue</option><option>Patient Safety Concern</option><option>Other</option></MfSelect>
      </MfGroup>
      <MfGroup label="Describe the problem clearly">
        <MfTextarea placeholder="What is happening? When did it start? What has already been tried? How many patients are affected?…" rows={4} />
      </MfGroup>
      <MfGroup label="Attach evidence (optional)">
        <div style={{ border:`2px dashed ${AD}`, borderRadius:10, padding:18, textAlign:"center", cursor:"pointer", color:DIM, fontSize:12.5, fontWeight:700 }}>📷 Photo, document or screenshot · click to attach</div>
      </MfGroup>
      <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:18 }}>
        <Btn onClick={onClose}>Cancel</Btn>
        <Btn danger onClick={onClose}>🚩 Send Flag Now</Btn>
      </div>
    </>
  );
}

/* ── Submit Monthly Data ── */
export function ModalSubmit({ onClose }) {
  return (
    <>
      <Alert type="warning">
        <span>⚠</span>
        <div>Once submitted, data will be sent to your LGA Mentor and the State QI Dashboard. You can still request corrections from your mentor.</div>
      </Alert>
      <div style={{ background:BG, borderRadius:10, padding:14, marginBottom:14 }}>
        <div style={{ fontSize:12.5, fontWeight:800, color:TXT, marginBottom:8 }}>Summary — March 2025</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, fontSize:11.5, fontWeight:700, color:MUT }}>
          {[["ANC4+:","64%",A],["HIV Tests:","88%",GRN],["TB Cases:","52%",RED],["Skilled Births:","71%",A],["Immunisation:","80%",GRN],["Malaria RDT:","84%",GRN]].map(([l,v,c])=>(
            <div key={l}>{l} <span style={{ color:c }}>{v}</span></div>
          ))}
        </div>
      </div>
      <MfGroup label="Notes / Challenges This Month">
        <MfTextarea placeholder="Any data quality issues, supply problems, or context that your mentor should know?…" />
      </MfGroup>
      <MfActions onClose={onClose} label="Submit Data" />
    </>
  );
}

/* ── Submission History ── */
export function ModalHistory({ onClose }) {
  const hist = [
    { month:"February 2025", submitted:"4 Mar 2025", anc:"61%", hiv:"85%", tb:"48%", status:"Accepted" },
    { month:"January 2025",  submitted:"3 Feb 2025", anc:"58%", hiv:"82%", tb:"45%", status:"Accepted" },
    { month:"December 2024", submitted:"5 Jan 2025", anc:"54%", hiv:"78%", tb:"42%", status:"Accepted" },
    { month:"November 2024", submitted:"4 Dec 2024", anc:"51%", hiv:"74%", tb:"40%", status:"Accepted" },
  ];
  return (
    <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5 }}>
      <thead>
        <tr>
          {["Month","Submitted","ANC4+","HIV","TB","Status"].map(h=>(
            <th key={h} style={{ padding:"0 0 10px", textAlign:"left", fontSize:9.5, fontWeight:900, color:MUT, textTransform:"uppercase", letterSpacing:".07em", borderBottom:`2px solid ${BRD2}`, paddingRight:16 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {hist.map((r,i)=>(
          <tr key={i}>
            <td style={{ padding:"9px 16px 9px 0", fontWeight:700, color:TXT }}>{r.month}</td>
            <td style={{ paddingRight:16, color:MUT, fontSize:11.5 }}>{r.submitted}</td>
            <td style={{ color:A, fontWeight:800, paddingRight:16 }}>{r.anc}</td>
            <td style={{ color:GRN, fontWeight:800, paddingRight:16 }}>{r.hiv}</td>
            <td style={{ color:RED, fontWeight:800, paddingRight:16 }}>{r.tb}</td>
            <td><Badge color={GRN} bg="#dcfce7" small>{r.status}</Badge></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ── Start New QI Project ── */
export function ModalNewProject({ onClose }) {
  return (
    <>
      <MfGroup label="Project Title"><MfInput placeholder="e.g. Reducing Skilled Birth Attendance gaps at Dukku PHC" /></MfGroup>
      <MfRow>
        <MfGroup label="Disease Area"><MfSelect><option>MNCH / ANC</option><option>HIV</option><option>TB</option><option>Malaria</option><option>Immunisation</option></MfSelect></MfGroup>
        <MfGroup label="Starting Phase"><MfSelect><option>Plan (Problem Identification)</option><option>Do (Implementation)</option></MfSelect></MfGroup>
      </MfRow>
      <MfGroup label="What problem are you solving?"><MfTextarea placeholder="e.g. ANC4+ rate at Dukku PHC is 42% against 80% target. We need to understand why women are dropping out after ANC1." /></MfGroup>
      <MfGroup label="Your change idea (what will you test?)"><MfTextarea placeholder="e.g. Deploy 2 CHPs to do home visits to women who miss ANC2 within 2 weeks." /></MfGroup>
      <MfGroup label="Who is on your QI team?"><MfInput placeholder="Names and roles of team members" /></MfGroup>
      <MfActions onClose={onClose} label="Register Project" />
    </>
  );
}

/* ── Submit Change Idea to Mentor ── */
export function ModalIdeaToMentor({ onClose }) {
  return (
    <>
      <Alert type="info"><span>ℹ</span><div>Your idea will go directly to <strong>Sule Garba (LGA Mentor)</strong> for review and guidance before you implement.</div></Alert>
      <MfGroup label="Change Idea Title"><MfInput placeholder="Brief title for the idea" /></MfGroup>
      <MfGroup label="Problem Being Addressed"><MfTextarea placeholder="What problem does this solve? Include current data…" /></MfGroup>
      <MfGroup label="How Will It Work?"><MfTextarea placeholder="Describe the change step by step…" /></MfGroup>
      <MfRow>
        <MfGroup label="Related Project"><MfSelect><option>ANC4+ Improvement</option><option>HIV Linkage</option><option>TB Case Finding</option><option>New Project</option></MfSelect></MfGroup>
        <MfGroup label="Resources Needed"><MfInput placeholder="People, materials, time" /></MfGroup>
      </MfRow>
      <MfActions onClose={onClose} label="Send to Mentor" />
    </>
  );
}

/* ── Share Innovation Post ── */
export function ModalSharePost({ onClose }) {
  return (
    <>
      <MfGroup label="Title — what did you do?"><MfInput placeholder="e.g. How we reduced ANC dropout by 30% using CHPs" /></MfGroup>
      <MfGroup label="Tell the full story"><MfTextarea placeholder="What problem did you have? What change did you make? What happened? What would you advise other facilities?…" rows={4} /></MfGroup>
      <MfRow>
        <MfGroup label="Disease Area"><MfSelect><option>ANC / MNCH</option><option>HIV</option><option>TB</option><option>Malaria</option><option>QI General</option></MfSelect></MfGroup>
        <MfGroup label="Result Achieved"><MfInput placeholder="e.g. ANC4+ up from 42% to 68%" /></MfGroup>
      </MfRow>
      <MfGroup label="Resources needed (so others can replicate)"><MfInput placeholder="e.g. 2 CHP volunteers, 1 mobile phone, WhatsApp" /></MfGroup>
      <MfActions onClose={onClose} label="Post to Forum" />
    </>
  );
}

/* ── Add Action Plan Item ── */
export function ModalAddAction({ onClose }) {
  return (
    <>
      <MfGroup label="Action Description"><MfTextarea placeholder="Describe exactly what needs to be done…" /></MfGroup>
      <MfRow>
        <MfGroup label="Responsible Person"><MfInput placeholder="Name and role" /></MfGroup>
        <MfGroup label="Due Date"><MfInput type="date" /></MfGroup>
      </MfRow>
      <MfGroup label="Related QI Project">
        <MfSelect><option>ANC4+ Improvement</option><option>HIV Linkage</option><option>TB Case Finding</option><option>Not project-related</option></MfSelect>
      </MfGroup>
      <MfActions onClose={onClose} label="Add Action" />
    </>
  );
}

/* ── Contact Mentor ── */
export function ModalContactMentor({ onClose, onRaiseFlag }) {
  return (
    <div>
      <div style={{ background:BG, borderRadius:12, padding:18, marginBottom:16, display:"flex", gap:12, alignItems:"center" }}>
        <div style={{ width:50, height:50, borderRadius:"50%", background:"#133524", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:800, color:"#4ade80", flexShrink:0 }}>SG</div>
        <div>
          <div style={{ fontSize:14, fontWeight:800, color:TXT }}>Sule Garba</div>
          <div style={{ fontSize:12, color:MUT, marginTop:2, fontWeight:600 }}>LGA QI Mentor · Dukku LGA</div>
          <div style={{ fontSize:11.5, color:A, fontWeight:700, marginTop:4 }}>Available Mon–Fri · 8am–5pm WAT</div>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        <Btn amber full>📱 Call +234 803 xxx xxxx</Btn>
        <Btn full onClick={()=>{ onClose(); onRaiseFlag(); }}>🚩 Raise a Formal Flag</Btn>
      </div>
    </div>
  );
}
