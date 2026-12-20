// The standalone file keeps page titles and the footer in sync with the active view.
if (document.querySelector('#page-index')) {
  const projectsLink = document.querySelector('.nav-projects');
  const backTop = document.querySelector('footer .base a');
  function updateView(){
    const key = location.hash.slice(1);
    if (['page-work','professional','entry-saas'].includes(key)) {
      location.replace(key === 'page-work' ? '#page-projects' : '#saas');
      return;
    }
    const route = document.getElementById(key)?.closest('.route') || document.getElementById('page-index');
    document.title = route.dataset.title;
    backTop.setAttribute('href','#'+route.id);
    if(route.id === 'page-projects') projectsLink.setAttribute('aria-current','page');
    else projectsLink.removeAttribute('aria-current');
  }
  updateView();
  window.addEventListener('hashchange',updateView);
} else if (document.querySelector('.hero')) {
  const oldLink = () => { if (location.hash === '#projects') location.replace('projects.html'); };
  oldLink();
  window.addEventListener('hashchange',oldLink);
}

// The clock is optional. The location remains visible without JavaScript.
const clock = document.querySelector(".time");
if(clock && typeof Intl !== "undefined") {
  const localTime = new Intl.DateTimeFormat("en-GB", {timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false});
  const tick = () => { clock.textContent = localTime.format(new Date())+" IST"; };
  tick();
  clock.hidden = false;
  setInterval(tick,15000);
}

const copyButton = document.querySelector(".copy");
const feedback = document.querySelector(".feedback");
if(copyButton && feedback){
  copyButton.hidden = false;
  let timer;
  copyButton.addEventListener("click",async()=>{
    const link = document.querySelector(".address a");
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(link.textContent);
      feedback.textContent="Email address copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent="Email selected. Use Copy to save it.";
    }
    timer=setTimeout(()=>feedback.textContent="",4000);
  });
}

// Keep the local HTML copy independent of a server, including the PDF.
const embedded = document.querySelectorAll('a[download][href^="data:application/pdf"]');
if(embedded.length && URL.createObjectURL){
  const source = embedded[0].getAttribute("href").split(",")[1];
  const buffer = Uint8Array.from(atob(source), ch=>ch.charCodeAt(0));
  const pdf = URL.createObjectURL(new Blob([buffer], {type:"application/pdf"}));
  embedded.forEach(anchor=>anchor.href=pdf);
}

// Start with a single readable list. A second, decorative copy makes the loop seamless.
const toolkit = document.querySelector('.toolkit');
if (toolkit && window.matchMedia) {
  const strip = toolkit.querySelector('.logo-track');
  const control = toolkit.querySelector('.motion');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const repeat = strip.firstElementChild.cloneNode(true);
  repeat.setAttribute('aria-hidden', 'true');
  let stopped = false;
  function syncMotion(){
    if (reduce.matches) repeat.remove();
    else strip.append(repeat);
    toolkit.classList.toggle('moving',!reduce.matches);
    control.hidden = reduce.matches;
  }
  control.addEventListener('click',()=>{
    stopped = !stopped;
    toolkit.classList.toggle('paused',stopped);
    const action = stopped ? 'Resume technology logos' : 'Pause technology logos';
    control.setAttribute('aria-label',action);
    control.title = action;
  });
  syncMotion();
  if (reduce.addEventListener) reduce.addEventListener('change',syncMotion);
  else if (reduce.addListener) reduce.addListener(syncMotion);
}
