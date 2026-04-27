import { T } from "./constants";
import { MfGroup, MfSelect, MfInput, MfTextarea, MfActions } from "./components";

/* ── Upload Document ── */
export function ModalUpload({ onClose }) {
  return (
    <>
      <MfGroup label="Document Title"><MfInput placeholder="e.g. Updated ANC Protocol 2025" /></MfGroup>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Category"><MfSelect><option>Clinical SOP</option><option>QI Guideline</option><option>Job Aid</option><option>Training Material</option><option>Case Study</option></MfSelect></MfGroup>
        <MfGroup label="Disease Area"><MfSelect><option>MNCH</option><option>HIV</option><option>TB</option><option>Malaria</option><option>General QI</option></MfSelect></MfGroup>
      </div>
      <MfGroup label="Access Level"><MfSelect><option>All Facilities</option><option>Mentors Only</option><option>State Team Only</option></MfSelect></MfGroup>
      <MfGroup label="Description"><MfTextarea placeholder="Brief description of what this document covers…" /></MfGroup>
      <MfGroup label="File">
        <div style={{ border: `2px dashed ${T.border2}`, borderRadius: 10, padding: 24, textAlign: "center", cursor: "pointer", color: T.dim, fontSize: 13 }}>📎 Drop PDF / DOCX / XLSX here · Max 50 MB</div>
      </MfGroup>
      <MfActions onClose={onClose} submitLabel="Upload Document" />
    </>
  );
}

/* ── Export Report ── */
export function ModalExport({ onClose }) {
  return (
    <>
      <MfGroup label="Report Type"><MfSelect><option>Comprehensive QI State Report</option><option>LGA Performance Summary</option><option>Rapid Response Log</option><option>Mentorship Activity Report</option></MfSelect></MfGroup>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Period"><MfSelect><option>Q1 2025</option><option>Q4 2024</option><option>Full Year 2024</option></MfSelect></MfGroup>
        <MfGroup label="Format"><MfSelect><option>PDF</option><option>Excel (XLSX)</option><option>CSV</option><option>PowerPoint</option></MfSelect></MfGroup>
      </div>
      <MfActions onClose={onClose} submitLabel="↓ Generate Report" />
    </>
  );
}

/* ── Respond to Flag ── */
export function ModalRespond({ onClose }) {
  return (
    <>
      <div style={{ background: "rgba(248,113,113,.08)", border: "1px solid rgba(248,113,113,.2)", borderRadius: 9, padding: 12, marginBottom: 14, fontSize: 12.5, color: T.muted }}>
        <strong style={{ color: T.red }}>⚑ ARV supply chain disruption — Kwami PHC</strong><br />
        <span style={{ fontSize: 11 }}>Supply Chain · Kwami LGA · 3h ago</span>
      </div>
      <MfGroup label="Assign To"><MfSelect><option>Sule Garba — Dukku LGA Mentor</option><option>Fatima Mohammed — State Team</option><option>Ibrahim Bello — Nafada LGA Mentor</option></MfSelect></MfGroup>
      <MfGroup label="Response / Guidance"><MfTextarea placeholder="Provide technical guidance, link to resources, or schedule a virtual session…" rows={4} /></MfGroup>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Expected Resolution"><MfInput type="datetime-local" /></MfGroup>
        <MfGroup label="Update Status"><MfSelect><option>In Progress</option><option>Escalated</option><option>Resolved</option></MfSelect></MfGroup>
      </div>
      <MfActions onClose={onClose} submitLabel="Send Response" />
    </>
  );
}

