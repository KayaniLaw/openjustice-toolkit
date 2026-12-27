'use strict';
// Educational material; not a decision engine. Keep each map tied to its jurisdiction.
(function(){
const glossarySource='https://www.nycourts.gov/help/courthelp/legal-glossary';
const federalGlossary='https://www.mtd.uscourts.gov/glossary-legal-terms';
const terms=[
['Action','Court procedure','A formal lawsuit or court proceeding.','The case number identifies your action.'],
['Adjournment','Court procedure','A change to a later date for a court event.','Confirm the new date with the court; do not assume a request was granted.'],
['Affidavit','Documents','A written statement of facts sworn or affirmed before an authorized person.','An affidavit of service records how papers were delivered.'],
['Affirmation','Documents','A statement made as true under the applicable legal requirements, sometimes used instead of a sworn affidavit.','Check whether your court accepts an affirmation for the particular filing.'],
['Alimony / maintenance','Family','Financial support that one spouse may be ordered to pay the other.','Florida often uses alimony; New York often uses maintenance.'],
['Answer','Documents','A formal response to the claims made against you in a case.','Responding to a collector by letter is not the same as answering a lawsuit.'],
['Appeal','Court procedure','A request for a higher court to review a lower court decision.','Appeal deadlines and procedures can be strict.'],
['Arrears','Family','Amounts that were due under a payment obligation but remain unpaid.','Child support arrears may be recorded separately from current support.'],
['Burden of proof','Court procedure','The responsibility to establish a claim or issue to the required legal standard.','Different issues can have different burdens.'],
['Case number / index number','Documents','The identifier assigned to a court case.','New York Supreme Court cases often use an index number.'],
['Child support','Family','Money paid for a child’s support, usually under an agreement or court or agency order.','A change in income does not automatically change an existing order.'],
['Civil case','Court procedure','A noncriminal court dispute, often involving money, family or housing.','An eviction or debt lawsuit is generally a civil case.'],
['Clerk of court','Court procedure','Court staff who manage records and explain administrative procedures.','Clerks generally cannot advise which legal arguments you should make.'],
['Complaint','Documents','A document starting many civil cases that states allegations and requested relief.','It may accompany a summons.'],
['Contested','Family','A matter in which the parties disagree on an issue the court may need to resolve.','A divorce can be contested over property, support or parenting.'],
['Continuance','Court procedure','A postponement of a court proceeding.','Follow the court’s instructions until a new date is confirmed.'],
['Counterclaim','Documents','A claim the responding party makes against the party who brought the case.','Court rules determine when it may be raised.'],
['Creditor','Debt','A person or organization to whom money is claimed to be owed.','A creditor is not necessarily the collection agency contacting you.'],
['Custody','Family','A term often describing a child’s living arrangements and parental decision-making responsibilities.','New York uses custody; Florida commonly uses parental responsibility and time-sharing.'],
['Damages','Court procedure','Money claimed or awarded to compensate for a legally recognized loss.','Receipts or records may help document a claimed loss.'],
['Default','Court procedure','Failure to take a required step in a case, such as responding or appearing.','A default can have serious consequences; get help promptly.'],
['Default judgment','Court procedure','A judgment entered following a party’s failure to respond or participate as required.','Ask about options to challenge a judgment if you discover one.'],
['Defendant / respondent','Court procedure','The person or entity against whom a claim or petition is brought.','The title depends on the case and court.'],
['Defense','Court procedure','A legal or factual reason why a claim should not succeed, in whole or part.','Seek advice on whether and how to raise defenses.'],
['Discovery','Court procedure','Formal methods for parties to request relevant information and evidence before trial.','Procedural rules may limit what can be requested.'],
['Dismissal','Court procedure','The court ends a claim or case, sometimes with restrictions on bringing it again.','Read whether the dismissal is with or without prejudice.'],
['Dissolution of marriage','Family','The legal ending of a marriage; the term Florida commonly uses for divorce.','A final judgment documents the court’s decision.'],
['Docket','Documents','The official list or record of events and documents in a case.','Use the court’s approved methods to check case status.'],
['Eviction','Housing','A legal process to remove someone from possession of a home or other premises.','A landlord’s notice and an actual court order are different things.'],
['Evidence','Court procedure','Information presented to support or challenge facts in a proceeding.','Documents, testimony and photographs may be evidence if admissible.'],
['Exhibit','Documents','An item identified for use as evidence.','Label and organize exhibits using court instructions.'],
['Fee waiver / civil indigency','Court procedure','A process to request relief from certain court costs based on financial eligibility.','New York calls this a fee waiver; Florida uses civil indigent status. Other costs may still apply.'],
['Filing','Court procedure','Submitting a document to the court using an accepted method.','Filing does not necessarily complete service.'],
['Garnishment','Debt','A legal process that may allow collection from a person’s wages or other assets.','Some funds may be protected; seek advice before acting.'],
['Hearing','Court procedure','A scheduled court event where issues may be considered or decided.','A hearing is not always a full trial.'],
['Holdover','Housing','A New York eviction proceeding seeking possession for reasons other than simply unpaid rent.','Different grounds can require different notices.'],
['Judgment','Court procedure','A court’s formal decision resolving a claim or setting obligations.','Winning money does not necessarily mean it has been paid.'],
['Jurisdiction','Court procedure','A court’s legal authority to hear a particular matter or bind certain parties.','It is not the same as determining the proper geographical venue.'],
['Lease','Housing','An agreement about possession and use of rental property.','Keep the lease and any amendments.'],
['Legal aid','Court procedure','Free or low-cost legal assistance, often subject to eligibility and capacity.','Contact the provider directly to apply.'],
['Mediation','Court procedure','A neutral person helps parties explore a voluntary agreement.','A mediator generally does not decide the dispute for the parties.'],
['Motion','Documents','A request asking the court to make a particular ruling or order.','Ask the clerk about applicable filing and notice procedures.'],
['Nonpayment case','Housing','An eviction proceeding generally based on alleged unpaid rent.','Check the notice and petition for what is claimed.'],
['Order','Documents','A direction or decision issued by a court.','Read the entire order, including any conditions or dates.'],
['Parental responsibility','Family','In Florida, a term concerning authority and responsibility for decisions about a child.','It is distinct from the schedule for time with the child.'],
['Parenting plan / time-sharing','Family','A parenting plan describes arrangements for the child; time-sharing concerns the schedule of time with each parent.','Review the actual order when checking responsibilities.'],
['Petition','Documents','A document requesting specific action or relief from a court, often starting a proceeding.','The person filing may be called the petitioner.'],
['Plaintiff / petitioner','Court procedure','The person or organization bringing a lawsuit or petition.','The party name appears on the court papers.'],
['Pleading','Documents','A formal document stating claims or responses in a case.','A complaint and an answer are common pleadings.'],
['Pro se / self-represented','Court procedure','A person participating in a legal matter without an attorney.','A self-help center may explain procedures, but is not your lawyer.'],
['Relief','Court procedure','The outcome or remedy a party asks a court to grant.','Relief might be money or a specific court order.'],
['Security deposit','Housing','Money held under a rental arrangement to cover certain obligations or losses, subject to applicable law.','Keep your payment receipt and move-in and move-out records.'],
['Service of process','Court procedure','Delivery of legal papers in the manner required by law.','A court may require proof of service.'],
['Settlement / stipulation','Court procedure','An agreement resolving some or all issues in a dispute; a stipulation may be recorded in court.','Understand the consequences before signing.'],
['Small claims','Court procedure','A streamlined court procedure for eligible monetary disputes.','Limits and procedures differ by court and state.'],
['Statute of limitations','Debt','A legal time limit on bringing particular types of claims.','Calculating it can be complex; seek qualified advice.'],
['Subpoena','Documents','A legal command to provide testimony, documents or other evidence.','Do not ignore one; check how to respond.'],
['Summons','Documents','Official notice of a court action requiring a response or appearance as directed.','The response method and timing depend on the court and how papers were served.'],
['Uncontested divorce','Family','A divorce where the spouses agree on the necessary issues.','A court must still review the required papers.'],
['Vacate','Court procedure','To set aside or cancel an order or judgment; in housing, the word may also mean leave premises.','Read the context carefully.'],
['Validation notice','Debt','A notice from a covered debt collector containing required information about an alleged debt and dispute rights.','It does not replace responding to a court summons.'],
['Venue','Court procedure','The geographical location or court where a case should be heard under the applicable rules.','Confirm the proper location before filing.'],
['Warrant / writ of possession','Housing','A court-authorized document used in certain eviction enforcement procedures.','If you receive one, seek legal assistance promptly.']
].map(([term,category,definition,example])=>({term,category,definition,example}));
function searchTerms(query='',category='all'){
 const words=String(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
 return terms.filter(t=>(category==='all'||t.category===category)&&words.every(w=>[t.term,t.definition,t.example].join(' ').toLowerCase().includes(w))).sort((a,b)=>a.term.localeCompare(b.term)).map(t=>({...t}));
}
const links={
 nydiv:['New York Courts — uncontested divorce overview','https://www.nycourts.gov/help/family-issues-divorce/uncontested-divorce-overview'],
 nygrounds:['New York Courts — residency and grounds','https://www.nycourts.gov/help/family-issues-divorce/residency-and-grounds'],
 fldiv:['Florida Bar — divorce in Florida','https://www.floridabar.org/public/consumer/pamphlet010/'],
 flparent:['Florida Bar — parenting and divorce','https://www.floridabar.org/public/consumer/pamphlet025/'],
 nyhousing:['New York Courts — landlord-tenant basics outside NYC','https://www.nycourts.gov/help/homes-evictions/landlord-tenant-basics-outside-nyc'],
 nyhousingcity:['NYC Housing Court — answering a case','https://www.nycourts.gov/new-york-city-housing-court/answering-case-nyc-housing-court'],
 nyanswer:['New York Courts — answering outside NYC','https://www.nycourts.gov/help/homes-evictions/answering-case-outside-nyc'],
 nyevict:['New York Courts — being evicted','https://www.nycourts.gov/help/homes-evictions/being-evicted'],
 flhousing:['Florida Bar — tenants and landlords','https://www.floridabar.org/public/consumer/tip014/'],
 flsmall:['Florida Courts — small claims','https://www.flcourts.gov/Courts-System/florida-courts-help/other-resources/Small-Claims?r=seo%3Fr%3Dseo'],
 nysmall:['New York Courts — small claims','https://www.nycourts.gov/help/small-claims'],
 nysmallcity:['NYC Small Claims Court — starting a case','https://www.nycourts.gov/new-york-city-small-claims-court/starting-case-nyc-small-claims-court'],
 nydebt:['New York Courts — receiving a consumer debt summons','https://www.nycourts.gov/help/problems-money/you-got-summons-consumer-debt-case'],
 nydebtanswer:['New York Courts — answering a consumer debt case','https://www.nycourts.gov/help/problems-money/answering-consumer-debt-case'],
 nydebtcity:['NYC Civil Court — answering a debt case','https://www.nycourts.gov/new-york-city-civil-court/answering-debt-collection-case-nyc-civil-court'],
 cfpb:['CFPB — what to do if sued by a collector','https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-im-sued-by-a-debt-collector-or-creditor-en-334/'],
 flhelp:['Florida Law Help — search for legal help','https://www.floridalawhelp.org/'],
 nyhelp:['LawHelpNY — statewide legal aid','https://www.lawhelpny.org/'],
 flclerk:['Florida court clerks — directory','https://www.flclerks.com/search/'],
};
const step=(title,detail,ask,...sourceKeys)=>({title,detail,ask,sources:sourceKeys.map(k=>links[k])});
const maps=[
{state:'ny',topic:'family',id:'ny-divorce',title:'Divorce in New York',intro:'A typical Supreme Court divorce pathway. This outline focuses on an uncontested case; contested cases can take different routes.',steps:[
step('Check where to start','Review residency and grounds; identify whether all issues are agreed. Family Court cannot grant a divorce.','Which Supreme Court and filing requirements apply?','nygrounds','nydiv'),
step('Start the case','A summons with notice or summons and complaint begins the process when filed with the proper clerk.','What forms, fees and filing methods are available?','nydiv'),
step('Arrange service','The other spouse generally must receive papers in the required way, and proof of service is needed.','Who can serve the documents and what proof is required?','nydiv'),
step('Response and possible branches','Agreement may lead toward uncontested review; disagreement may require contested proceedings. A missing response is a separate default route, not an automatic divorce.','Which path applies and what extra paperwork is required?','nydiv'),
step('Court review and judgment','Submit required final documents as instructed. The court reviews the case and may issue a judgment; confirm entry and any remaining steps.','How will I obtain the entered judgment and confirm any further requirements?','nydiv')]},
{state:'fl',topic:'family',id:'fl-divorce',title:'Dissolution of marriage in Florida',intro:'A typical regular divorce in circuit court. Simplified dissolution has separate requirements and is not available for everyone.',steps:[
step('Identify the correct process','Review eligibility and the correct circuit court; identify property, debt, support and parenting issues.','Does regular or simplified dissolution apply?','fldiv'),
step('File the petition','A regular dissolution generally starts with a petition and applicable family forms.','Which local filing instructions and forms apply?','fldiv','flclerk'),
step('Service and response','The other spouse is served as required and may answer or counter-petition; confirm response and disclosure obligations.','What service, response and financial disclosure steps apply?','fldiv'),
step('Resolve disputed issues','The court may require mediation or other case-management steps. If children are involved, parenting plans and other child-related requirements may apply.','What parenting, mediation or financial requirements apply to my case?','flparent','fldiv'),
step('Final hearing or review','The court considers the required papers and issues, and may enter a final judgment.','How do I get the final judgment and understand its obligations?','fldiv')]},
{state:'ny',topic:'housing',id:'ny-eviction',title:'Eviction and landlord-tenant proceedings in New York',intro:'NYC and courts outside NYC have different practices. A notice is not necessarily a court case. Seek legal help immediately if your home is at risk.',steps:[
step('Notice or demand','Keep any written notice, identify its type and dates, and seek legal help.','Is this a nonpayment or holdover matter, and what rules apply?','nyhousing','nyhelp'),
step('Petition and court papers','A landlord may begin a case through court papers; confirm the court, service and appearance instructions.','Is this NYC Housing Court or another local court?','nyhousing','nyhousingcity'),
step('Answer and appearance','Respond in the manner required by that court; learn about possible defenses and counterclaims with legal help.','When and how must I answer and appear?','nyhousingcity','nyanswer'),
step('Agreement, hearing or trial','A case may settle, be dismissed, or go to a hearing or trial. Understand any agreement before signing.','What happens at this court date and what evidence should I bring?','nyhousing','nyhelp'),
step('Decision and possible enforcement','If judgment or an eviction warrant is issued, deadlines may be urgent. Ask promptly about the order and any available relief.','What does the order mean and who can help me now?','nyevict','nyhelp')]},
{state:'fl',topic:'housing',id:'fl-eviction',title:'Residential eviction proceedings in Florida',intro:'Court response and rent-registry requirements may be urgent. This is general educational information, not a deadline calculator.',steps:[
step('Landlord notice','Identify the type of notice and retain the lease, notices and payment evidence.','Is this only a landlord notice or a filed court action?','flhousing','flhelp'),
step('Court complaint and summons','If a case is filed and served, locate the county court and read every instruction.','What case number, response deadline and service details apply?','flhousing','flclerk'),
step('Response and registry questions','Seek help promptly about answering and whether payment into the court registry or a motion concerning rent is required.','What must be submitted or paid, and when?','flhousing','flhelp'),
step('Court determination','A court may consider motions or hold a hearing; a default, agreement or trial is possible.','What is scheduled, and which records should I bring?','flhousing','flclerk'),
step('Judgment and possible writ','A court order or writ of possession can lead to enforcement. Get advice urgently if one is issued.','What does this document require and what help is available?','flhousing','flhelp')]},
{state:'ny',topic:'debt',id:'ny-debt',title:'Consumer debt lawsuit in New York',intro:'A collector’s letter is different from a summons. Answer procedures vary by court and how service occurred.',steps:[
step('Identify the papers','Check whether there is a summons and complaint, named plaintiff, court and claimed debt.','Is a court action already filed?','nydebt'),
step('Find the response rules','Review the statewide court guide and, for NYC Civil Court, its local answering instructions.','How and when must I answer in this court?','nydebtanswer','nydebtcity'),
step('Prepare and submit a response','Organize account records and seek help identifying any defenses or counterclaims; follow the court’s filing and service rules.','Which answer form or procedure is appropriate?','nydebtanswer','nyhelp'),
step('Conference, settlement or trial','Keep court dates and read any settlement carefully; a dispute may proceed to a hearing.','What evidence is needed and what are the consequences of an agreement?','nydebt','cfpb'),
step('Judgment or default','If a judgment has been entered, collection may follow. Seek help promptly about the judgment and possible protections.','Can a judgment be challenged or funds protected in my situation?','nydebt','nyhelp')]},
{state:'fl',topic:'debt',id:'fl-debt',title:'Debt collection lawsuit in Florida',intro:'A general civil collection pathway. Some cases follow small claims procedure; others do not.',steps:[
step('Identify the claim','Read the summons and complaint or statement of claim; retain account and collector records.','Which court and type of case is named?','cfpb','flclerk'),
step('Verify the response procedure','Confirm whether you have a written response requirement, a scheduled appearance, or both; do not rely on a generic deadline.','What instructions apply in this county and case type?','flsmall','flclerk'),
step('Prepare your response','Seek advice about the debt and possible defenses; submit or appear as required. A letter to a collector does not replace a court response.','What evidence and court paperwork should I prepare?','cfpb','flhelp'),
step('Resolution or hearing','The case may involve mediation, settlement, contested proceedings or default.','What does the court expect at this event?','flsmall','cfpb'),
step('Judgment and collection','If a judgment exists, collection may involve further legal proceedings. Get advice on your rights and any protections.','How can I review the judgment or get help with enforcement?','cfpb','flhelp')]},
{state:'ny',topic:'general',id:'ny-small',title:'Small claims in New York',intro:'A route for eligible monetary claims. Claim limits and filing procedures vary by location, including NYC, Nassau and Suffolk.',steps:[
step('Check eligibility and venue','Use the statewide guide to choose your court and learn its current claim limit.','Which court handles the dispute and what limit applies?','nysmall'),
step('File a claim','Confirm the form, fee, proper defendant name and address.','How do I start a claim and request a fee waiver if available?','nysmall','nysmallcity'),
step('Notice and hearing date','Confirm how the defendant is notified and keep the date supplied by the court.','How is notice handled in this court?','nysmall','nysmallcity'),
step('Prepare for resolution','Gather receipts, agreements, witnesses and other relevant evidence; settlement or hearing may follow.','What evidence and accommodations are permitted?','nysmall'),
step('Decision and collection','A judgment is not the same as payment. Review the court guidance on collection or other next steps.','How do I obtain the judgment and learn about enforcement?','nysmall')]},
{state:'fl',topic:'general',id:'fl-small',title:'Small claims in Florida',intro:'A county court procedure for eligible lower-value money disputes. Confirm current limits and local rules with the clerk.',steps:[
step('Check the court and claim','Check the statewide guide and determine which county is appropriate.','Is this an eligible small claims matter?','flsmall','flclerk'),
step('File the statement of claim','Ask the county clerk about forms, fees and local filing requirements.','What forms and filing method are needed?','flsmall'),
step('Arrange required service','The defendant must receive the required papers; retain service records and confirm the scheduled event.','Who handles service and how do I verify it?','flsmall'),
step('Pretrial, mediation or trial','A pretrial conference or mediation may be scheduled. Gather evidence and attend as instructed.','What happens at pretrial and what should I bring?','flsmall'),
step('Judgment and collection','The court may issue a judgment; it does not collect money for you.','What options or obligations follow the decision?','flsmall','flhelp')]}
];
function getMaps(state,topic){return JSON.parse(JSON.stringify(maps.filter(m=>m.state===state&&(!topic||m.topic===topic))))}
const resourceRecords=[
 ['ny','All topics','Legal aid','Statewide legal aid and legal information','https://www.lawhelpny.org/','Browse issues and search for free or low-cost help.'],
 ['ny','All topics','Legal aid','LawHelpNY LiveHelp','https://www.lawhelpny.org/what-is-livehelp','Chat-based guidance for locating resources, not legal advice.'],
 ['ny','All topics','Legal aid','Legal Services NYC','https://www.legalservicesnyc.org/get-help-with-a-legal-issue/','NYC civil legal aid; eligibility and capacity apply.'],
 ['ny','Housing','Legal aid','EvictionDefenderNY','https://www.lawhelpny.org/resource/evictiondefenderny-help-your-eviction-case','Eviction help for upstate New York and Long Island, outside NYC.'],
 ['ny','Housing','Court guidance',...links.nyhousingcity,'For cases in NYC Housing Court.'],
 ['ny','Housing','Court guidance',...links.nyanswer,'For landlord-tenant cases outside NYC.'],
 ['ny','Family','Court guidance',...links.nydiv,'Overview and branches in uncontested divorce.'],
 ['ny','Family','Court guidance',...links.nygrounds,'Review residency and legal grounds.'],
 ['ny','Debt','Court guidance',...links.nydebtanswer,'Responding to a debt summons; court-specific timing.'],
 ['ny','Debt','Court forms','NYC consumer credit written answer','https://www.nycourts.gov/forms/written-answer-consumer-credit','NYC Civil Court form; check whether applicable.'],
 ['ny','Small claims','Court guidance',...links.nysmall,'Different guidance by court location.'],
 ['ny','All topics','Accessibility','Court interpreter assistance','https://www.nycourts.gov/help/representing-yourself-court/language-help-interpreters','Ask the court about interpretation arrangements.'],
 ['ny','All topics','Accessibility','Requesting court accommodations','https://www.nycourts.gov/node/336','How to contact court staff about disability accommodations.'],
 ['fl','All topics','Legal aid',...links.flhelp,'Search by location and issue. Includes self-help tools.'],
 ['fl','All topics','Legal aid','Florida Law Help — apply for assistance','https://www.floridalawhelp.org/apply-help','Online intake for participating providers.'],
 ['fl','All topics','Legal aid','Florida Courts — legal aid and local providers','https://www.flcourts.gov/Services/family-courts/self-help-information/legal-aid','Statewide and local provider list, including Lee County.'],
 ['fl','All topics','Legal aid','Florida Legal Services contact','https://www.floridalegal.org/contact-us','Contact information and eviction and domestic violence legal helplines.'],
 ['fl','All topics','Court guidance',...links.flclerk,'Find your local clerk of court.'],
 ['fl','Family','Court guidance',...links.fldiv,'Regular and simplified dissolution, including forms and support issues.'],
 ['fl','Family','Court guidance',...links.flparent,'Parenting plans, mediation and resources.'],
 ['fl','Housing','Court guidance',...links.flhousing,'Florida residential rental information from the state bar.'],
 ['fl','Small claims','Court guidance',...links.flsmall,'Forms, service and procedure; consult local instructions.'],
 ['fl','All topics','Legal aid','Florida Courts — free and low-cost legal help','https://www.flcourts.gov/Courts-System/florida-courts-help/legal-services-resources','Directory of legal aid and online assistance.'],
 ['both','Debt','Consumer protection',...links.cfpb,'Steps after being sued; read local court instructions as well.']
].map(([state,topic,kind,title,url,description])=>({state,topic,kind,title,url,description}));
function getLearnResources(state,topic='all',kind='all'){
 return resourceRecords.filter(r=>(state==='all'||r.state===state||r.state==='both')&&(topic==='all'||r.topic===topic||r.topic==='All topics')&&(kind==='all'||r.kind===kind)).map(r=>({...r}));
}
if(typeof module!=='undefined')module.exports={searchTerms,getMaps,getLearnResources,terms,glossarySource,federalGlossary};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
function anchor([title,url]){const a=el('a',title);a.href=url;configureExternalLink(a);return a}
function sourceList(parent,sources){const ul=el('ul',null,'learn-links');for(const source of sources){const li=el('li');li.append(anchor(source));ul.append(li)}parent.append(ul)}
let termLimit=12;
function renderDictionary(){
 const results=searchTerms($('term-search').value,$('term-category').value);
 $('term-count').textContent='Showing '+Math.min(termLimit,results.length)+' of '+results.length+' terms';
 const list=$('term-results');list.replaceChildren();$('term-more').hidden=results.length<=termLimit;
 if(!results.length){list.append(el('p','No matching terms. Try a shorter word or choose all categories.'));return}
 for(const t of results.slice(0,termLimit)){const article=el('article',null,'term-card');article.append(el('p',t.category,'term-category'),el('h3',t.term),el('p',t.definition),el('p',t.example,'example'));list.append(article)}
}
$('term-more').addEventListener('click',()=>{termLimit+=12;renderDictionary()});$('term-search').addEventListener('input',()=>{termLimit=12;renderDictionary()});$('term-category').addEventListener('change',()=>{termLimit=12;renderDictionary()});$('term-clear').addEventListener('click',()=>{$('term-search').value='';$('term-category').value='all';termLimit=12;renderDictionary();$('term-search').focus()});renderDictionary();
let currentStep=0;
function renderMap(reset=false){
 const available=getMaps($('map-state').value);
 if(reset){$('map-case').replaceChildren();for(const m of available){const opt=el('option',m.title);opt.value=m.id;$('map-case').append(opt)}currentStep=0}
 const m=available.find(x=>x.id===$('map-case').value)||available[0];
 if(!m)return;
 $('map-summary').textContent=m.intro;
 const path=$('map-path');path.replaceChildren();
 m.steps.forEach((s,i)=>{const li=el('li');const b=el('button',null,'step-button');b.type='button';b.append(el('span',String(i+1),'step-number'),el('span',s.title));if(i===currentStep)b.setAttribute('aria-current','step');b.addEventListener('click',()=>{currentStep=i;renderMap();$('map-path').children[i].querySelector('button').focus()});li.append(b);path.append(li)});
 const s=m.steps[currentStep], detail=$('map-detail');detail.replaceChildren(el('p','Stage '+(currentStep+1)+' of '+m.steps.length,'term-category'),el('h3',s.title),el('p',s.detail),el('h4','Question to ask'),el('p',s.ask),el('h4','Read official or trusted guidance'));sourceList(detail,s.sources);
 $('map-prev').disabled=currentStep===0;$('map-next').disabled=currentStep===m.steps.length-1;
}
$('map-state').addEventListener('change',()=>renderMap(true));$('map-case').addEventListener('change',()=>{currentStep=0;renderMap()});$('map-prev').addEventListener('click',()=>{currentStep--;renderMap();if($('map-prev').disabled)$('map-next').focus()});$('map-next').addEventListener('click',()=>{currentStep++;renderMap();if($('map-next').disabled)$('map-prev').focus()});renderMap(true);
function renderLibrary(){const records=getLearnResources($('resource-state').value,$('resource-topic').value,$('resource-kind').value);const list=$('learn-resources');list.replaceChildren();$('resource-count').textContent=records.length+' resources';if(!records.length)list.append(el('p','No resources for these filters. Try all provider types or topics.'));for(const r of records){const div=el('article',null,'learn-resource');div.append(el('p',(r.state==='both'?'Nationwide':r.state==='ny'?'New York':'Florida')+' · '+r.kind+' · '+r.topic,'term-category'),anchor([r.title,r.url]),el('p',r.description));list.append(div)}}
for(const id of ['resource-state','resource-topic','resource-kind'])$(id).addEventListener('change',renderLibrary);renderLibrary();
function syncState(){const state=$('state').value;if(state==='other'){$('resource-state').value='all';$('resource-topic').value='all';renderLibrary();return;}$('map-state').value=state;renderMap(true);const matching=getMaps(state,$('topic').value)[0];if(matching){$('map-case').value=matching.id;renderMap()}$('resource-state').value=state;$('resource-topic').value=({housing:'Housing',family:'Family',debt:'Debt',general:'all'})[$('topic').value]||'all';renderLibrary()}
$('state').addEventListener('change',syncState);$('topic').addEventListener('change',syncState);syncState();
})();
