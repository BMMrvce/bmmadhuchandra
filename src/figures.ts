export const mail = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>';
export const copy = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15.5 5V4a1.5 1.5 0 0 0-1.5-1.5H5A2.5 2.5 0 0 0 2.5 5v9A1.5 1.5 0 0 0 4 15.5h1"/></svg>';
export function heroFigure(){
  return `<figure class="city"><img width="1536" height="1024" fetchpriority="high" src="assets/bengaluru.webp" alt="An ink illustration of a developer working at a desk overlooking Bengaluru."></figure>`;
}
export function processFigure(){
  const stages = [
    {id:"discovery", title:"Discovery", body:"I ask clients to walk me through a real example, including the exceptions a written brief might miss."},
    {id:"build", title:"Build", body:"I build a small, working version first. Watching users try it helps me spot design problems while they’re still easy to fix."},
    {id:"release", title:"Release", body:"I test edge cases with users, demonstrate the changes and prepare handover notes for the team."}
  ];
  return `<figure class="process">
    <figcaption>How I work</figcaption>
    <fieldset class="switch">
      <legend class="sr">Explore my development process</legend>
      ${stages.map(({id,title},i)=>`<input id="${id}" type="radio" name="stage" ${i?'':'checked'}><label for="${id}">${title}</label>`).join("")}
    </fieldset>
    <div class="process-copy" aria-live="polite" aria-atomic="true">
      ${stages.map(({id,body})=>`<p class="step-${id}">${body}</p>`).join("")}
    </div>
  </figure>`;
}
export function hydroDemo(){
  return `<figure class="field" id="demo">
  <div class="field-body">
    <div class="drawing"><img width="280" height="376" src="assets/dispenser.svg" alt="Line drawing of a sample water dispenser labelled D-014."></div>
    <div class="record">
      <div class="paper-head"><span>Service record</span><span class="mono">Sample</span></div>
      <fieldset class="switch">
        <legend class="sr">View the service record as</legend>
        <input id="tech" type="radio" name="role" checked><label for="tech">Technician</label>
        <input id="admin" type="radio" name="role"><label for="admin">Administrator</label>
      </fieldset>
      <dl class="ids"><div><dt>Device</dt><dd>D-014</dd></div><div><dt>Ticket</dt><dd>T-027</dd></div></dl>
      <div aria-live="polite" aria-atomic="true">
        <dl class="technical"><div><dt>Reported issue</dt><dd>Low water flow</dd></div><div><dt>Last service</dt><dd>12 Nov · Filter replaced</dd></div></dl>
        <dl class="admin"><div><dt>Assigned to</dt><dd>Service team B</dd></div><div><dt>Ticket status</dt><dd>Open · Visit pending</dd></div></dl>
      </div>
    </div>
  </div>
  <figcaption><span>HydroGuard · Illustrative service record</span><span>Sample data</span></figcaption>
  </figure>`;
}
const symbols=[
  '<path d="M9 9h12v12H9zm26 0h12v12H35zM9 35h12v12H9zM15 15h.5M41 15h.5M15 41h.5M28 9v11m0 6h8v7h6v-6h5M9 28h12m7 5v14h5m5-7v7h9v-8M3 16V3h13m24 0h13v13M3 40v13h13m24 0h13V40"/>',
  '<path d="M14 12h-4v40h36V12h-5M19 6h18v11H19zM24 6V3h8v3M19 26h18M19 34h18m-18 8h10"/>',
  '<path d="M5 12h46v11a6 6 0 0 0 0 12v10H5V35a6 6 0 0 0 0-12zM35 12v5m0 6v4m0 6v4m0 4v4M14 28l5 5 9-10"/>',
  '<rect x="4" y="11" width="48" height="34" rx="3"/><path d="m5 14 23 17 23-17M5 43l15-17m31 17L36 26"/>',
  '<rect x="5" y="9" width="46" height="40" rx="3"/><path d="M5 20h46M13 14h.1m6 0h.1M13 29h21M13 35h30m-30 6h11"/>',
  '<path d="M5 36V25a23 23 0 0 1 46 0v11M5 25h10v16H9a4 4 0 0 1-4-4zm46 0H41v16h6a4 4 0 0 0 4-4ZM46 41v5a4 4 0 0 1-4 4H30m-7 0h7"/>'
];
function flow(items:string[],offset:number) {
  return '<ol class="sequence">'+items.map((x,i)=>`<li><svg width="50" height="50" viewBox="0 0 56 56" stroke="currentColor" fill="none" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${symbols[i+offset]}</svg><span>${x}</span></li>`).join('')+'</ol>';
}
export function storyFig(id:string){
  if(id==="hydroguard")return flow(["Scan device","Read history","Assign ticket"],0);
  if(id==="tantravruksha")return flow(["Enquiry","Staff inbox","Follow-up"],3);
  return `<figure class="table-art"><table>
    <caption>Sample review queue</caption>
    <thead><tr><th scope="col">Asset</th><th scope="col">Severity</th><th scope="col">Review</th></tr></thead>
    <tbody><tr><th scope="row">Public site</th><td>Critical</td><td>Next</td></tr>
    <tr><th scope="row">Staff portal</th><td>High</td><td>Assigned</td></tr>
    <tr><th scope="row">Test server</th><td>Medium</td><td>Planned</td></tr></tbody></table></figure>`;
}
const tasks = [
  {status:"To do", title:"Share meeting notes",owner:"Me", due:"Wed 16"},
  {status:"Doing", title:"Review the prototype",owner:"Mira", due:"Thu 17"},
  {status:"Done", title:"Plan the next sprint",owner:"Me", due:"Mon 14"}
];
export function aayama(){
  return `<figure class="workspace">
    <div class="ws-head"><strong>Aayama</strong><fieldset class="switch"><legend class="sr">Task view</legend>
      <input id="list" name="tasks" type="radio" checked><label for="list">List</label>
      <input id="board" name="tasks" type="radio"><label for="board">Kanban</label>
      <input id="report" name="tasks" type="radio"><label for="report">Report</label>
    </fieldset></div>
    <div class="week" aria-hidden="true">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((day,i)=>'<div>'+day+'<b>'+(14+i)+'</b></div>').join('')}</div>
    <div class="tasks" aria-live="polite">${tasks.map(t=>'<div><span>'+t.status+'</span><b>'+t.title+'</b><small>'+t.owner+' · '+t.due+'</small></div>').join('')}</div>
    <div class="task-report" aria-live="polite"><strong>Daily report · Wed 16</strong>
      ${[...tasks].reverse().map(t=>'<p><span>'+t.status+'</span><b>'+t.title+'</b><small>'+t.owner+' · '+t.due+'</small></p>').join('')}</div>
    <figcaption>Concept preview · Sample tasks</figcaption></figure>`;
}
