import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {pages} from './src/pages.ts';
import {profile,stories,educational,personal,clientSites,building} from './src/content.ts';
const read = path=>readFileSync(path,'utf8');
const output=name=>read('dist/'+name+'.html');
const ids = html=>Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
for(const p of pages){
  const html=output(p.id);
  test(p.id+' has a single heading, unique IDs, and complete metadata',()=>{
    assert.equal(html.match(/<h1>/g).length,1);
    assert.equal(new Set(ids(html)).size,ids(html).length);
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('name="description"'));
    const preview=html.match(/property="og:image" content="[^"]+\/(cover-[\w-]+\.png)"/);
    assert.ok(preview && existsSync('dist/assets/'+preview[1]));
    const person=JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(person.jobTitle,profile.role);
    assert.equal(person.worksFor.name,profile.company);
    assert.ok(!html.includes('tel:'));
  });
  test(p.id+' contains valid local assets, links and anchors',()=>{
    for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      if(/^(https:|mailto:)/.test(m[1]))continue;
      let [file,fragment]=m[1].split('#');
      file=file||p.id+'.html';
      assert.ok(existsSync('dist/'+file),m[1]);
      if(fragment)assert.ok(ids(read('dist/'+file)).includes(fragment),m[1]);
    }
  });
}
test('Hero features application development and the role demo lives in HydroGuard',()=>{
  const home=output('index'), hydro=output('hydroguard');
  assert.ok(home.includes('assets/bengaluru.webp') && !home.includes('dispenser.svg'));
  assert.ok(hydro.includes('D-014') && hydro.includes('T-027') && hydro.includes('dispenser.svg'));
  assert.ok(home.includes('I build SaaS applications') && home.includes('client-facing lead developer'));
  assert.ok(home.includes('Current role') && home.indexOf('id="saas"')<home.indexOf('id="aayama"'));
  assert.ok(home.includes('Bachelors of Computer Applications') && home.includes('(AI Automation Associate)'));
  assert.ok(home.includes('Personal concept · In progress') && home.includes('href="#aayama"'));
  assert.ok(home.includes('id="saas"'));
});
test('Development stages, service and task views have visible labels for each native choice',()=>{
  for(const [html,names] of [[output('index'),['discovery','build','release','list','board','report']],[output('hydroguard'),['tech','admin']]]){
    for(const id of names){
      const input=html.split('<input ').find(chunk=>chunk.startsWith('id="'+id+'"'));
      assert.ok(input && input.split('>')[0].includes('type="radio"'));
      assert.ok(html.includes('for="'+id+'"'));
    }
  }
});
test('No repository links or external preview URLs are published',()=>{
  for(const {id} of pages) {
    const html=output(id);
    assert.doesNotMatch(html,/claudeusercontent|repository|github\.com\/[^" ]+\//i);
    for(const [,href] of html.matchAll(/href="(https:\/\/github\.com[^"]+)"/g)) assert.equal(href,profile.github);
  }
});
test('Projects covers every public entry and home retains old inbound anchors',()=>{
 for(const item of [...stories,building,...educational,...personal]) assert.ok(output("projects").includes('entry-'+item.id));
 for(const id of ['projects','experience','education','about','contact']) assert.ok(ids(output('index')).includes(id));
});
test('Primary text and interactive foregrounds have at least 4.5 to 1 contrast',()=>{
 function L(hex){return hex.match(/../g).map(h=>parseInt(h,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((s,c,i)=>s+c*[.2126,.7152,.0722][i],0);}
 for(const [fg,bg] of [['161b25','f8f8f5'],['485365','f8f8f5'],['214ac4','f8f8f5'],['ffffff','214ac4'],['cfd0f6','2b2b55'],['e0e0ff','30305d'],['414b5c','edf0f4']]){
  const a=L(fg),b=L(bg);assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5);
 }
});
if(existsSync('Madhuchandra-Portfolio.html')){
 test('Single-file preview embeds the same PDF, fonts and diagram and resolves every fragment',()=>{
  const copy=read('Madhuchandra-Portfolio.html');
  const targets=ids(copy);
  assert.equal(new Set(targets).size,targets.length);
  for(const [,target] of copy.matchAll(/href="#([^"]+)"/g))assert.ok(targets.includes(target),target);
  assert.ok(copy.includes(readFileSync('assets/Madhuchandra-Resume.pdf').toString('base64')));
  assert.ok(copy.includes('data:font/woff2')&&copy.includes('data:image/svg+xml')&&copy.includes('data:image/webp;base64,'));
  assert.ok(!copy.includes('href="assets/')&&!copy.includes('src="assets/'));
 });
}

test('The header and hero open a separate Projects page and home has no project list',()=>{
  const home=output('index');
  assert.equal((home.match(/href="projects.html"/g)||[]).length,2);
  assert.ok(home.includes('href="projects.html">View projects'));
  assert.doesNotMatch(home,/class="project-note"|class="chapter projects"|hydroguard\.html|patchnova\.html/);
  for(const page of pages){
    const html=output(page.id);
    assert.ok(html.includes('href="projects.html">Projects</a>'));
    assert.doesNotMatch(html,/Selected projects|All work|href="(?:index\.html#projects|work\.html)/i);
  }
});
test('Each group has an anchor and the case studies return to the correct group',()=>{
 const page=output('projects');
 const groups=['sites','educational','personal'].map(id=>{
  assert.ok(page.includes('href="#'+id+'"'));
  return page.split('<section id="'+id+'"')[1].split('</section>')[0];
 });
 assert.ok(groups[0].includes('Client projects') && groups[0].includes('tantravruksha.html'));
 assert.equal((groups[0].match(/target="_blank"/g)||[]).length,clientSites.length);
 assert.ok(groups[1].includes('Educational projects'));
 for(const link of ['hydroguard','patchnova']){
   assert.ok(groups[1].includes('href="'+link+'.html"'));
   assert.ok(output(link).includes('href="projects.html#educational"'));
 }
 assert.ok(groups[2].includes('Personal projects') && groups[2].includes('index.html#aayama'));
 assert.ok(output('tantravruksha').includes('projects.html#sites'));
 assert.ok(!groups[0].includes('HydroGuard') && !groups[1].includes('Aayama'));
});
test('Legacy links, canonical metadata and the offline project route agree',()=>{
 assert.ok(read('dist/work.html').includes('projects.html'));
 assert.ok(read('dist/contact.js').includes("location.replace('projects.html')"));
 assert.ok(read('dist/sitemap.xml').includes('/projects.html'));
 assert.ok(!read('dist/sitemap.xml').includes('/work.html'));
 if(existsSync('Madhuchandra-Portfolio.html')){
  const html=read('Madhuchandra-Portfolio.html');
  assert.ok(html.includes('id="page-projects"'));
  assert.ok(html.includes('href="#page-projects">View projects'));
  assert.ok(html.includes('href="#page-projects">Projects'));
  assert.doesNotMatch(html,/Selected projects|All work/i);
 }
});
test('No page requires remote fonts, images or script assets',()=>{
  for(const {id} of pages) assert.doesNotMatch(output(id),/src="(?:https?:)?\/\//);
  const css=read('dist/style.css');
  for(const [,url] of css.matchAll(/url\(([^)]+)\)/g))assert.ok(existsSync('dist/'+url));
  assert.ok(css.includes('prefers-reduced-motion:reduce'));
});
test('Each preview includes the same focusable contact links and PDF',()=>{
  const pdf='assets/Madhuchandra-Resume.pdf';
  assert.deepEqual(readFileSync('dist/'+pdf),readFileSync(pdf));
  for(const {id} of pages){
    const html=output(id);
    for(const url of [profile.github,profile.linkedin,'mailto:'+profile.email,pdf]) assert.ok(html.includes('href="'+url+'"'));
    assert.ok(html.includes('class="skip"') && html.includes('id="content"'));
  }
});
test('The professional title is consistent across the hero, profile and metadata',()=>{
 const page=output('index');
 assert.ok(page.includes('<p class="job">'+profile.role+'</p>'));
 assert.ok(page.includes('<title>'+profile.name+' — '+profile.role+' in Bengaluru</title>'));
 assert.ok(page.includes('I’m a client-facing lead developer at'));
 assert.ok(page.includes('href="#experience">'+profile.company+'</a>'));
 assert.ok(page.includes('I also founded <a href="tantravruksha.html">Tantravruksha Technologies'));
});
test('The technology marquee includes locally bundled marks and a motion control',()=>{
 const home=output('index');
 const icons=JSON.parse(read('src/marks.json'));
 assert.equal(icons.length,new Set(icons.map(icon=>icon.name)).size);
 assert.ok(icons.length>=8);
 for(const {name,path} of icons) assert.ok(home.includes(path+'"/></svg>'+name+'</li>'));
 assert.ok(home.includes('aria-controls="technologies"'));
 assert.ok(read('dist/contact.js').includes('prefers-reduced-motion: reduce'));
 assert.ok(read('dist/style.css').includes('animation-play-state:paused'));
});

test('Client work is linked from both the venture page and Projects',()=>{
 const urls=clientSites.map(site=>site.href);
 assert.equal(new Set(urls).size,urls.length);
 for(const page of ['projects','tantravruksha']){
   const html=output(page);
   const block=html.split('<ul class="client-sites" role="list">')[1].split('</ul>')[0];
   assert.deepEqual([...block.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),urls);
   for(const {name,sector,href} of clientSites){
     assert.equal(new URL(href).protocol,'https:');
     assert.ok(block.includes('>'+name+'</strong>') && block.includes('>'+sector+'</span>'));
     assert.ok(block.includes('href="'+href+'" target="_blank" rel="noopener noreferrer"'));
   }
 }
});
test('Tantravruksha shows selected client work before the hospitality case study',()=>{
 const html=output('tantravruksha');
 assert.ok(html.includes('<h1>Tantravruksha Technologies</h1>'));
 assert.ok(html.indexOf('id="client-websites"')<html.indexOf('id="resort-enquiries"'));
 assert.ok(html.includes('Indian Garage') && html.includes('Sree Byrava Cabs'));
});

test('Resorts have a single row on each page and keep their old anchors',()=>{
 const resorts=[['colorbow','7Colorbow Resort'],['shine','Shine Lavish Retreat']];
 for(const page of ['projects','tantravruksha']){
   const html=output(page);
   const block=html.split('<ul class="client-sites" role="list">')[1].split('</ul>')[0];
   assert.equal((block.match(/<li[ >]/g)||[]).length,8);
   for(const [id,title] of resorts){
     assert.ok(ids(block).includes((page==='projects'?'entry-':'')+id));
     assert.ok(block.includes('<strong>'+title+'</strong>'));
     assert.equal(html.split(title).length-1,1);
   }
   assert.doesNotMatch(html,/class="client"|Guest website|I built a mobile-friendly way|I designed and deployed the guest/);
 }
});
