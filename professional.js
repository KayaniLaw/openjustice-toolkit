'use strict';
(() => {
 const states={ny:'New York',fl:'Florida'},topics={general:'General / small claims',family:'Family',housing:'Housing',debt:'Consumer debt'};
 const records=Object.keys(states).flatMap(state=>Object.keys(topics).flatMap(topic=>getGuides(state,topic).map(g=>({state,topic,...g}))));
 const $=id=>document.getElementById(id);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 const link=(name,url)=>{const a=el('a',name);a.href=url;configureExternalLink(a);return a};
 const url=r=>'#guides?state='+r.state+'&topic='+r.topic+'&guide='+encodeURIComponent(r.id);
 const matching=()=>records.filter(r=>($('review-state').value==='all'||r.state===$('review-state').value)&&($('review-topic').value==='all'||r.topic===$('review-topic').value)&&[r.title,r.summary,states[r.state],topics[r.topic]].join(' ').toLowerCase().includes($('review-search').value.trim().toLowerCase()));
 function render(){
  const results=matching();$('review-count').textContent=results.length+' of '+records.length+' published guides';$('review-results').replaceChildren();
  for(const r of results){const article=el('article',null,'review-item');const details=el('details');details.append(el('summary',r.links.length+' source links'));const list=el('ul');r.links.forEach(s=>{const li=el('li');li.append(link(s.title,s.url));list.append(li)});details.append(list);const title=el('h3');title.append(link(r.title,url(r)));article.append(el('p',states[r.state]+' · '+topics[r.topic],'review-meta'),title,el('p','Independent review pending','review-pending'),details);$('review-results').append(article)}
  if(!results.length)$('review-results').append(el('p','No matching guides. Try a different search or select both states.'));
 }
 for(const id of ['review-state','review-topic','review-search'])$(id).addEventListener(id==='review-search'?'input':'change',render);
 $('review-download').addEventListener('click',()=>{
  const csv=[['State','Subject','Guide','Public link','Independent review','Sources'],...matching().map(r=>[states[r.state],topics[r.topic],r.title,'https://justicewithoutbarriers.com/'+url(r),'Pending',r.links.map(s=>s.url).join(' | ')])].map(row=>row.map(value=>'"'+value.replaceAll('"','""')+'"').join(',')).join('\r\n');
  const href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=href;a.download='justice-without-barriers-guide-register.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000)
 });render();
})();
