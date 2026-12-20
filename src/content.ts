export type Entry = {
  id:string, title:string, stage:string, description:string,
  story?: string, summary?:string, note?:string, tools?:string, url?:string, links?: [string,string][]
}
export const profile = {
  name:"B. M. Madhuchandra", role:"AI Automation Associate", company:"CFOVerse Consulting LLP", location:"Bengaluru, India",
  email:"bmmadhuchandra@gmail.com", github:"https://github.com/BMMrvce",
  linkedin:"https://www.linkedin.com/in/bmmadhuchandra/", site:"https://www.bmmadhuchandra.dev/",
  intro:"I'm a client-facing lead developer at CFOVerse Consulting LLP, where I take SaaS applications from the first client conversation to release and automate the business workflows behind them. I also founded Tantravruksha Technologies, building and deploying websites for independent businesses."
};
export const current:Entry = {
  id:"saas", title:"Software Engineering", stage:"Current role", url:"index.html#saas",
  description:"I lead development from the first client conversation through release. I design interfaces, write application logic and integrate services through APIs.",
  summary:"I lead client-facing SaaS development, from technical discovery and prototyping to implementation and release."
};
export const stories:Entry[]=[
  {
    id:"hydroguard",title:"HydroGuard",stage:"Industrial IoT", tools:"React · TypeScript · PostgreSQL",
    note:"I linked service tickets to individual dispensers. Technicians scan a QR code to see past repairs and pick up an open request.",
    description:"I built a maintenance system for National Process Automation in Bengaluru. A dispenser’s service history stays with the device, even when the technician changes.",
    story:"Who needs to see what when a dispenser needs service?",
    summary:"Follow a dispenser from its QR code to a technician’s work queue."
  },
  {
    id:"tantravruksha",title:"Tantravruksha Technologies",stage:"Independent venture",
    description:"I founded Tantravruksha in Bengaluru. I work directly with clients to understand how their teams operate, then design, build and deploy their websites.",
    story:"What happens after a guest sends an enquiry?",
    summary:"Explore client websites from my web development venture and see how I built enquiry tools for two resorts.",
    links:[["Venture website","https://www.tantravruksha.in/"]]
  },
  {
    id:"patchnova",title:"PatchNova",stage:"Security tooling", tools:"React · Data visualisation",
    note:"I built a dashboard that puts the affected asset, severity and review status side by side so teams can decide which patch to tackle first.",
    description:"I built a dashboard for reviewing security findings. It brings the affected asset, severity and review status together so the person handling updates can choose where to start.",
    story:"Which patch deserves attention first?",
    summary:"See how an operator decides which security update needs attention first."
  }
];
// Selected work handled through Tantravruksha. Use the client's preferred destination.
export const clientSites = [
  {name:"MOM LifeLine", sector:"Ambulance services", href:"https://www.moveonmobility.com/"},
  {name:"Future Carrier Services", sector:"Cold chain logistics", href:"https://www.fcscoldchain.com/about"},
  {name:"Sangama Retreat", sector:"Hospitality", href:"https://www.sangamaretreat.in/"},
  {id:"colorbow", name:"7Colorbow Resort", sector:"Hospitality", href:"https://www.7colorbowresort.com/"},
  {id:"shine", name:"Shine Lavish Retreat", sector:"Hospitality", href:"https://www.shinelavishretreat.com/"},
  {name:"Happy Nest Holidays", sector:"Holiday packages", href:"https://www.happynestholidays.com/"},
  {name:"Kashika Holidays", sector:"Tours and travel", href:"https://www.kashikaholidays.com/"},
  {name:"Sharanara Balaga", sector:"Community organisation", href:"https://www.sharanarabalaga.in/"}
];
export const building:Entry={id:"aayama",title:"Aayama",stage:"Personal concept · In progress",url:"index.html#aayama",
  note:"I’m building a workspace where the same task carries its owner, deadline and status from a meeting to a calendar, board or daily report.",
  description:"I’m designing and building a personal workspace that connects tasks, calendars, meetings, delegated work, progress tracking and daily reports. A task I assign in a meeting should keep its owner, deadline and status everywhere it appears."};
export const educational:Entry[]=[
  {id:"themiz",title:"Themiz",stage:"Team project",description:"Chandan K and I explored how Flutter developers could edit Material colours and typography, preview components and export a theme as JSON. The related Flutter version, AppPainter Minimal, draws on the original AppPainter project."},
  {id:"privaileg",title:"PrivAIlegiance",stage:"TeXpedition 2025 · Prototype",description:"We prototyped a consent-based personalisation flow in Python and Streamlit. A visitor chooses which details to share. Simple rules select a message, then the interface explains which choice led to it."},
];
export const personal:Entry[]=[
  {id:"ddia",title:"DDIA Studio",stage:"Personal study tool",description:"I built a study space for Designing Data-Intensive Applications. I pick a systems topic, work through its trade-offs, then revisit the parts I want to understand better."},
  {id:"cashsetu",title:"CashSetu",stage:"Concept · Web demo",description:"How does a cashier’s deposit reach an owner’s dashboard? I made a web demonstration that groups sample deposits by shift. The physical mechanism still needs testing, and the demo uses simulated transactions."},
  {id:"techkalpataru",title:"TechKalpataru",stage:"Planned venture",description:"I’m planning a Bengaluru service for PC and laptop repairs, with home visits and pickup. Installation partners would handle CCTV work."},
  {id:"lab",title:"Personal lab",stage:"Ongoing learning",description:"I use Ubuntu, Docker and Nextcloud to practise self-hosting. I also run local models with Ollama and study networking and distributed systems."}
];
export const about = [
 "At CFOVerse Consulting LLP, I combine software development with business process automation. Alongside my SaaS work, I configure Zoho Books and Zoho Inventory, write Deluge functions and connect applications through APIs.",
 "I prefer to show people a working first version early. After rollout, I pay attention to the workarounds they still need. Those are often the best clues to what I should change next. I document the reasoning behind each change so the next developer can pick up where I left off."
];
export const responsibilities = [
  "Work as a client-facing lead developer, taking SaaS applications from technical design through implementation and release.",
  "Develop user interfaces, application logic and API integrations. Review working versions with users and refine them after launch.",
  "Map business processes with stakeholders and translate their requirements into workflows and technical specifications.",
  "Configure and customise Zoho Books and Zoho Inventory. Write Deluge functions to automate repetitive steps.",
  "Prepare master data and opening balances for migration. Reconcile records, investigate discrepancies and coordinate corrections.",
  "Evaluate AI-assisted summarisation and information processing for everyday business tasks.",
  "Coordinate testing, demonstrations, training and handover. Document decisions and share progress updates."
];
export const skills = [
 ["SaaS development","React, TypeScript, Node.js, REST APIs, PostgreSQL, Docker"],
 ["Automation","Deluge, API integrations, transactional email and AI-assisted workflows"],
 ["Business applications","Zoho Books, Zoho Inventory, process mapping, migration and reconciliation"],
 ["Implementation","Requirements, validation, testing, documentation, training and handover"]
];
