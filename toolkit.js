'use strict';
const stateNames={ny:'New York',fl:'Florida',other:'Other / not sure'};
const topicNames={general:'General / not sure',family:'Family law',housing:'Housing',debt:'Consumer debt'};
const common=[
'Locate the court name and contact information from any papers you received.',
'Keep copies of notices, orders and correspondence in a safe place.',
'Write down dates shown on court papers and confirm any deadlines with a reliable source.',
'Create a factual timeline of events for your own reference.',
'List the questions you want to ask a court self-help centre or a qualified legal professional.'
];
const extras={general:[],family:['Organize relevant existing court orders and correspondence, if any.','Write down questions about what support or forms may be available.'],housing:['Gather your lease, notices, and any payment records you already have.','Record dates of housing-related communications.'],debt:['Gather any account statements, collection communications and court papers you already have.','Note which information you need to verify with a qualified adviser.']};
const directory={
ny:[{title:'New York Courts — DIY forms',url:'https://www.nycourts.gov/help/diy-forms',description:'Court-provided self-help form programs, including selected family, housing and debt matters.'},{title:'New York Courts — clerk’s office',url:'https://www.nycourts.gov/help/representing-yourself-court/how-clerks-office-can-help',description:'Information about the kinds of assistance court clerks can and cannot offer.'}],
fl:[{title:'Florida Courts Help',url:'https://help.flcourts.gov/about-florida-courts-help',description:'Official self-help information and links to available family law forms and legal aid resources.'},{title:'Florida self-help programme directory',url:'https://help.flcourts.gov/Self-Help-Centers-Near-You',description:'Find court self-help programs by judicial circuit; primarily family law.'}],
other:[]
};
function getTasks(topic){return common.concat(Object.hasOwn(extras,topic)?extras[topic]:[])}
function getResources(state){return (Object.hasOwn(directory,state)?directory[state]:[]).slice()}
function makeChecklist(state,topic,checked){const resources=getResources(state);return ['OpenJustice Toolkit — preparation checklist','Jurisdiction: '+(Object.hasOwn(stateNames,state)?stateNames[state]:stateNames.other),'Issue: '+(Object.hasOwn(topicNames,topic)?topicNames[topic]:topicNames.general),'','Organizational support only. Not legal advice. Verify all deadlines and requirements independently.','',...getTasks(topic).map((task,i)=>(checked.has(i)?'[x] ':'[ ] ')+task),'','Official resources:',...(resources.length?resources.map(r=>r.title+' — '+r.url):['Locate your jurisdiction’s official court website or local legal aid provider.'])].join('\n')}
if(typeof module!=='undefined')module.exports={getTasks,getResources,makeChecklist};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id), checked=new Set();
function progress(){const total=getTasks($('topic').value).length;$('progress').max=total;$('progress').value=checked.size;$('count').textContent=checked.size+' / '+total+' complete'}
function render(){const topic=$('topic').value,state=$('state').value;$('tasks').replaceChildren();getTasks(topic).forEach((task,i)=>{const label=document.createElement('label');label.className='task';const input=document.createElement('input');input.type='checkbox';input.checked=checked.has(i);input.addEventListener('change',()=>{if(input.checked)checked.add(i);else checked.delete(i);progress()});const span=document.createElement('span');span.textContent=task;label.append(input,span);$('tasks').append(label)});$('resources').replaceChildren();const resources=getResources(state);if(!resources.length){const p=document.createElement('p');p.textContent='This version does not cover your jurisdiction. Locate your official court website or a local legal aid provider.';$('resources').append(p)}resources.forEach(r=>{const div=document.createElement('div');div.className='resource';const a=document.createElement('a');a.href=r.url;a.rel='noreferrer';a.textContent=r.title+' ↗';const p=document.createElement('p');p.textContent=r.description;div.append(a,p);$('resources').append(div)});progress()}
function reset(){checked.clear();$('status').textContent='';render()}
$('state').addEventListener('change',reset);$('topic').addEventListener('change',reset);$('reset').addEventListener('click',()=>{reset();$('status').textContent='Checklist cleared.'});$('print').addEventListener('click',()=>window.print());
$('download').addEventListener('click',()=>{const blob=new Blob([makeChecklist($('state').value,$('topic').value,checked)],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='openjustice-checklist.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='Checklist download requested.'});render();
}

