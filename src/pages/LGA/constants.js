/* ── Google Fonts ── */
export const FONT_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#f0ede4;}
  @keyframes pulse-g{0%,100%{opacity:1}50%{opacity:.35}}
  @keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  .enter{animation:fadein .2s ease forwards}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:rgba(19,53,36,.15);border-radius:3px}
`;

/* ── Design Tokens ── */
export const G      = "#133524";
export const G2     = "#0c2519";
export const GA     = "rgba(74,222,128,";
export const GR     = "#4ade80";
export const BG     = "#f0ede4";
export const WH     = "#ffffff";
export const BRD    = "#e5e0d6";
export const BRD2   = "#f0ece2";
export const MUT    = "#999";
export const DIM    = "#ccc";
export const TXT    = "#0f2416";
export const TEAL   = "#22c55e";
export const AMBER  = "#d97706";
export const RED    = "#dc2626";
export const BLUE   = "#3b82f6";
export const PURPLE = "#a78bfa";

/* ── Facilities ── */
export const FACILITIES = [
  { name:"Tumu PHC",       type:"PHC",  composite:88, hiv:92, tb:78, anc:82, last:"12 Mar", next:"26 Mar", status:"ok"     },
  { name:"Bage PHC",       type:"PHC",  composite:82, hiv:86, tb:70, anc:76, last:"14 Mar", next:"28 Mar", status:"ok"     },
  { name:"Dukku GH",       type:"GH",   composite:80, hiv:84, tb:74, anc:74, last:"10 Mar", next:"27 Mar", status:"ok"     },
  { name:"Dukku PHC",      type:"PHC",  composite:78, hiv:80, tb:64, anc:68, last:"18 Mar", next:"01 Apr", status:"ok"     },
  { name:"Fara PHC",       type:"PHC",  composite:76, hiv:78, tb:68, anc:70, last:"11 Mar", next:"25 Mar", status:"ok"     },
  { name:"Gamji PHC",      type:"PHC",  composite:74, hiv:76, tb:62, anc:68, last:"09 Mar", next:"23 Mar", status:"ok"     },
  { name:"Sawa PHC",       type:"PHC",  composite:72, hiv:74, tb:60, anc:66, last:"08 Mar", next:"22 Mar", status:"ok"     },
  { name:"Dawa PHC",       type:"PHC",  composite:70, hiv:72, tb:58, anc:64, last:"07 Mar", next:"21 Mar", status:"ok"     },
  { name:"Shamaki PHC",    type:"PHC",  composite:68, hiv:70, tb:56, anc:62, last:"05 Mar", next:"19 Mar", status:"ok"     },
  { name:"Fulani HC",      type:"HC",   composite:67, hiv:68, tb:54, anc:60, last:"04 Mar", next:"18 Mar", status:"ok"     },
  { name:"Kiri PHC",       type:"PHC",  composite:65, hiv:66, tb:52, anc:58, last:"03 Mar", next:"17 Mar", status:"ok"     },
  { name:"Gwio-Kura HC",   type:"HC",   composite:63, hiv:64, tb:48, anc:55, last:"02 Mar", next:"25 Mar", status:"watch"  },
  { name:"Kashere PHC",    type:"PHC",  composite:61, hiv:62, tb:46, anc:52, last:"25 Feb", next:"30 Mar", status:"watch"  },
  { name:"Waziri PHC",     type:"PHC",  composite:58, hiv:60, tb:42, anc:48, last:"20 Feb", next:"28 Mar", status:"watch"  },
  { name:"Kalam PHC",      type:"PHC",  composite:44, hiv:50, tb:32, anc:38, last:"15 Mar", next:"31 Mar", status:"behind" },
  { name:"Bima PHC",       type:"PHC",  composite:48, hiv:52, tb:36, anc:40, last:"10 Mar", next:"31 Mar", status:"behind" },
];

/* ── PDSA Projects ── */
export const PDSA_PROJECTS = [
  { title:"Improving ANC4+ Coverage",         fac:"Dukku PHC",  area:"MNCH",   phase:1, idea:"Deploy CHPs to escort pregnant women + SMS appointment reminders.", result:"+22pp ANC4+ in 8 weeks" },
  { title:"TB Case Finding — CHP Deployment",  fac:"Bage PHC",   area:"TB",     phase:2, idea:"Train 5 CHPs on TB symptom screening checklist with referral cards.", result:"2× cases found in 6 weeks" },
  { title:"Immunisation Default Tracing",      fac:"Tumu PHC",   area:"MNCH",   phase:3, idea:"Systematic CHP home visits for all children missing scheduled vaccines.", result:"+16pp immunisation coverage" },
  { title:"HIV Testing in OPD — PITC",        fac:"Dukku GH",   area:"HIV",    phase:1, idea:"Mandatory HIV testing offer to all adults attending OPD.", result:"Still in implementation" },
  { title:"ANC Dropout — Targeted Outreach",  fac:"Kalam PHC",  area:"MNCH",   phase:0, idea:"Identify ANC1 clients who miss ANC2, CHP follow-up within 7 days.", result:"Starting data collection" },
  { title:"PMTCT Linkage — Same-Day ART",     fac:"Fara PHC",   area:"HIV",    phase:2, idea:"Streamline same-day ART initiation for newly diagnosed HIV+ mothers.", result:"Linkage 54%→80% in 10 weeks" },
  { title:"Malaria RDT Before Treatment",     fac:"Sawa PHC",   area:"Malaria",phase:1, idea:"Mandatory RDT before any antimalarial; track weekly and display chart.", result:"RDT testing 42%→72%" },
  { title:"TB Contact Tracing Protocol",      fac:"Bima PHC",   area:"TB",     phase:0, idea:"Systematic household visit protocol within 5 days of index case.", result:"Planning stage" },
];

/* ── Action Plans ── */
export const ALL_ACTIONS = [
  { text:"SMS reminders for ANC2 clients with phones",         fac:"Dukku PHC",  project:"ANC4+ Improvement",    due:"20 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Cold chain temperature logs reviewed weekly",         fac:"Waziri PHC", project:"General",               due:"18 Mar 2025", status:"overdue", from:"Session 12 Mar" },
  { text:"RCA documentation completed for TB case drop",       fac:"Kalam PHC",  project:"TB Case Finding",       due:"22 Mar 2025", status:"overdue", from:"Session 15 Mar" },
  { text:"Train new QI focal person on PDSA methodology",      fac:"Kashere PHC",project:"General",               due:"15 Mar 2025", status:"overdue", from:"Session 09 Mar" },
  { text:"Document RCA fishbone for ANC dropout — Gwio-Kura",  fac:"Gwio-Kura HC",project:"ANC4+ Improvement",   due:"23 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Weekly register check and CHP coordination log",      fac:"Tumu PHC",   project:"Immunisation Tracing",  due:"17 Mar 2025", status:"overdue", from:"Session 10 Mar" },
  { text:"Roll out same-day ART to all ANC nursing staff",     fac:"Fara PHC",   project:"PMTCT Linkage",         due:"30 Mar 2025", status:"inprog", from:"Session 18 Mar" },
  { text:"Establish weekly QI team meetings with minutes",     fac:"Dukku GH",   project:"General",               due:"28 Mar 2025", status:"inprog", from:"Session 16 Mar" },
  { text:"Pilot SMS reminder system for missed ANC2",          fac:"Dukku PHC",  project:"ANC4+ Improvement",    due:"28 Mar 2025", status:"inprog", from:"Session 18 Mar" },
  { text:"Deploy 2 new CHPs to high-risk ward — TB screening", fac:"Bage PHC",   project:"TB Case Finding",       due:"26 Mar 2025", status:"inprog", from:"Session 14 Mar" },
  { text:"Community dialogue on ANC in Dukku South ward",      fac:"Gwio-Kura HC",project:"ANC4+ Improvement",   due:"26 Mar 2025", status:"inprog", from:"Session 08 Mar" },
  { text:"Weekly RDT usage chart displayed in waiting room",   fac:"Sawa PHC",   project:"Malaria RDT",           due:"25 Mar 2025", status:"inprog", from:"Session 17 Mar" },
  { text:"HIV index contacts from February — all 7 traced",    fac:"Tumu PHC",   project:"HIV Linkage",           due:"15 Mar 2025", status:"done",   from:"Session 05 Mar" },
  { text:"TB contact list for January cohort — all 8 traced",  fac:"Bage PHC",   project:"TB Case Finding",       due:"15 Mar 2025", status:"done",   from:"Session 05 Mar" },
  { text:"ANC4+ data verified and entered in DHIS2 — Feb",    fac:"Dukku PHC",  project:"ANC4+ Improvement",    due:"10 Mar 2025", status:"done",   from:"Session 05 Mar" },
  { text:"Cold chain chart displayed in immunisation room",    fac:"Tumu PHC",   project:"Immunisation Tracing",  due:"08 Mar 2025", status:"done",   from:"Session 01 Mar" },
  { text:"RCA fishbone for ANC dropout completed — Gwio-Kura", fac:"Gwio-Kura HC",project:"ANC4+ Improvement",  due:"05 Mar 2025", status:"done",   from:"Session 22 Feb" },
  { text:"New PDSA team formed at Kalam PHC — 4 members",     fac:"Kalam PHC",  project:"TB Case Finding",       due:"01 Mar 2025", status:"done",   from:"Session 20 Feb" },
];

/* ── Rapid Response Flags ── */
export const RR_FLAGS = [
  { pri:"urgent",  col:RED,   fac:"Kalam PHC",    cat:"Supply Chain",   time:"2h ago",  title:"ARV supply stock-out — patients at risk",             body:"67 ART patients at risk. Stock runs out in 4 days. LGA pharmacy not responding to 3-week-old request." },
  { pri:"medium",  col:AMBER, fac:"Bima PHC",     cat:"QI Process",     time:"1d ago",  title:"TB contact tracing backlog — 38 contacts unscreened",  body:"38 household contacts from January cohort untraced. CHPs have left the community." },
  { pri:"routine", col:TEAL,  fac:"Kashere PHC",  cat:"Data Reporting", time:"2d ago",  title:"DHIS2 data entry form not loading on tablet",           body:"Team reverting to paper forms. February data not yet entered online." },
];

export const RR_RESOLVED = [
  { fac:"Waziri PHC",    title:"Cold chain failure — vaccines at risk",         res:"Emergency maintenance arranged within 3 hours",             date:"5 Mar" },
  { fac:"Dukku PHC",     title:"ANC counselling room privacy concern",          res:"Temporary screen installed — permanent solution planned",    date:"8 Mar" },
  { fac:"Gwio-Kura HC",  title:"RCA support needed for maternal death",         res:"Virtual RCA session conducted with state clinical team",     date:"12 Mar" },
  { fac:"Bage PHC",      title:"TB register format confusion",                  res:"New register template shared and staff trained",            date:"15 Mar" },
];

/* ── Resources ── */
export const RESOURCES = [
  { icon:"📄", name:"WHO 4-Step QI Facilitator Guide 2024",    cat:"qi",      area:"General QI", meta:"PDF · 2.4 MB · Jan 2025",  dl:78  },
  { icon:"📋", name:"PDSA Cycle Worksheet — Hausa & English",   cat:"jobaid",  area:"General QI", meta:"DOCX · 340 KB · Feb 2025", dl:112 },
  { icon:"📘", name:"Updated ANC Clinical Protocol — MoH 2025", cat:"sop",     area:"MNCH",       meta:"PDF · 980 KB · Mar 2025",  dl:34  },
  { icon:"📌", name:"HIV Index Testing Job Aid",                 cat:"jobaid",  area:"HIV",        meta:"PDF · 210 KB · Feb 2025",  dl:67  },
  { icon:"🧪", name:"TB Contact Tracing SOP — Community",       cat:"sop",     area:"TB",         meta:"PDF · 800 KB · Jan 2025",  dl:42  },
  { icon:"💊", name:"Malaria Case Management Job Aid Under-5",  cat:"jobaid",  area:"Malaria",    meta:"PDF · 190 KB · Feb 2025",  dl:54  },
  { icon:"🎓", name:"QI Orientation Training Pack — New HCWs",  cat:"training",area:"General QI", meta:"ZIP · 18 MB · Mar 2025",   dl:22  },
  { icon:"📑", name:"ANC Dropout Case Study — Dukku PHC",       cat:"case",    area:"MNCH",       meta:"PDF · 600 KB · Feb 2025",  dl:56  },
  { icon:"📊", name:"DHIS2 Data Reporting SOP 2025",            cat:"sop",     area:"General QI", meta:"PDF · 1.1 MB · Mar 2025",  dl:45  },
  { icon:"🗂", name:"Facility QI Meeting Agenda Template",      cat:"qi",      area:"General QI", meta:"DOCX · 120 KB · Jan 2025", dl:98  },
  { icon:"🎬", name:"Peer Session — HIV Linkage Practices",     cat:"training",area:"HIV",        meta:"MP4 · 45 min · Mar 2025",  dl:29  },
  { icon:"📉", name:"Root Cause Analysis Fishbone Template",    cat:"qi",      area:"General QI", meta:"PDF · 280 KB · Jan 2025",  dl:88  },
];

/* ── Chart Data ── */
export const TREND_DATA = [
  { q:"Q1'24", HIV:58, TB:40, MNCH:52 },
  { q:"Q2'24", HIV:63, TB:45, MNCH:56 },
  { q:"Q3'24", HIV:68, TB:50, MNCH:60 },
  { q:"Q4'24", HIV:72, TB:55, MNCH:64 },
  { q:"Q1'25", HIV:76, TB:58, MNCH:68 },
];

export const REPORT_INDICATORS = [
  { name:"HIV Testing Rate",         val:76, target:80, col:TEAL   },
  { name:"HIV Linkage to Care",      val:68, target:80, col:"#6ee7b7" },
  { name:"ANC4+ Coverage",           val:64, target:80, col:PURPLE  },
  { name:"Skilled Birth Attendance", val:70, target:80, col:"#c4b5fd" },
  { name:"TB Case Finding",          val:58, target:75, col:BLUE    },
  { name:"Under-5 Immunisation",     val:72, target:90, col:AMBER   },
  { name:"Malaria RDT Testing",      val:78, target:90, col:"#fde68a" },
];

/* ── Calendar / Session Data ── */
export const CAL_SESSIONS = {
  8:"virtual",12:"onsite",14:"virtual",16:"onsite",18:"virtual",
  21:"virtual",22:"onsite",25:"onsite",26:"virtual",28:"peer",31:"virtual"
};

export const SESSION_LIST = [
  { day:"8",  mon:"Mar", title:"Kalam PHC — PDSA Coaching",          detail:"Virtual · 10:00 AM · ANC4+",                  type:"virtual" },
  { day:"10", mon:"Mar", title:"Kashere PHC — Field Supervision",    detail:"Onsite · 09:00 AM · General QI",              type:"onsite"  },
  { day:"12", mon:"Mar", title:"Tumu PHC — Data Quality Review",     detail:"Onsite · 10:30 AM",                           type:"onsite"  },
  { day:"14", mon:"Mar", title:"Bage PHC — TB Case Finding",         detail:"Virtual · 11:00 AM",                          type:"virtual" },
  { day:"16", mon:"Mar", title:"Fara PHC — HIV Services",            detail:"Onsite · 09:00 AM",                           type:"onsite"  },
  { day:"18", mon:"Mar", title:"Dukku PHC — PDSA Review",            detail:"Virtual · 10:00 AM",                          type:"virtual" },
  { day:"21", mon:"Mar", title:"Sawa PHC — Malaria RDT",             detail:"Virtual · 14:00 PM",                          type:"virtual" },
  { day:"22", mon:"Mar", title:"Dawa PHC — General Support",         detail:"Onsite · 09:30 AM",                           type:"onsite"  },
  { day:"25", mon:"Mar", title:"Gwio-Kura HC — Supervision",         detail:"Onsite · 09:00 AM · TODAY",                   type:"onsite"  },
  { day:"26", mon:"Mar", title:"Waziri PHC — Cold Chain",            detail:"Virtual · 10:00 AM",                          type:"virtual" },
  { day:"28", mon:"Mar", title:"Dukku LGA Quarterly Review",         detail:"Virtual · All facilities · 10:00 AM",         type:"peer"    },
  { day:"31", mon:"Mar", title:"Kalam PHC — Intensive Coaching",     detail:"Virtual · 11:30 AM",                          type:"virtual" },
];

/* ── Nav & Page Config ── */
export const PAGE_TITLES = {
  dashboard:"My Dashboard", facilities:"Facility Status", calendar:"Session Calendar",
  pdsa:"PDSA Cycles", actions:"Action Plans", rapid:"Rapid Response",
  resources:"Resources", reports:"Reports & Analytics"
};

export const CTX_BTNS = {
  dashboard: { ghost:"Log Session",      ghostModal:"logSession", main:"+ Schedule Visit",     mainModal:"schedule"      },
  facilities:{ ghost:"Schedule Visit",   ghostModal:"schedule",   main:"View All Reports",     mainModal:"export"        },
  calendar:  { ghost:"Log Past Session", ghostModal:"logSession", main:"+ Schedule Visit",     mainModal:"schedule"      },
  pdsa:      { ghost:"Share Idea",       ghostModal:"shareIdea",  main:"+ Register Project",   mainModal:"newPdsa"       },
  actions:   { ghost:"+ Add Action",     ghostModal:"newAction",  main:"+ Add Action",         mainModal:"newAction"     },
  rapid:     { ghost:"View All Flags",   ghostModal:"respond",    main:"Escalate to State",    mainModal:"escalate"      },
  resources: { ghost:"Share Resource",   ghostModal:"shareResource",main:"Share Resource",     mainModal:"shareResource"  },
  reports:   { ghost:"↓ Export Report",  ghostModal:"export",     main:"↓ Export Report",      mainModal:"export"        },
};