/* ── Log Mentorship Session ── */
export function ModalLogSession({ onClose }) {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Facility"><MfSelect><option>Select…</option><option>Dukku PHC</option><option>Billiri GH</option><option>Nafada PHC</option></MfSelect></MfGroup>
        <MfGroup label="Session Mode"><MfSelect><option>Virtual (Video)</option><option>Onsite Visit</option><option>Phone Call</option></MfSelect></MfGroup>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Mentor"><MfSelect><option>Sule Garba</option><option>Fatima Mohammed</option><option>Ibrahim Bello</option></MfSelect></MfGroup>
        <MfGroup label="Session Date"><MfInput type="date" /></MfGroup>
      </div>
      <MfGroup label="Issues Identified"><MfTextarea placeholder="Key challenges discussed…" /></MfGroup>
      <MfGroup label="Agreed Action Plan"><MfTextarea placeholder="Actions with responsible persons and due dates…" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Save Session" />
    </>
  );
}

/* ── Schedule Peer Session ── */
export function ModalScheduleSession({ onClose }) {
  return (
    <>
      <MfGroup label="Session Title"><MfInput placeholder="e.g. Q2 2025 State-wide Innovation Showcase" /></MfGroup>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Session Type"><MfSelect><option>Quarterly Peer Review</option><option>Innovation Showcase</option><option>Disease Area Deep-dive</option><option>LGA-level Review</option></MfSelect></MfGroup>
        <MfGroup label="Scope"><MfSelect><option>State-wide (All LGAs)</option><option>Specific LGA</option><option>Disease Area Group</option></MfSelect></MfGroup>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Date & Time"><MfInput type="datetime-local" /></MfGroup>
        <MfGroup label="Platform"><MfSelect><option>Zoom</option><option>Google Meet</option><option>Microsoft Teams</option></MfSelect></MfGroup>
      </div>
      <MfGroup label="Agenda / Topics"><MfTextarea placeholder="List key topics and presenters…" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Schedule & Invite" />
    </>
  );
}

/* ── Register Project ── */
export function ModalProject({ onClose }) {
  return (
    <>
      <MfGroup label="Project Title"><MfInput placeholder="e.g. Improving Skilled Birth Attendance — Kwami PHC" /></MfGroup>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="LGA"><MfSelect><option>Dukku</option><option>Billiri</option><option>Nafada</option><option>Kwami</option><option>Funakaye</option></MfSelect></MfGroup>
        <MfGroup label="Facility"><MfSelect><option>Select facility…</option><option>Dukku PHC</option><option>Billiri GH</option></MfSelect></MfGroup>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="Disease Area"><MfSelect><option>MNCH</option><option>HIV</option><option>TB</option><option>Malaria</option></MfSelect></MfGroup>
        <MfGroup label="PDSA Phase"><MfSelect><option>Plan</option><option>Do</option><option>Study</option><option>Act</option></MfSelect></MfGroup>
      </div>
      <MfGroup label="Problem Statement"><MfTextarea placeholder="Describe the problem with current baseline data…" /></MfGroup>
      <MfGroup label="Change Idea"><MfTextarea placeholder="What intervention is being tested?…" /></MfGroup>
      <MfActions onClose={onClose} submitLabel="Register Project" />
    </>
  );
}

/* ── Compare LGAs ── */
export function ModalCompare({ onClose }) {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <MfGroup label="LGA 1"><MfSelect><option>Dukku</option><option>Billiri</option><option>Gombe</option></MfSelect></MfGroup>
        <MfGroup label="LGA 2"><MfSelect><option>Funakaye</option><option>Nafada</option><option>Kwami</option></MfSelect></MfGroup>
      </div>
      <MfGroup label="Comparison Period"><MfSelect><option>Q1 2025</option><option>Q4 2024</option><option>Year-over-Year</option></MfSelect></MfGroup>
      <MfGroup label="Indicators to Compare">
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
          {["HIV Testing","TB Case Finding","ANC4+","Skilled Births","Malaria Mgmt"].map(ind => (
            <label key={ind} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: T.muted, cursor: "pointer" }}>
              <input type="checkbox" defaultChecked={ind !== "Skilled Births"} style={{ accentColor: T.teal }} /> {ind}
            </label>
          ))}
        </div>
      </MfGroup>
      <MfActions onClose={onClose} submitLabel="Generate Comparison" />
    </>
  );
}
