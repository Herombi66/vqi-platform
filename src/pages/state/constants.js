/* ── Google Fonts & Global Styles ── */
export const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f8fafc; color: #0f172a; }
  .syne { font-family: 'Syne', sans-serif; }
  .dm { font-family: 'DM Sans', sans-serif; }
  @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:.3} }
  @keyframes slide-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .page-enter { animation: slide-in .22s ease forwards; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(0,0,0,.1); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,.2); }

  @media (max-width: 1024px) {
    .sidebar-desktop { display: none !important; }
    .main-content { margin-left: 0 !important; }
    .grid-2col { grid-template-columns: 1fr !important; }
    .grid-3col { grid-template-columns: 1fr !important; }
    .grid-4col { grid-template-columns: repeat(2, 1fr) !important; }
    .kpi-strip { grid-template-columns: repeat(3, 1fr) !important; }
  }
  @media (max-width: 640px) {
    .grid-4col { grid-template-columns: 1fr !important; }
    .kpi-strip { grid-template-columns: repeat(2, 1fr) !important; }
  }
`;

/* ── Design Tokens ── */
export const T = {
  bg:      "#f8fafc",
  surface: "#ffffff",
  surface2:"#f1f5f9",
  border:  "rgba(0,0,0,0.08)",
  border2: "rgba(0,0,0,0.12)",
  text:    "#0f172a",
  muted:   "rgba(15,23,42,0.6)",
  dim:     "rgba(15,23,42,0.4)",
  teal:    "#0d9488",
  tealBg:  "rgba(13,148,136,0.1)",
  tealBd:  "rgba(13,148,136,0.2)",
  amber:   "#d97706",
  red:     "#dc2626",
  blue:    "#2563eb",
  purple:  "#7c3aed",
};

/* ── LGA Data ── */
export const LGA_DATA = [
  { lga:"Shongom",  score:88, trend:[58,64,72,80,88], flags:0, hiv:92, tb:79, malaria:90, mnch:84, anc:78, color:"#4ade80"  },
  { lga:"Billiri",  score:84, trend:[65,70,76,80,84], flags:0, hiv:88, tb:76, malaria:84, mnch:86, anc:74, color:"#4ade80"  },
  { lga:"Gombe",    score:82, trend:[62,68,74,78,82], flags:0, hiv:86, tb:72, malaria:80, mnch:79, anc:72, color:"#4ade80"  },
  { lga:"Dukku",    score:78, trend:[58,62,68,72,78], flags:1, hiv:80, tb:64, malaria:76, mnch:68, anc:64, color:"#86efac"  },
  { lga:"Kaltungo", score:75, trend:[62,64,68,72,75], flags:1, hiv:76, tb:68, malaria:78, mnch:72, anc:66, color:"#86efac"  },
  { lga:"Akko",     score:74, trend:[56,60,64,70,74], flags:2, hiv:74, tb:62, malaria:84, mnch:72, anc:62, color:"#86efac"  },
  { lga:"Kwami",    score:73, trend:[50,55,62,68,73], flags:3, hiv:78, tb:60, malaria:80, mnch:68, anc:60, color:"#86efac"  },
  { lga:"Yamaltu",  score:69, trend:[48,52,58,64,69], flags:1, hiv:70, tb:56, malaria:72, mnch:66, anc:58, color:"#fbbf24"  },
  { lga:"Balanga",  score:67, trend:[45,50,56,62,67], flags:2, hiv:66, tb:54, malaria:68, mnch:62, anc:55, color:"#fbbf24"  },
  { lga:"Nafada",   score:61, trend:[40,44,50,56,61], flags:2, hiv:68, tb:48, malaria:60, mnch:58, anc:48, color:"#fb923c"  },
  { lga:"Funakaye", score:56, trend:[36,38,44,50,56], flags:5, hiv:54, tb:38, malaria:52, mnch:49, anc:40, color:"#f87171"  },
];

/* ── Trend Chart Data ── */
export const TREND_DATA = [
  { q:"Q2'23", HIV:48,TB:34,Malaria:44,MNCH:42 },
  { q:"Q3'23", HIV:54,TB:37,Malaria:50,MNCH:46 },
  { q:"Q4'23", HIV:61,TB:42,Malaria:56,MNCH:51 },
  { q:"Q1'24", HIV:67,TB:47,Malaria:62,MNCH:57 },
  { q:"Q2'24", HIV:72,TB:52,Malaria:67,MNCH:62 },
  { q:"Q3'24", HIV:77,TB:57,Malaria:71,MNCH:66 },
  { q:"Q1'25", HIV:82,TB:62,Malaria:73,MNCH:70 },
];

/* ── Rapid Response Flags ── */
export const RR_FLAGS = {
  urgent: [
    { title:"ARV supply chain disruption — stock-out in 5 days", fac:"Kwami PHC", lga:"Kwami", cat:"Supply Chain", time:"3h ago", body:"67 patients on ART at risk. Stock runs out in 5 days. Procurement request submitted, no approval yet." },
    { title:"Maternal death — root cause analysis urgently needed", fac:"Funakaye PHC", lga:"Funakaye", cat:"Patient Safety", time:"5h ago", body:"Maternal death this morning. Facility requests immediate RCA support and MoH reporting guidance." },
    { title:"Immunisation cold chain failure — vaccines at risk", fac:"Yamaltu PHC", lga:"Yamaltu", cat:"Equipment", time:"6h ago", body:"Solar refrigerator malfunction. Temp rose to 12°C for 3 hours. ~180 vaccine doses at risk." },
    { title:"PMTCT — HIV+ mother refusing ARVs at 32 weeks", fac:"Nafada PHC", lga:"Nafada", cat:"Clinical Protocol", time:"8h ago", body:"Needs immediate counselling support and ethical guidance on patient autonomy." },
    { title:"TB contact tracing backlog — 84 contacts unscreened", fac:"Balanga PHC", lga:"Balanga", cat:"QI Process", time:"10h ago", body:"84 household contacts of confirmed TB cases not screened in over 30 days." },
  ],
  medium: [
    { title:"PMTCT protocol clarification — Option B+ in labour", fac:"Gombe GH", lga:"Gombe", cat:"Clinical Protocol", time:"12h ago", body:"Nurse-midwife needs guidance on same-day ART initiation for a client who arrived in labour." },
    { title:"Malaria RDT stock running low — 6 days remaining", fac:"Akko PHC", lga:"Akko", cat:"Supply Chain", time:"14h ago", body:"Request submitted 3 weeks ago with no response from LGA warehouse." },
    { title:"Data quality — duplicate facility code in DHIS2", fac:"Kaltungo HC", lga:"Kaltungo", cat:"Data Reporting", time:"16h ago", body:"Facility appears twice in DHIS2. Reports being split across both entries, causing underreporting." },
  ],
  routine: [
    { title:"PDSA documentation form not loading on Android tablet", fac:"Shongom PHC", lga:"Shongom", cat:"Data Reporting", time:"1d ago", body:"Team reverting to paper. Requesting IT support or alternative entry method." },
    { title:"Request for additional PDSA training — 4 new HCWs", fac:"Akko PHC", lga:"Akko", cat:"QI Process", time:"2d ago", body:"Requesting a virtual onboarding session for newly joined staff." },
    { title:"Peer session registration — Q2 innovation showcase", fac:"Billiri GH", lga:"Billiri", cat:"Peer Learning", time:"3d ago", body:"Requesting confirmation of Q2 showcase agenda and registration link." },
  ],
};

/* ── QI Projects ── */
export const PROJECTS = [
  { title:"Improving ANC4+ Coverage",  fac:"Dukku PHC",     lga:"Dukku",    area:"MNCH",   phase:1, idea:"Deploy CHPs to escort pregnant women + SMS reminders", color:"#a78bfa" },
  { title:"HIV Linkage — Same-Day ART",fac:"Billiri GH",    lga:"Billiri",  area:"HIV",    phase:3, idea:"SMS reminders + peer navigation for newly diagnosed", color:"#22d3a0" },
  { title:"TB Case Finding — CHPs",    fac:"Nafada PHC",    lga:"Nafada",   area:"TB",     phase:2, idea:"Train 5 CHPs on symptom screening with referral cards", color:"#60a5fa" },
  { title:"Malaria RDT Utilisation",   fac:"Kwami PHC",     lga:"Kwami",    area:"Malaria",phase:1, idea:"Mandate RDT before any antimalarial dispensing", color:"#fbbf24" },
  { title:"Immunisation Default Tracing",fac:"Tumu PHC",    lga:"Dukku",   area:"MNCH",   phase:3, idea:"CHP home visits for missed immunisation appointments", color:"#a78bfa" },
  { title:"PMTCT Option B+ Same-Day",  fac:"Gombe GH",      lga:"Gombe",    area:"HIV",    phase:2, idea:"Same-day ART initiation for newly diagnosed mothers", color:"#22d3a0" },
  { title:"Community Mobilisation — ANC",fac:"Akko PHC",    lga:"Akko",     area:"MNCH",   phase:0, idea:"Community dialogues on institutional delivery benefits", color:"#a78bfa" },
  { title:"HIV Index Testing Expansion",fac:"Shongom PHC",  lga:"Shongom",  area:"HIV",    phase:3, idea:"Patient-delivered referral cards for household contacts", color:"#22d3a0" },
  { title:"TB Contact Tracing Protocol",fac:"Balanga PHC",  lga:"Balanga",  area:"TB",     phase:1, idea:"Systematic household protocol with CHP volunteers", color:"#60a5fa" },
  { title:"iCCM Malaria Expansion",    fac:"Kaltungo HC",   lga:"Kaltungo", area:"Malaria",phase:2, idea:"iCCM expansion to 8 CHPs with RDT and ACT kits", color:"#fbbf24" },
  { title:"ANC Dropout — Outreach",    fac:"Funakaye PHC",  lga:"Funakaye", area:"MNCH",   phase:0, idea:"CHP follow-up for ANC1 clients who miss ANC2", color:"#a78bfa" },
  { title:"OPD HIV Testing Integration",fac:"Yamaltu PHC",  lga:"Yamaltu",  area:"HIV",    phase:1, idea:"Routine provider-initiated HIV testing for OPD adults", color:"#22d3a0" },
];

/* ── Mentorship Sessions ── */
export const MENTOR_SESSIONS = [
  { fac:"Dukku PHC",   lga:"Dukku",   mentor:"Sule Garba",       mode:"Virtual", date:"18 Mar 2025", focus:"ANC4+",       actions:3, status:"In Progress" },
  { fac:"Billiri GH",  lga:"Billiri", mentor:"Fatima Mohammed",   mode:"Onsite",  date:"16 Mar 2025", focus:"HIV Linkage", actions:2, status:"Completed"   },
  { fac:"Nafada PHC",  lga:"Nafada",  mentor:"Ibrahim Bello",     mode:"Virtual", date:"15 Mar 2025", focus:"TB",          actions:4, status:"In Progress" },
  { fac:"Kwami PHC",   lga:"Kwami",   mentor:"Aisha Umar",        mode:"Virtual", date:"14 Mar 2025", focus:"ARV Supply",  actions:2, status:"Overdue"     },
  { fac:"Shongom PHC", lga:"Shongom", mentor:"Musa Adamu",        mode:"Onsite",  date:"12 Mar 2025", focus:"Malaria RDT", actions:3, status:"Completed"   },
  { fac:"Gombe GH",    lga:"Gombe",   mentor:"Fatima Mohammed",   mode:"Virtual", date:"10 Mar 2025", focus:"PMTCT",       actions:2, status:"Completed"   },
  { fac:"Akko PHC",    lga:"Akko",    mentor:"Yusuf Baba",        mode:"Onsite",  date:"9 Mar 2025",  focus:"Immunisation",actions:3, status:"In Progress" },
  { fac:"Kaltungo HC", lga:"Kaltungo",mentor:"Ramatu Musa",       mode:"Virtual", date:"8 Mar 2025",  focus:"Data Quality", actions:2, status:"Overdue"   },
];

/* ── Policy Documents ── */
export const DOCS = [
  { icon:"📄", name:"WHO 4-Step QI Facilitator Guide 2024",          cat:"qi",       area:"General QI", meta:"PDF · 2.4 MB · Jan 2025",  downloads:78  },
  { icon:"📋", name:"PDSA Cycle Worksheet — Hausa & English",         cat:"jobaid",   area:"General QI", meta:"DOCX · 340 KB · Feb 2025", downloads:112 },
  { icon:"📘", name:"Updated ANC Clinical Protocol — MoH 2025",       cat:"sop",      area:"MNCH",       meta:"PDF · 980 KB · Mar 2025",  downloads:34  },
  { icon:"📌", name:"HIV Index Testing Job Aid",                       cat:"jobaid",   area:"HIV",        meta:"PDF · 210 KB · Feb 2025",  downloads:67  },
  { icon:"🧪", name:"TB Contact Tracing SOP — Community Level",       cat:"sop",      area:"TB",         meta:"PDF · 800 KB · Jan 2025",  downloads:42  },
  { icon:"💊", name:"Malaria Case Management Job Aid — Under-5",      cat:"jobaid",   area:"Malaria",    meta:"PDF · 190 KB · Feb 2025",  downloads:54  },
  { icon:"🎓", name:"QI Orientation Training Pack — New HCWs",        cat:"training", area:"General QI", meta:"ZIP · 18 MB · Mar 2025",   downloads:22  },
  { icon:"📑", name:"ANC Dropout Case Study — Dukku PHC",             cat:"case",     area:"MNCH",       meta:"PDF · 600 KB · Feb 2025",  downloads:56  },
  { icon:"📊", name:"DHIS2 Data Reporting SOP 2025",                  cat:"sop",      area:"General QI", meta:"PDF · 1.1 MB · Mar 2025",  downloads:45  },
  { icon:"🗂", name:"Facility QI Meeting Agenda Template",            cat:"qi",       area:"General QI", meta:"DOCX · 120 KB · Jan 2025", downloads:98  },
  { icon:"🎬", name:"Peer Session Recording — HIV Linkage Practices", cat:"training", area:"HIV",        meta:"MP4 · 45 min · Mar 2025",  downloads:29  },
  { icon:"📉", name:"Root Cause Analysis Fishbone Template",          cat:"qi",       area:"General QI", meta:"PDF · 280 KB · Jan 2025",  downloads:88  },
];

/* ── Peer Sessions ── */
export const PEER_SESSIONS = [
  { day:"28", mon:"Mar", title:"Dukku LGA — Q1 2025 Quarterly Peer Review",       detail:"Virtual · Zoom · 10:00 AM · 16 facilities",    type:"Quarterly Review",     status:"open"        },
  { day:"04", mon:"Apr", title:"State-wide HIV Innovation Showcase",               detail:"Virtual · All 11 LGAs · 09:00 AM",              type:"Innovation Showcase",  status:"registering" },
  { day:"11", mon:"Apr", title:"TB/Malaria Cross-Facility Learning Forum",         detail:"Virtual · Funakaye, Nafada, Kwami · 11:00 AM",  type:"Disease Area Deep-dive",status:"upcoming"   },
  { day:"18", mon:"Apr", title:"Billiri LGA — Peer Review & PDSA Showcase",       detail:"Virtual · 10:00 AM · 14 facilities",            type:"Quarterly Review",     status:"upcoming"   },
  { day:"25", mon:"Apr", title:"MNCH Innovation Showcase — ANC & Maternal Health", detail:"State-wide · 09:00 AM · ANC dropout focus",    type:"Innovation Showcase",  status:"upcoming"   },
];

/* ── Innovations ── */
export const INNOVATIONS = [
  { av:"FN", bg:"#d97706", fac:"Dukku PHC",  title:"CHP-led ANC escort system cut dropout by 28%",          tags:["ANC","CHPs","MNCH"],       result:"+28% ANC4+",    likes:24 },
  { av:"IB", bg:"#133524", fac:"Nafada PHC",  title:"TB symptom checklists for CHPs doubled case finding",   tags:["TB","Case Finding"],       result:"2× TB cases",   likes:31 },
  { av:"AM", bg:"#1e3a8a", fac:"Billiri GH",  title:"Patient referral cards increased HIV index yield 80%",  tags:["HIV","Index Testing"],     result:"+80% yield",    likes:18 },
  { av:"MA", bg:"#7f1d1d", fac:"Shongom PHC", title:"Same-day ART initiation: linkage from 54% to 87%",     tags:["PMTCT","HIV"],             result:"54%→87%",       likes:22 },
  { av:"YB", bg:"#1e1b4b", fac:"Akko PHC",    title:"Community dialogues raised institutional delivery 18pp",tags:["MNCH","Community"],       result:"+18pp",         likes:15 },
  { av:"RM", bg:"#064e3b", fac:"Kaltungo HC", title:"iCCM expansion increased malaria treatment coverage",   tags:["Malaria","iCCM"],          result:"+32% coverage", likes:12 },
];

/* ── Indicator Table ── */
export const INDICATOR_TABLE = [
  { name:"HIV Testing Rate",         val:82, target:80, trend:"+8%",  color:"#0d9488" },
  { name:"HIV Linkage to Care",      val:74, target:80, trend:"+6%",  color:"#6ee7b7" },
  { name:"TB Case Finding",          val:62, target:75, trend:"+4%",  color:"#2563eb" },
  { name:"TB Treatment Success",     val:78, target:85, trend:"+5%",  color:"#93c5fd" },
  { name:"Malaria RDT Testing",      val:80, target:90, trend:"+7%",  color:"#d97706" },
  { name:"Malaria Case Management",  val:73, target:90, trend:"+5%",  color:"#fde68a" },
  { name:"ANC4+ Coverage",           val:65, target:80, trend:"+6%",  color:"#7c3aed" },
  { name:"Skilled Birth Attendance", val:72, target:80, trend:"+7%",  color:"#c4b5fd" },
  { name:"Under-5 Immunisation",     val:78, target:90, trend:"+4%",  color:"#ddd6fe" },
  { name:"PMTCT Coverage",           val:68, target:80, trend:"+5%",  color:"#f0abfc" },
];

/* ── Nav / Page Config ── */
export const navItems = [
  { id:"overview",   label:"Overview",         icon:"LayoutDashboard", section:"Strategic"  },
  { id:"heatmap",    label:"LGA Heat Map",      icon:"Map",             section:null         },
  { id:"analytics",  label:"Trend Analytics",   icon:"TrendingUp",      section:null         },
  { id:"rapid",      label:"Rapid Response",    icon:"AlertTriangle",   section:"Operations", badge:"17", badgeRed:true },
  { id:"projects",   label:"QI Projects",       icon:"FolderKanban",    section:null,         badge:"84"               },
  { id:"mentorship", label:"Mentorship Log",    icon:"Users",           section:null         },
  { id:"policy",     label:"Policy Repository", icon:"BookOpen",        section:"Resources"  },
  { id:"peer",       label:"Peer Sessions",     icon:"Video",           section:null         },
];

export const pageTitles = {
  overview:"State Command Overview", heatmap:"LGA Heat Map", analytics:"Trend Analytics",
  rapid:"Rapid Response", projects:"QI Projects", mentorship:"Mentorship Log",
  policy:"Policy Repository", peer:"Peer Sessions"
};

export const ctxActions = {
  overview:   { ghost:"↓ Export Report",  ghostModal:"export",          main:"+ Upload SOP",         mainModal:"upload"          },
  heatmap:    { ghost:"Compare LGAs",     ghostModal:"compare",         main:"↓ Export Charts",      mainModal:"export"          },
  analytics:  { ghost:"↓ Export Charts",  ghostModal:"export",          main:"↓ Export",             mainModal:"export"          },
  rapid:      { ghost:"View All Flags",   ghostModal:"respond",         main:"Escalate to State",    mainModal:"respond"         },
  projects:   { ghost:"↓ Export",         ghostModal:"export",          main:"+ Register Project",   mainModal:"project"         },
  mentorship: { ghost:"↓ Export",         ghostModal:"export",          main:"+ Log Session",        mainModal:"logSession"      },
  policy:     { ghost:"↓ Export",         ghostModal:"export",          main:"+ Upload Document",    mainModal:"upload"          },
  peer:       { ghost:"Schedule Session", ghostModal:"scheduleSession",  main:"+ New Session",       mainModal:"scheduleSession"  },
};
