'use strict';
(() => {
 const $=id=>document.getElementById(id);
 const aliases={setup:'prepare',workbooks:'prepare',processes:'guides','guide-section':'guides',library:'find-help','urgent-help':'find-help',mission:'about',support:'about',faq:'about','dictionary-section':'dictionary','case-selection':'start'};
 const pages=[...document.querySelectorAll('[data-view]')], hero=document.querySelector('.hero');
 const map=document.getElementById('maps-context'), directory=document.getElementById('directory-context');
 const selection=$('case-selection');
 function updateScope(){
  const value=$('state').value;
  const label=$('state').selectedOptions[0].textContent;
  $('selection-note').textContent=value==='other'?'Choose New York or Florida for state-specific guides. Nationwide help remains available.':'Showing resources for '+label+'. Changing your selection resets the checklist.';
  map.hidden=value==='other'; directory.hidden=value==='other';
 }
 function route(scroll){
  const hash=location.hash.slice(1)||'start';
  if(hash==='main')return;
  const route=aliases[hash]||hash;
  const active=pages.some(p=>p.id===route)?route:'start';
  for(const p of pages)p.hidden=p.id!==active;
  hero.hidden=active!=='start';
  selection.hidden=!['start','guides','prepare','find-help'].includes(active);
  document.querySelectorAll('.section-nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  updateScope();
  if(scroll){
   requestAnimationFrame(()=>{
    const target=aliases[hash]&&hash!=='case-selection'?$(hash):hash==='case-selection'?selection:null;
    if(target&&!target.closest('[hidden]')) target.scrollIntoView({block:'start'});
    else window.scrollTo({top:0,behavior:'instant'});
   });
  }
 }
 $('state').addEventListener('change',updateScope);
 window.addEventListener('hashchange',()=>route(true));route(!!location.hash);
})();
