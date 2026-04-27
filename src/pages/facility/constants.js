/* ── Google Fonts ── */
export const FONT_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Syne:wght@700;800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#faf7f0;}
  @keyframes pulse-r{0%,100%{opacity:1}50%{opacity:.35}}
  @keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes flag-pulse{0%,100%{box-shadow:0 4px 14px rgba(220,38,38,.32)}50%{box-shadow:0 6px 22px rgba(220,38,38,.5)}}
  .enter{animation:fadein .2s ease forwards}
  input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
  input[type=number]{-moz-appearance:textfield;}
  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:rgba(217,119,6,.2);border-radius:3px}
`;

/* ── Color Tokens ── */
export const A   = "#d97706";   // amber primary
export const A2  = "#b45309";   // amber dark
export const AB  = "#fff7ed";   // amber bg
export const AB2 = "#fef9c3";   // amber lighter
export const AD  = "#fed7aa";   // amber border
export const BG  = "#faf7f0";   // page bg
export const WH  = "#ffffff";
export const BRD = "#ede8df";   // border
export const BRD2= "#f5f1e8";   // subtle border
export const TXT = "#1c1208";   // text dark
export const MUT = "#bbb";      // muted
export const DIM = "#d4c5a9";   // dimmer
export const GRN = "#22c55e";
export const RED = "#dc2626";
export const BLUE= "#3b82f6";
export const PRP = "#a78bfa";

/* ── Gauge Data ── */
export const GAUGES = [
  { label:"ANC4+ Coverage",     pct:64, target:80, status:"near"  },
  { label:"HIV Testing Rate",    pct:88, target:80, status:"meet"  },
  { label:"Skilled Births",      pct:71, target:90, status:"near"  },
  { label:"TB Case Finding",     pct:52, target:75, status:"below" },
];

/* ── All Indicators ── */
export const ALL_INDICATORS = [
  { name:"HIV Testing Rate",          pct:88, target:80, col:GRN,  state:82 },
  { name:"Malaria RDT Testing",       pct:84, target:90, col:GRN,  state:78 },
  { name:"Under-5 Immunisation",      pct:80, target:90, col:A,    state:72 },
  { name:"Skilled Birth Attendance",  pct:71, target:90, col:A,    state:70 },
  { name:"HIV Linkage to Care",       pct:68, target:80, col:A,    state:68 },
  { name:"ANC4+ Coverage",            pct:64, target:80, col:A,    state:64 },
  { name:"ANC1 Attendance",           pct:76, target:90, col:A,    state:74 },
  { name:"TB Case Finding",           pct:52, target:75, col:RED,  state:58 },
  { name:"PMTCT Coverage",            pct:60, target:80, col:RED,  state:65 },
  { name:"Malaria Case Management",   pct:78, target:90, col:A,    state:73 },
];

/* ── Disease Area Data ── */
export const MNCH_DATA = [
  { ind:"ANC 1st visit (ANC1)",               target:60,  val:46  },
  { ind:"ANC 4th visit (ANC4+)",              target:50,  val:32  },
  { ind:"Skilled birth attended",             target:40,  val:29  },
  { ind:"Postnatal care within 48 hrs",       target:35,  val:22  },
  { ind:"Under-5 child visits",               target:200, val:184 },
  { ind:"Full immunisation dose (Penta3)",    target:80,  val:64  },
];

export const HIV_DATA = [
  { ind:"HIV tests conducted (ANC)",  target:55, val:49 },
  { ind:"HIV tests conducted (OPD)",  target:40, val:36 },
  { ind:"Positive results confirmed", target:5,  val:4  },
  { ind:"Linked to ART same day",     target:4,  val:3  },
  { ind:"PMTCT clients on ART",       target:18, val:11 },
  { ind:"Index contacts tested",      target:10, val:7  },
];

export const TB_DATA = [
  { ind:"Presumptive TB cases identified",  target:20, val:11 },
  { ind:"TB tests (GeneXpert) done",        target:18, val:9  },
  { ind:"TB cases confirmed",               target:4,  val:2  },
  { ind:"TB cases started on treatment",    target:4,  val:2  },
  { ind:"TB contacts traced & screened",    target:12, val:5  },
];

export const MAL_DATA = [
  { ind:"Malaria tests (RDT) done",     target:90, val:76 },
  { ind:"Malaria positive cases",       target:35, val:31 },
  { ind:"Malaria cases treated (ACT)",  target:35, val:28 },
  { ind:"Under-5 malaria cases",        target:20, val:18 },
  { ind:"Severe malaria referred",      target:3,  val:2  },
];

/* ── 12-Month Trend ── */
export const MONTH_TREND = [
  { m:"Apr",  ANC:34, HIV:68, TB:36 },
  { m:"May",  ANC:36, HIV:72, TB:38 },
  { m:"Jun",  ANC:38, HIV:75, TB:39 },
  { m:"Jul",  ANC:41, HIV:77, TB:41 },
  { m:"Aug",  ANC:43, HIV:79, TB:42 },
  { m:"Sep",  ANC:45, HIV:80, TB:43 },
  { m:"Oct",  ANC:47, HIV:81, TB:44 },
  { m:"Nov",  ANC:50, HIV:82, TB:46 },
  { m:"Dec",  ANC:54, HIV:84, TB:47 },
  { m:"Jan",  ANC:58, HIV:85, TB:49 },
  { m:"Feb",  ANC:61, HIV:86, TB:51 },
  { m:"Mar",  ANC:64, HIV:88, TB:52 },
];

/* ── QI Projects ── */
export const PROJECTS = [
  {
    title:"Improving ANC4+ Coverage", area:"MNCH", phase:1, color:A,
    problem:"ANC4+ rate at Dukku PHC was 42% in October 2024, far below the 80% state target. Root cause analysis identified transport barriers, long waiting times, and lack of appointment follow-up as key factors.",
    rootCauses:["Women do not know when to come back after ANC1","Transport costs make repeat visits difficult","No one follows up on missed appointments","Waiting times are over 2 hours, discouraging return visits"],
    changeIdea:"Deploy 2 CHPs to escort pregnant women to ANC appointments and make home visits to women who miss ANC2 within 7 days. Also introduced WhatsApp appointment reminders for women with phones.",
    steps:[
      { icon:"✓", text:"Identified problem and root causes (Oct 2024)",     done:true,  active:false },
      { icon:"✓", text:"Community dialogue with 3 women's groups (Nov 2024)",done:true,  active:false },
      { icon:"✓", text:"Selected and trained 2 CHP volunteers (Nov 2024)",  done:true,  active:false },
      { icon:"✓", text:"Launched CHP escort system (Dec 2024)",             done:true,  active:false },
      { icon:"✓", text:"WhatsApp reminder group — 48 women enrolled",       done:true,  active:false },
      { icon:"→", text:"Expanding escort coverage to ward 3 (March 2025)", done:false, active:true  },
    ],
    results:[{m:"Oct",v:42},{m:"Nov",v:45},{m:"Dec",v:50},{m:"Jan",v:56},{m:"Feb",v:61},{m:"Mar",v:64}],
    lessons:"The CHP approach works but requires regular motivation. Airtime credit every 2 weeks helps retention. WhatsApp reminders work best for ANC2 and ANC3 but not all women have phones — paper-based backup needed.",
    team:"Fatima Nura (QI Focal), Hajiya Maryam (Midwife), 2 CHP volunteers",
    nextSteps:"Expand to all 3 wards by April. Test appointment cards as backup. Study phase begins May 2025.",
  },
  {
    title:"HIV Linkage to Care — Same-Day ART", area:"HIV", phase:2, color:GRN,
    problem:"Only 54% of newly diagnosed HIV+ clients at Dukku PHC were linked to ART within 7 days. Many clients did not return after receiving positive results.",
    rootCauses:["Clients told to 'come back next week' for ART","Stigma makes clients reluctant to return","Counselling in an open area — privacy concerns","ART records separate from testing records"],
    changeIdea:"Offer same-day ART initiation for all eligible newly diagnosed clients. Integrate ART initiation into the HTS counselling flow. Provide private counselling space using a screen.",
    steps:[
      { icon:"✓", text:"RCA completed and discussed with mentor (Jan 2025)",   done:true,  active:false },
      { icon:"✓", text:"Counselling screen installed — privacy improved (Feb 2025)", done:true, active:false },
      { icon:"✓", text:"New ART initiation protocol introduced (Feb 2025)",    done:true,  active:false },
      { icon:"→", text:"Monitoring linkage rates week by week (March 2025)",   done:false, active:true  },
    ],
    results:[{m:"Oct",v:54},{m:"Nov",v:55},{m:"Dec",v:57},{m:"Jan",v:60},{m:"Feb",v:65},{m:"Mar",v:68}],
    lessons:"Same-day initiation is possible when test and ART registers are in the same room. The counselling screen cost nothing — an old curtain on a frame was enough.",
    team:"Fatima Nura (QI Focal), Ibrahim Danladi (Counsellor), Nurse Amina (ART focal)",
    nextSteps:"Study phase begins April. Analyse reasons for remaining 32% not initiating same day. Peer support group under consideration.",
  },
  {
    title:"TB Case Finding — CHP Deployment", area:"TB", phase:0, color:BLUE,
    problem:"TB case finding at Dukku PHC is 52% — well below the 75% target. Only presumptive cases who walk into the facility are being tested. Community-based case finding is not happening.",
    rootCauses:["No community screening mechanism exists","CHPs have not been trained on TB symptoms","Stigma means people with cough do not self-present","GeneXpert machine at Dukku GH is 4km away — referral barrier"],
    changeIdea:"Train 4 CHP agents on TB symptom screening using a simple checklist. Provide referral cards. CHPs to screen households in their ward monthly.",
    steps:[
      { icon:"✓", text:"Root cause analysis completed (Mar 2025)",            done:true,  active:false },
      { icon:"→", text:"Training of 4 CHPs — scheduled Apr 2025",            done:false, active:true  },
      { icon:"○", text:"Pilot in 1 ward for 4 weeks — planned May 2025",     done:false, active:false },
      { icon:"○", text:"Review results and scale — June 2025",               done:false, active:false },
    ],
    results:[{m:"Oct",v:42},{m:"Nov",v:43},{m:"Dec",v:44},{m:"Jan",v:46},{m:"Feb",v:50},{m:"Mar",v:52}],
    lessons:"Still in planning. Consulted with Bage PHC who already implemented CHP TB screening — they shared their checklist and referral card template.",
    team:"Fatima Nura (QI Focal), Dr. Musa (TB Focal), 4 CHPs to be identified",
    nextSteps:"Finalise CHP training materials (adapted from Bage PHC). Submit change idea to mentor. Identify 4 willing CHPs from wards 1 and 2.",
  },
];

/* ── PDSA Wizard Steps ── */
export const WIZ_STEPS = [
  { label:"Identify",  q:"What problem did you identify at your facility?",                                hint:"Include your current data and how far you are from the target.",      ph:"e.g. ANC4+ rate is only 42%, far below the 80% state target"                        },
  { label:"Root Cause",q:"What are the root causes of this problem?",                                    hint:"Use the 5-Whys or fishbone diagram. List the 3-5 most important causes.",ph:"e.g. Transport barriers, long waiting times, poor community awareness"              },
  { label:"Plan",      q:"What change idea will you test? What is your plan?",                            hint:"Be specific about what will change, who will do it, and when.",          ph:"e.g. Deploy 2 CHPs to escort pregnant women + SMS reminders for ANC2"              },
  { label:"Do",        q:"How are you implementing the change? What has happened so far?",                hint:"Describe what actions have been taken and by whom.",                     ph:"e.g. Assigned 3 CHPs to 2 wards, set up WhatsApp coordination group"               },
  { label:"Study",     q:"What results did you observe? Did the change work?",                            hint:"Compare your data before and after. Be honest if it didn't work.",      ph:"e.g. ANC4+ increased from 42% to 61% in the first 6 weeks"                         },
  { label:"Act",       q:"What will you scale up, standardise, or do differently?",                       hint:"This is where learning becomes lasting improvement.",                     ph:"e.g. Expand to all 6 wards, train 5 more CHPs, share approach with LGA"            },
];

/* ── Forum Posts ── */
export const FORUM_POSTS = [
  { av:"FN", bg:A,        name:"Fatima Nura",   fac:"Dukku PHC",   area:"mnch",   mine:true,
    title:"CHP-led ANC escort system cut our dropout rate by 30% in 8 weeks",
    body:"We deployed 2 CHPs from the community to escort pregnant women to ANC appointments. The CHPs also do home visits when women miss ANC2. Simple, low-cost, and it works. ANC4+ went from 42% to 68%. Happy to share our CHP training guide and WhatsApp template.",
    result:"+30% ANC4+", tags:["ANC","CHPs","MNCH"], likes:24 },
  { av:"IB", bg:"#133524",name:"Ibrahim Bello", fac:"Nafada PHC",  area:"tb",     mine:false,
    title:"TB screening checklists for CHPs doubled our case finding in 6 weeks",
    body:"We trained 5 CHIPS agents on a simple 5-question TB symptom checklist. Each CHP got printed referral cards to send presumptive cases directly to us. TB case finding went from 38% to 76%. I can share the checklist — it is in Hausa and took 2 hours to train.",
    result:"2× TB cases", tags:["TB","CHPs","Case Finding"], likes:31 },
  { av:"AM", bg:"#1e3a8a",name:"Amira Mohammed",fac:"Billiri GH",  area:"hiv",    mine:false,
    title:"Patient-delivered referral cards increased index testing yield by 80%",
    body:"Instead of asking clients to 'tell their contacts to come,' we gave each positive client a printed card to hand to contacts — with our phone number and hours. No personal information on the card. Contacts felt safer coming in. Yield went from 2.1 to 3.8 contacts per index case.",
    result:"+80% yield", tags:["HIV","Index Testing"], likes:18 },
  { av:"MA", bg:"#7f1d1d",name:"Musa Adamu",   fac:"Shongom PHC", area:"hiv",    mine:false,
    title:"Same-day ART initiation: we moved from 54% to 89% linkage",
    body:"We changed our process so newly diagnosed clients are counselled, registered, and started on ART in one visit. The key was moving the ART register into the counselling room. No need for a 'come back tomorrow.' 7 of 8 newly diagnosed clients last month started on the same day.",
    result:"54%→89%", tags:["HIV","ART","PMTCT"], likes:22 },
  { av:"HM", bg:"#065f46",name:"Hassan Musa",  fac:"Tumu PHC",    area:"mnch",   mine:false,
    title:"Immunisation default tracing using a register and CHP visits",
    body:"We set up a weekly check of the immunisation register. Any child missing a scheduled vaccine gets a CHP home visit within 5 days. We made a simple tracking sheet. Under-5 immunisation went from 68% to 84% in 3 months.",
    result:"+16pp immunisation", tags:["MNCH","Immunisation","CHPs"], likes:15 },
  { av:"YT", bg:"#92400e",name:"Yakubu Tanko", fac:"Akko PHC",    area:"malaria",mine:false,
    title:"Mandatory RDT before every antimalarial — simple protocol change",
    body:"We introduced a rule: no ACT dispensed without a positive RDT result. We displayed a weekly RDT usage chart in the waiting area. Staff were initially resistant but patients actually started asking 'did you test me?' RDT testing rate went from 42% to 78% in 2 months.",
    result:"+36pp RDT testing", tags:["Malaria","RDT","Protocol"], likes:11 },
];

/* ── Resources List ── */
export const RESOURCES_LIST = [
  { icon:"📄", name:"WHO 4-Step QI Facilitator Guide 2024",    cat:"qi",       area:"General QI", meta:"PDF · 2.4 MB · 78 downloads"  },
  { icon:"📋", name:"PDSA Cycle Worksheet — Hausa & English",   cat:"qi",       area:"General QI", meta:"DOCX · 340 KB · 112 downloads" },
  { icon:"📘", name:"Updated ANC Clinical Protocol — MoH 2025", cat:"sop",      area:"MNCH",       meta:"PDF · 980 KB · 34 downloads"  },
  { icon:"📌", name:"HIV Index Testing Job Aid",                 cat:"jobaid",   area:"HIV",        meta:"PDF · 210 KB · 67 downloads"  },
  { icon:"🧪", name:"TB Contact Tracing SOP — Community",       cat:"sop",      area:"TB",         meta:"PDF · 800 KB · 42 downloads"  },
  { icon:"💊", name:"Malaria Case Management Job Aid Under-5",  cat:"jobaid",   area:"Malaria",    meta:"PDF · 190 KB · 54 downloads"  },
  { icon:"🎓", name:"QI Orientation Training Pack — New HCWs",  cat:"training", area:"General QI", meta:"ZIP · 18 MB · 22 views"       },
  { icon:"📑", name:"ANC Dropout Case Study — Dukku PHC",       cat:"training", area:"MNCH",       meta:"PDF · 600 KB · 56 views"      },
  { icon:"🗂", name:"Facility QI Meeting Agenda Template",      cat:"qi",       area:"General QI", meta:"DOCX · 120 KB · 98 downloads" },
  { icon:"🎬", name:"Peer Session Recording — HIV Linkage",     cat:"training", area:"HIV",        meta:"MP4 · 45 min · 29 views"      },
  { icon:"📉", name:"Root Cause Analysis Fishbone Template",    cat:"qi",       area:"General QI", meta:"PDF · 280 KB · 88 downloads"  },
  { icon:"🩺", name:"PMTCT Clinical Protocol — Option B+",      cat:"sop",      area:"HIV",        meta:"PDF · 720 KB · 31 downloads"  },
  { icon:"🧬", name:"TB Symptom Screening Checklist — Hausa",   cat:"jobaid",   area:"TB",         meta:"PDF · 90 KB · 45 downloads"   },
  { icon:"📜", name:"DHIS2 Data Entry SOP 2025",                cat:"sop",      area:"General QI", meta:"PDF · 1.1 MB · 45 downloads"  },
];

/* ── Action Plans ── */
export const ACTIONS = [
  { text:"Introduce SMS reminders for all ANC2 clients with phones",                    project:"ANC4+ Improvement", due:"20 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Complete RCA documentation for TB case finding — add to PDSA log",           project:"TB Case Finding",   due:"22 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Enrol 5 additional women in the ANC WhatsApp reminder group",               project:"ANC4+ Improvement", due:"24 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Update HIV testing register to new MoH 2025 format — from January onward",  project:"HIV Linkage",       due:"25 Mar 2025", status:"overdue", from:"Session 18 Mar" },
  { text:"Roll out same-day ART protocol to all HTS nursing staff",                    project:"HIV Linkage",       due:"30 Mar 2025", status:"inprog",  from:"Session 18 Mar" },
  { text:"Identify 4 CHP volunteers from wards 1 and 2 for TB screening pilot",       project:"TB Case Finding",   due:"31 Mar 2025", status:"inprog",  from:"Session 18 Mar" },
  { text:"Expand CHP escort coverage from 2 wards to 3 wards",                        project:"ANC4+ Improvement", due:"01 Apr 2025", status:"inprog",  from:"Session 18 Mar" },
  { text:"Community health dialogue session on ANC in Dukku South ward",              project:"ANC4+ Improvement", due:"03 Apr 2025", status:"inprog",  from:"Session 12 Mar" },
  { text:"Submit TB project plan to mentor for review before training CHPs",           project:"TB Case Finding",   due:"05 Apr 2025", status:"inprog",  from:"Session 18 Mar" },
  { text:"HIV index contacts from February — all 7 traced and tested",                 project:"HIV Linkage",       due:"15 Mar 2025", status:"done",    from:"Session 05 Mar" },
  { text:"ANC4+ data entered in DHIS2 for February — verified and corrected",         project:"ANC4+ Improvement", due:"10 Mar 2025", status:"done",    from:"Session 05 Mar" },
  { text:"Counselling privacy screen installed in HTS room",                           project:"HIV Linkage",       due:"08 Mar 2025", status:"done",    from:"Session 05 Mar" },
  { text:"Monthly QI team meeting held and minutes documented",                        project:"General",           due:"05 Mar 2025", status:"done",    from:"Session 05 Mar" },
  { text:"CHP volunteers reimbursed for February transport costs",                     project:"ANC4+ Improvement", due:"01 Mar 2025", status:"done",    from:"Session 20 Feb" },
  { text:"Fishbone RCA diagram completed for ANC dropout analysis",                    project:"ANC4+ Improvement", due:"28 Feb 2025", status:"done",    from:"Session 20 Feb" },
];

/* ── Mentor Sessions ── */
export const MENTOR_SESSIONS = [
  { mentor:"Sule Garba", date:"18 Mar 2025", mode:"Virtual", actions:4, active:true  },
  { mentor:"Sule Garba", date:"05 Mar 2025", mode:"Virtual", actions:4, active:false },
  { mentor:"Sule Garba", date:"20 Feb 2025", mode:"Onsite",  actions:3, active:false },
];

/* ── Navigation Config ── */
export const PAGE_TITLES = {
  dashboard:"Dashboard", data:"Enter Monthly Data", projects:"My QI Projects",
  forum:"Peer Forum", resources:"Resources", actions:"My Action Plans"
};

export const CTX_CONFIG = {
  dashboard: { ghost:"View History",        ghostM:"history",  main:"🚩 Raise a Flag",   mainM:"flag"      },
  data:      { ghost:"View History",        ghostM:"history",  main:"Submit This Month",  mainM:"submit"    },
  projects:  { ghost:"Submit Change Idea",  ghostM:"idea",     main:"+ Start New Project",mainM:"newProject"},
  forum:     { ghost:"Filter Posts",        ghostM:null,       main:"+ Share Innovation", mainM:"post"      },
  resources: { ghost:"Contact Mentor",      ghostM:"contact",  main:"🚩 Raise a Flag",   mainM:"flag"      },
  actions:   { ghost:"🚩 Need Help?",      ghostM:"flag",     main:"+ Add Action",       mainM:"addAction" },
};
