'use strict';
(() => {
 const $=id=>document.getElementById(id);
 const aliases={'county-help':'find-help','before-contact':'find-help',papers:'prepare','free-legal-help':'find-help','court-costs':'find-help','pro-bono-volunteer':'professionals',setup:'prepare',workbooks:'prepare','first-court':'prepare',processes:'guides','guide-section':'guides',library:'find-help','urgent-help':'find-help','accessibility-help':'find-help','official-forms':'find-help',mission:'about',founder:'about',support:'about',faq:'about','dictionary-section':'dictionary','case-selection':'start','primary-sources':'professionals','review-register':'professionals'};
 const pages=[...document.querySelectorAll('[data-view]')], hero=document.querySelector('.hero');
 const map=$('maps-context'), directory=$('directory-context'), selection=$('case-selection');
 function updateScope(){
  const value=$('state').value, label=$('state').selectedOptions[0].textContent;
  $('selection-note').textContent=value==='other'?'Choose New York or Florida for tailored guides. Other states can still use general preparation and nationwide help.':'Showing '+label+' resources. Changing state or issue resets the checklist.';
  map.hidden=value==='other'; directory.hidden=false;$('tailored-resources').hidden=value==='other';if(value!=='other')$('resource-title').textContent=label+' resources for your issue';
  const aid=document.querySelector('.aid-state-grid');if(aid&&value!=='other'){const item=aid.querySelector('[data-aid-state="'+value+'"]');if(item&&aid.firstElementChild!==item)aid.prepend(item)}
  $('guide-no-state').hidden=value!=='other';
  $('selected-guides').textContent=value==='other'?'Browse legal guides':'See '+label+' guides';
 }
 function setSelect(id,value){
  const node=$(id);
  if(value&&[...node.options].some(o=>o.value===value)&&node.value!==value){node.value=value;node.dispatchEvent(new Event('change',{bubbles:true}))}
 }
 function route(scroll){
  const [raw,query='']=(location.hash.slice(1)||'start').split('?');
  if(raw==='main'&&pages.some(p=>p.hidden))return;
  const params=new URLSearchParams(query);
  setSelect('state',params.get('state'));setSelect('topic',params.get('topic'));
  const key=aliases[raw]||raw, active=pages.some(p=>p.id===key)?key:'start';
  for(const p of pages)p.hidden=p.id!==active;
  hero.hidden=active!=='start';selection.hidden=!['start','guides','prepare'].includes(active);
  document.querySelectorAll('.section-nav a, .professional-nav').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  updateScope();
  if(scroll)requestAnimationFrame(()=>{
    let target=aliases[raw]?$(raw):null;
    if(active==='guides'&&params.has('guide')){const guide=$('guide-'+params.get('guide'));if(guide){guide.open=true;target=guide}}
    if(target&&!target.closest('[hidden]')){target.scrollIntoView({block:'start'});const heading=target.querySelector('h2,h3,summary')||target;heading.tabIndex=-1;heading.focus({preventScroll:true})}
    else{window.scrollTo({top:0,behavior:'instant'});const heading=active==='start'?hero.querySelector('h1'):$(active).querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
   });
 }
 document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>setSelect('topic',a.dataset.topic)));
 $('state').addEventListener('change',updateScope);
 $('text-size').addEventListener('click',()=>{const large=document.documentElement.classList.toggle('large-text');$('text-size').setAttribute('aria-pressed',String(large));$('text-size').setAttribute('aria-label',large?'Restore standard text size':'Increase text size')});
 window.addEventListener('hashchange',()=>route(true));route(!!location.hash);
})();
