import marks from "./marks.json" with {type:"json"};
import {profile as p,current,stories,clientSites,building,educational,personal,about,responsibilities,skills,type Entry} from "./content.ts";
import {heroFigure,hydroDemo,processFigure,storyFig,aayama,mail,copy} from "./figures.ts";

const icon=(d:string,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="${d}"/></svg>`;
const back=icon('M20 12H4m6-6-6 6 6 6'),arrow=icon('M4 12h16m-6-6 6 6-6 6'),external=icon('M5 19 19 5M6 5h13v13'),down=icon('M12 3v17m-6-6 6 6 6-6'),download=icon("M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5");
const pin=icon("M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",16);
const github='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.07.67-3.72-1.31-3.72-1.31-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.11.08 1.7 1.14 1.7 1.14.99 1.69 2.58 1.2 3.21.91.1-.72.39-1.21.7-1.49-2.45-.28-5.03-1.23-5.03-5.46 0-1.2.43-2.19 1.14-2.96-.12-.28-.5-1.4.1-2.92 0 0 .92-.3 3.02 1.13a10.67 10.67 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.1 2.92.71.77 1.14 1.76 1.14 2.96 0 4.24-2.58 5.18-5.04 5.46.4.34.75 1.02.75 2.05v3.06c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/></svg>';
const linked='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.5 8v10.6h3.2V9H4.5Zm1.6-5a1.85 1.85 0 1 0 .01 3.7A1.85 1.85 0 0 0 6.1 4Zm4 5v10.6h3.2v-5.25c0-1.4.26-2.8 2-2.8s1.76 1.57 1.76 2.89v5.16h3.2v-5.84c0-2.87-.62-5.04-3.94-5.04-1.59 0-2.67.87-3.11 1.71h-.04V9Z"/></svg>';
const pdfLink=(label:string)=>`<a class="resume" href="assets/Madhuchandra-Resume.pdf" download="Madhuchandra-Resume.pdf" aria-label="Download résumé (PDF)">${label}${download}</a>`;
function links(entry: Entry){
  return (entry.links||[]).map(([label,url])=>`<a class="text-link" href="${url}">${label} ${external}</a>`).join("");
}
const url = (entry:Entry)=>entry.url||entry.id+".html";
const nav=`<header class="mast"><div class="wrap bar">
  <a class="brand" href="index.html" aria-label="B M Madhuchandra home">BMM<span>.</span></a>
  <nav aria-label="Primary"><a href="index.html#experience">Experience</a><a class="nav-projects" href="projects.html">Projects</a><a href="index.html#about">About</a><a href="index.html#contact">Contact</a></nav>
  ${pdfLink('Résumé')}
</div></header>`;
const footer=`<footer id="contact"><div class="wrap">
  <div class="chapter connect"><div class="chapter-label"><h2>Get in touch</h2></div><div>
    <p>Have a software problem you’d like to discuss?</p>
    <div class="address"><a href="mailto:${p.email}">${p.email}</a><button type="button" class="copy" title="Copy email address" aria-label="Copy email address" hidden>${copy}</button></div>
    <div class="feedback" role="status"></div>
    <div class="links"><a class="text-link" href="${p.github}">GitHub ${external}</a><a class="text-link" href="${p.linkedin}">LinkedIn ${external}</a>${pdfLink('Résumé')}</div>
  </div></div>
  <div class="base"><span>© 2026 ${p.name}</span><a href="#top">Back to top ↑</a></div>
</div></footer>`;

const roleSubtitle = `<strong class="role-subtitle">(${p.role})</strong>`;
function technologies(){
  const logos=marks.map(({name,slug,path})=>
    `<li class="tech-${slug}"><svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>${name}</li>`
  ).join("");
  return `<section class="toolkit" aria-labelledby="tools-title">
    <h2 id="tools-title">Tech stack</h2>
    <div class="logo-window">
      <div class="logo-track" id="technologies"><ul role="list">${logos}</ul></div>
    </div>
    <button class="motion" type="button" aria-label="Pause technology logos" aria-controls="technologies" title="Pause technology logos" hidden>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path class="stop" d="M4 2.5h2.6v11H4zm5.4 0H12v11H9.4z"/><path class="start" d="M4 2.1L14 8 4 13.9Z"/></svg>
    </button>
  </section>`;
}

function home(){
  return `<div class="wrap">
  <section class="hero" aria-label="Introduction">
    <div class="intro">
      <div class="location">${pin}${p.location}<span class="time" hidden></span></div>
      <h1>B.&nbsp;M. Madhuchandra<span aria-hidden="true">.</span></h1>
      <p class="job">${p.role}</p>
      <p class="lead">I’m a client-facing lead developer at <a href="#experience">${p.company}</a>. I build SaaS applications and automate business workflows. I also founded <a href="tantravruksha.html">Tantravruksha Technologies</a>.</p>
      <div class="actions"><a class="primary" href="projects.html">View projects ${arrow}</a>
        <div class="social"><a href="${p.github}" aria-label="GitHub profile" title="GitHub">${github}</a><a href="${p.linkedin}" aria-label="LinkedIn profile" title="LinkedIn">${linked}</a><a href="mailto:${p.email}" aria-label="Email me" title="Email me">${mail}</a></div>
      </div>
    </div>${heroFigure()}
  </section>

  ${technologies()}

  <section id="experience" class="chapter">
    <div class="chapter-label"><h2>Experience</h2></div>
    <div class="career">
      <article id="saas">
        <div class="job-line"><h3>${current.title}</h3><span class="date live">${current.stage}</span></div>
        ${roleSubtitle}<div class="organisation">${p.company}</div>
        <p>${current.description}</p>
        <details><summary>Responsibilities</summary><ul>${responsibilities.map(r=>'<li>'+r+'</li>').join('')}</ul></details>
      </article>
      <article>
        <div class="job-line"><h3>Founder &amp; Developer</h3><span class="date">Nov 2025 – Present</span></div>
        <div class="organisation"><a href="tantravruksha.html">Tantravruksha Technologies ${arrow}</a></div>
        <p>I run an independent web development venture in Bengaluru. I work directly with business owners, design the customer experience and deploy the websites and tools their teams use.</p>
      </article>
      <article>
        <div class="job-line"><h3>IoT Intern</h3><span class="date">Sep – Oct 2025</span></div>
        <div class="organisation">Cisco Centre of Excellence, R.V. College of Engineering</div>
        <p>I tested data pipelines and validated integrations for an industrial IoT project. I documented the results for both engineering and business teams.</p>
      </article>
    </div>
  </section>

  <section class="chapter now" id="aayama">
    <div class="chapter-label"><h2>Currently building</h2></div>
    <div class="experiment"><div class="job-line"><h3>Aayama</h3><span class="date">${building.stage}</span></div>
      <p>${building.description}</p>
      <details class="try"><summary>Explore the concept</summary>
        <p>Switch between the list, Kanban board and daily report. Each one reads the same sample tasks.</p>
        ${aayama()}
        <h4>What I’m planning</h4>
        <p>Each workspace will have its own modules. I’m planning projects, email, files, notes and whiteboards alongside a daily activity timeline. For personal use, I want to track habits, money and learning.</p>
        <p>I’m exploring Next.js, TypeScript and Supabase with PostgreSQL, with separate workspace permissions and a single task record across views. Aayama is a personal concept in development.</p>
      </details>
    </div>
  </section>

  <section id="about" class="chapter">
    <div class="chapter-label"><h2>About me</h2><nav aria-label="Background"><a href="#skills">Skills</a><a href="#education">Education</a></nav></div>
    <div class="bio">
      <p>${about[1]}</p>
      <p>${about[0]}</p>
      <p>Outside work, I’m building <a class="inline" href="#aayama">Aayama</a> and reading <em>Designing Data-Intensive Applications</em>. I run a small <a class="inline" href="projects.html#entry-lab">Ubuntu home lab</a> to explore self-hosting, networking and local AI models.</p>
      ${processFigure()}
      <section class="history" id="skills"><h3>Skills</h3><dl>${skills.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl></section>
      <section class="history" id="education"><h3>Education</h3>
        <article><h4>Master of Computer Applications</h4><p>R.V. College of Engineering, Bengaluru</p></article>
        <article><h4>Bachelors of Computer Applications</h4><p>Bangalore Institute of Management Studies</p></article>
      </section>
    </div>
  </section></div>`;
}


function clientList(prefix = ""){
  return `<ul class="client-sites" role="list">${clientSites.map(({id,name,sector,href})=>{
    const domain=new URL(href).hostname.replace(/^www\./,"");
    const anchor = id ? ` id="${prefix}${id}"` : "";
    return `<li${anchor}><a href="${href}" target="_blank" rel="noopener noreferrer">
      <strong>${name}</strong><span class="sector">${sector}</span>
      <span class="domain">${domain}</span>${external}<span class="sr">Opens in a new tab</span>
    </a></li>`;
  }).join("")}</ul>`;
}

function projectEntry(item:Entry){
  const linked = item.story || item.url;
  const title = linked
    ? `<a href="${url(item)}">${item.title}${arrow}</a>`
    : item.title;
  return `<article class="project-note" id="entry-${item.id}">
    <h3>${title}</h3>
    <p>${item.note || item.description}</p>
    <div class="meta">${item.stage}${item.tools ? ' · '+item.tools : ''}</div>
  </article>`;
}

function projects(){
  const venture = stories.find(item=>item.id==="tantravruksha")!;
  const coursework = stories.filter(item=>item.id!==venture.id);
  return `<div class="wrap project-page" id="projects">
    <div class="projects-header">
      <h1>Projects<span aria-hidden="true">.</span></h1>
      <nav class="subnav" aria-label="Project categories">
        <a href="#sites">Client ${down}</a>
        <a href="#educational">Educational ${down}</a>
        <a href="#personal">Personal ${down}</a>
      </nav>
    </div>
    <section id="sites" class="chapter project-group" aria-labelledby="client-title">
      <div class="chapter-label" id="entry-tantravruksha">
        <h2 id="client-title">Client projects</h2>
        <a class="text-link" href="${url(venture)}">${venture.title} ${arrow}</a>
      </div>
      ${clientList("entry-")}
    </section>
    <section id="educational" class="chapter project-group" aria-labelledby="educational-title">
      <div class="chapter-label"><h2 id="educational-title">Educational projects</h2></div>
      <div class="project-list" id="stories">${[...coursework,...educational].map(projectEntry).join('')}</div>
    </section>
    <section id="personal" class="chapter project-group" aria-labelledby="personal-title">
      <div class="chapter-label"><h2 id="personal-title">Personal projects</h2></div>
      <div class="project-list" id="building">${projectEntry(building)}<div id="explore">${personal.map(projectEntry).join('')}</div></div>
    </section>
  </div>`;
}

const reading: Record<string,string> = {
  hydroguard:`<h2>Start with the dispenser</h2>
    <p>A technician called to a site needs to know whether this machine has had the same problem before. I made the dispenser the starting point. Scanning its QR code identifies the unit and brings its service history into reach.</p>
    <h2>Keep the record together</h2>
    <p>Take the sample record below. Dispenser D-014 has low flow and its filter was replaced on 12 November. A technician looking at ticket T-027 needs both pieces of information before deciding what to inspect.</p>
    <p>An administrator needs to know whether anyone has taken the ticket. In that view, I show who has the assignment and whether the visit is still open. The ticket stays linked to D-014, so a handover keeps the service history intact.</p>
    ${hydroDemo()}
    <h2>Separate views and permissions</h2>
    <p>Showing every field would make it easier to build one screen, but harder to find the next action. I split the interface by role and used access checks for the underlying records. Changing the visible fields alone would leave the data exposed.</p>
    <h2>What the demo covers</h2>
    <p>The public demo documents device records, maintenance history and ticket assignment. It uses React and TypeScript with a Deno and Hono backend, Supabase Auth and PostgreSQL. These details describe the demo version. The example on this site uses fictional data.</p>
`,
  tantravruksha:`<p>I designed the enquiry form around three details the resort team needs to check availability. When is the visit, how many guests are coming and what kind of stay do they want?</p>
    <div class="drawing-panel tantravruksha">${storyFig("tantravruksha")}</div>
    <p>The guest receives an acknowledgement. Staff check availability before confirming the booking.</p>
    <p class="also">Tantravruksha’s other clients include Indian Garage and Sree Byrava Cabs.</p>`,
  patchnova:`<h2>Give the reviewer a starting point</h2>
    <p>A long list of findings tells a team how much work there is. The next decision is which item someone should review. I built PatchNova to bring findings into a dashboard, with views for reviewing individual items and reporting on them.</p>
    <h2>Read across a row</h2>
    <p>In the fictional queue above, the public site has a critical finding awaiting review. Someone is already handling the staff portal. I’d check the public site first, then ask the owner of the portal for an update.</p>
    <h2>Keep the judgement visible</h2>
    <p>A single score makes sorting easy but hides why an item moved up. I want the reviewer to see the affected asset, severity and whether someone has already picked it up. The table illustrates that design choice with sample data.</p>
    <h2>What I built</h2>
    <p>I built a React dashboard with views for individual findings, reporting and AI-assisted analysis. The table here is a design example. It shows no actual scan results or measured remediation times.</p>`
};
function venturePage(s:Entry){
  return `<article class="wrap case venture">
    <div class="case-top"><a href="projects.html#sites" class="text-link">${back} Client projects</a>${links(s)}</div>
    <div class="case-title"><div class="kicker">Founder &amp; Developer</div><h1>${s.title}</h1><p>${s.description}</p></div>
    <section id="client-websites"><div class="client-heading"><h2>Selected client websites</h2></div>
      ${clientList()}
    </section>
    <div class="reading" id="resort-enquiries">
      <div class="kicker">Case study · Hospitality</div>
      <h2>${s.story}</h2>${reading.tantravruksha}
      <div class="case-end"><a class="text-link" href="#client-websites">Client websites ↑</a><a class="text-link" href="projects.html">All projects ${arrow}</a></div>
    </div>
  </article>`;
}
function casePage(s:Entry){
  if(s.id==="tantravruksha")return venturePage(s);
  return `<article class="wrap case"><div class="case-top"><a href="projects.html#educational" class="text-link">${back} Educational projects</a><span class="date">${s.stage}</span></div>
    <div class="case-title"><div class="kicker">${s.title}</div><h1>${s.story}</h1><p>${s.description}</p></div>
    <div class="drawing-panel ${s.id}">${storyFig(s.id)}</div>
    <div class="reading">${reading[s.id]}<div class="case-end"><div class="links">${links(s)}</div><a class="text-link" href="projects.html">All projects ${arrow}</a></div></div>
  </article>`;
}
export const pages=[
 {id:"index",title:p.name+" — "+p.role+" in Bengaluru",description:p.intro,content:home()},
 {id:"projects",title:"Projects — "+p.name,description:"Client websites built through Tantravruksha Technologies, educational projects including HydroGuard and PatchNova, and personal projects in development.",content:projects()},
 ...stories.map(s=>({id:s.id,title:s.title+" — "+(s.id==="tantravruksha"?"Client websites by "+p.name:s.story),description:s.summary!,content:casePage(s)}))
];
export {nav,footer};
