import {mkdirSync, readFileSync, writeFileSync, cpSync} from "node:fs";
import {pages,nav,footer} from "./src/pages.ts";
import {profile as p} from "./src/content.ts";
const read=(path:string)=>readFileSync(path,"utf-8");
const save=(path:string,data:string)=>writeFileSync(path,data);
const base=p.site;
const current=(id:string)=>base+(id==="index"?"":id+".html");
const json=JSON.stringify({"@context":"https://schema.org","@type":"Person","name":p.name,"url":p.site,"jobTitle":p.role,"worksFor":{"@type":"Organization","name":p.company},"sameAs":[p.github,p.linkedin],"knowsAbout":["SaaS development","Business process automation","Full-stack development","Zoho Books","Zoho Inventory","Data reconciliation"]});
const esc=(s:string)=>s.replaceAll("&","&amp;").replaceAll('"',"&quot;");
const head=(page:typeof pages[number])=>`<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="#f8f8f5"><link rel="icon" href="assets/mark.svg" type="image/svg+xml">
<link rel="canonical" href="${current(page.id)}"><meta property="og:url" content="${current(page.id)}">
<meta property="og:type" content="${page.id==="index"?"profile":"website"}"><meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${base}assets/cover-${page.id}.png"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json}</script>`;
const start='</head><body id="top"><a href="#content" class="skip">Skip to content</a>'+nav+'<main id="content">';
const stop='</main>'+footer+'</body></html>';
mkdirSync("dist",{recursive:true});
cpSync("assets","dist/assets",{recursive:true});
cpSync("src/style.css","dist/style.css");
cpSync("src/contact.js","dist/contact.js");
for(const page of pages){
  // The legacy homepage fragment now lands on the link when scripts are off.
  const content=page.id==="index" ? page.content.replace('<a class="primary"', '<a id="projects" class="primary"') : page.content;
  const top=page.id==="projects" ? start.replace('class="nav-projects"', 'class="nav-projects" aria-current="page"') : start;
  save("dist/"+page.id+".html",head(page)+'<link rel="stylesheet" href="style.css"><script src="contact.js" defer></script>'+top+content+stop);
}
// Keep the old work index address out of the sitemap while preserving bookmarked projects.
save("dist/work.html",`<!doctype html><html lang="en-IN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Projects — ${p.name}</title><link rel="canonical" href="${current("projects")}">
<script>location.replace(["#entry-saas","#professional"].includes(location.hash) ? "index.html#saas" : "projects.html"+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=projects.html"></noscript></head>
<body><a href="projects.html">Projects</a></body></html>`);
save("dist/robots.txt","User-agent: *\nAllow: /\nSitemap: "+base+"sitemap.xml\n");
save("dist/sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(o=>'<url><loc>'+current(o.id)+'</loc></url>').join("\n")+'</urlset>');
// An offline review copy uses fragments to keep all five pages in a single file.
if(process.argv.includes("--offline")){
  const views = pages.map(o=>'<div class="route" id="page-'+o.id+'" data-title="'+esc(o.title)+'">'+o.content+'</div>').join("\n");
  const routes = '.route{display:none}.route:target,.route:has(:target),body:not(:has(.route:target,.route :target)) #page-index{display:block}';
  let data=head(pages[0])+'<style>'+read("src/style.css")+routes+'</style>'+start+views+stop.replace('</body>', '<script>'+read("src/contact.js")+'</script></body>');
  data=data.replace(/href="([a-z]+)\.html(?:#([a-z-]+))?"/g, (s,id,hash)=>'href="#'+(hash||'page-'+id)+'"');
  const formats:Record<string,string>={webp:"image/webp",ttf:"font/ttf",woff2:"font/woff2",svg:"image/svg+xml",pdf:"application/pdf"};
  data=data.replace(/assets\/[\w-]+\.(ttf|woff2|svg|pdf|webp)/g,(path,ext)=>"data:"+formats[ext]+";base64,"+readFileSync(path).toString("base64"));
  save("Madhuchandra-Portfolio.html",data);
}
console.log("Built "+pages.length+" static pages.");
