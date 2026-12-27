'use strict';
(() => {
const names={
 ny:'Albany|Allegany|Bronx|Broome|Cattaraugus|Cayuga|Chautauqua|Chemung|Chenango|Clinton|Columbia|Cortland|Delaware|Dutchess|Erie|Essex|Franklin|Fulton|Genesee|Greene|Hamilton|Herkimer|Jefferson|Kings|Lewis|Livingston|Madison|Monroe|Montgomery|Nassau|New York|Niagara|Oneida|Onondaga|Ontario|Orange|Orleans|Oswego|Otsego|Putnam|Queens|Rensselaer|Richmond|Rockland|Saratoga|Schenectady|Schoharie|Schuyler|Seneca|St. Lawrence|Steuben|Suffolk|Sullivan|Tioga|Tompkins|Ulster|Warren|Washington|Wayne|Westchester|Wyoming|Yates'.split('|'),
 fl:'Alachua|Baker|Bay|Bradford|Brevard|Broward|Calhoun|Charlotte|Citrus|Clay|Collier|Columbia|DeSoto|Dixie|Duval|Escambia|Flagler|Franklin|Gadsden|Gilchrist|Glades|Gulf|Hamilton|Hardee|Hendry|Hernando|Highlands|Hillsborough|Holmes|Indian River|Jackson|Jefferson|Lafayette|Lake|Lee|Leon|Levy|Liberty|Madison|Manatee|Marion|Martin|Miami-Dade|Monroe|Nassau|Okaloosa|Okeechobee|Orange|Osceola|Palm Beach|Pasco|Pinellas|Polk|Putnam|Santa Rosa|Sarasota|Seminole|St. Johns|St. Lucie|Sumter|Suwannee|Taylor|Union|Volusia|Wakulla|Walton|Washington'.split('|')
};
const aliases={'Kings':'Brooklyn','New York':'Manhattan','Richmond':'Staten Island'};
const records=[
 ['ny','Erie|Niagara|Genesee|Wyoming|Orleans','Neighborhood Legal Services','https://www.lawhelpny.org/organization/neighborhood-legal-services-inc','','Provider directory listing, contact details and civil legal assistance.','https://www.lawhelpny.org/organization/neighborhood-legal-services-inc'],
 ['ny','Nassau','Legal Services of Long Island','https://www.lawhelpny.org/organization/legal-services-long-island-formerly-nassau-suffolk-legal-services','516-292-8100','Call the Nassau office for civil legal aid intake.','https://www.lawhelpny.org/organization/legal-services-long-island-formerly-nassau-suffolk-legal-services'],
 ['ny','Suffolk','Legal Services of Long Island','https://www.lawhelpny.org/organization/legal-services-long-island-formerly-nassau-suffolk-legal-services','631-232-2400','Call the Suffolk office for civil legal aid intake.','https://www.lawhelpny.org/organization/legal-services-long-island-formerly-nassau-suffolk-legal-services'],
 ['fl','Brevard|Citrus|Flagler|Hernando|Lake|Marion|Orange|Osceola|Putnam|Seminole|Sumter|Volusia','Community Legal Services','https://www.legalaccessforall.org/contact-us/','','Civil legal aid for eligible people; check residency and case-type requirements.','https://www.legalaccessforall.org/eligibility-for-assistance/'],
 ['fl','Bay|Calhoun|Escambia|Franklin|Gadsden|Gulf|Holmes|Jackson|Jefferson|Leon|Liberty|Okaloosa|Santa Rosa|Wakulla|Walton|Washington','Legal Services of North Florida','https://www.floridalawhelp.org/legal-services-north-florida','','Provider listing with online intake for eligible civil matters.','https://www.floridalawhelp.org/legal-services-north-florida'],
 ['fl','Charlotte|DeSoto|Glades|Hardee|Hendry|Highlands|Indian River|Lee|Martin|Okeechobee|Palm Beach|Polk|St. Lucie','Florida Rural Legal Services','https://www.frls.org/intake','888-582-3410','Civil legal aid for eligible applicants; phone and online intake.','https://www.floridalawhelp.org/florida-rural-legal-services'],
 ['fl','Alachua|Baker|Bradford|Gilchrist|Levy|Union|Columbia|Dixie|Hamilton|Lafayette|Madison|Suwannee|Taylor|Clay|Duval|Nassau|St. Johns','Three Rivers Legal Services','https://www.trls.org/apply-online/','866-256-8091','Apply by phone or online for qualifying civil legal help.','https://www.trls.org/locations/'],

 ['ny','Bronx|Kings|New York|Queens|Richmond','Legal Services NYC','https://www.legalservicesnyc.org/get-help-with-a-legal-issue/','917-661-4500','Civil legal aid intake for eligible NYC residents.','https://www.lawhelpny.org/organization/legal-services-nyc-manhattan-legal-services'],
 ['ny','Albany|Clinton|Columbia|Essex|Franklin|Fulton|Greene|Hamilton|Montgomery|Rensselaer|Saratoga|Schenectady|Schoharie|St. Lawrence|Warren|Washington','Legal Aid Society of Northeastern New York','https://www.lasnny.org/get-help/contact-us/','833-628-0087','Civil legal aid intake across the northeastern region.','https://www.lasnny.org/get-help/contact-us/'],
 ['ny','Allegany|Steuben|Chemung|Schuyler|Livingston|Ontario|Seneca|Wayne|Yates|Tioga|Tompkins|Chautauqua|Cattaraugus|Monroe','Legal Assistance of Western New York (LawNY)','https://www.lawny.org/FindaLawyer','','Select your county for the correct local office and intake route.','https://www.lawny.org/FindaLawyer'],
 ['ny','Broome|Cayuga|Chenango|Cortland|Delaware|Herkimer|Jefferson|Lewis|Madison|Oneida|Onondaga|Oswego|Otsego','Legal Aid Society of Mid-New York','https://www.lasmny.org/apply/','877-777-6152','Civil legal aid for eligible residents of central and northern New York.','https://www.lasmny.org/apply/'],
 ['ny','Westchester|Orange|Rockland|Ulster|Sullivan|Putnam|Dutchess','Legal Services of the Hudson Valley','https://lshv.org/contact/','877-574-8529','Apply for civil legal assistance; confirm the service area and issue.','https://lshv.org/how-we-can-help/'],
 ['fl','Lee','Lee County Legal Aid Society','https://www.leecountylegalaid.org/get-assistance/','239-334-6118','Apply for assistance; ask about its free, registration-required legal clinic.','https://www.leecountylegalaid.org/get-assistance/'],
 ['fl','Lee','Lee County Legal Aid Society — Self-Help Center','https://www.leecountylegalaid.org/self-help-center/','','Register for a free 20-minute legal clinic; restrictions apply. This is not representation.','https://www.leecountylegalaid.org/self-help-center/'],
 ['fl','Broward','Legal Aid Service of Broward County','https://www.browardlegalaid.org/get-help/','','Civil legal aid and advice for eligible residents.','https://www.browardlegalaid.org/get-help/'],
 ['fl','Broward|Collier','Coast to Coast Legal Aid of South Florida','https://www.coasttocoastlegalaid.org/get-help/','','Civil legal services for eligible residents; check case types.','https://www.coasttocoastlegalaid.org/get-help/'],
 ['fl','Miami-Dade|Monroe','Legal Services of Greater Miami','https://www.legalservicesmiami.org/contact-us','','Contact the provider for civil legal aid intake.','https://www.legalservicesmiami.org/'],
 ['fl','Palm Beach','Legal Aid Society of Palm Beach County','https://legalaidpbc.org/how-do-i-get-help/','561-655-8944','Phone or online intake; eligibility and program availability vary.','https://legalaidpbc.org/how-do-i-get-help/'],
 ['fl','Orange','Legal Aid Society of the Orange County Bar Association','https://www.legalaidocba.org/apply-for-legal-assistance/','','Apply for civil legal assistance; see excluded case types on its website.','https://www.legalaidocba.org/apply-for-legal-assistance/'],
 ['fl','Hillsborough|Pasco|Pinellas|Manatee|Sarasota','Bay Area Legal Services','https://bals.org/apply-eligible','800-625-2257','Apply by phone or online for non-emergency civil cases.','https://bals.org/apply-eligible'],
 ['fl','Alachua|Baker|Bradford|Clay|Columbia|Dixie|Duval|Gilchrist|Hamilton|Lafayette|Levy|Madison|Nassau|St. Johns|Suwannee|Taylor|Union','Jacksonville Area Legal Aid','https://www.jaxlegalaid.org/apply/','','Apply online or choose your local office to call.','https://www.jaxlegalaid.org/get-help/']
].map(([state,area,name,url,phone,note,source])=>({state,counties:area.split('|'),name,url,phone,note,source}));
const statewide={
 ny:{name:'LawHelpNY',url:'https://www.lawhelpny.org/find-legal-help',instruction:'Enter your county or ZIP code and choose your legal issue.',court:'https://www.nycourts.gov/help/representing-yourself-court/court-help-centers-community-organizations',clinic:'https://ny.freelegalanswers.org/',source:'https://www.ny.gov/counties'},
 fl:{name:'Florida Law Help',url:'https://www.floridalawhelp.org/find-provider',instruction:'Review providers and their listed service areas; check your county and legal issue.',court:'https://help.flcourts.gov/Self-Help-Centers-Near-You',clinic:'https://florida.freelegalanswers.org/',source:'https://dos.fl.gov/library-archives/research/florida-information/government/local-resources/citycounty-list/counties/'}
};
function getCounties(state){return (names[state]||[]).slice()}
function getProviders(state,county){return records.filter(p=>p.state===state&&p.counties.includes(county)).sort((a,b)=>a.counties.length-b.counties.length).map(p=>({...p,counties:p.counties.slice()}))}
if(typeof module!=='undefined')module.exports={getCounties,getProviders,statewide,records};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),state=$('aid-location-state'),county=$('aid-location-county'),out=$('county-results');
const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value)n.textContent=value;if(cls)n.className=cls;return n};
const link=(name,url,cls)=>{const a=el('a',name,cls);a.href=url;configureExternalLink(a);return a};
function populate(){county.replaceChildren(new Option('Choose your county',''));for(const c of getCounties(state.value))county.add(new Option(state.value==='ny'&&aliases[c]?c+' ('+aliases[c]+')':c,c));county.disabled=!statewide[state.value];render()}
function render(){
 out.replaceChildren();const s=statewide[state.value];if(!s){out.append(el('p','Choose New York or Florida. If you are elsewhere, use the nationwide legal aid directory.','muted'));return}
 const c=county.value;if(!c){out.append(el('p','Choose a county to see local referrals, or use the state directory if you are unsure.','muted'));out.append(link('Open '+s.name,s.url,'primary-link'));return}
 const providers=getProviders(state.value,c);out.append(el('h3','Help in '+c+' County'+(state.value==='ny'&&aliases[c]?' ('+aliases[c]+')':'')));
 if(!providers.length)out.append(el('p','Direct local listings are not yet verified for this county. Use the state directory below to locate programs that serve you.'));
 else {for(const p of providers){const card=el('article',null,'county-provider');card.append(el('h4',p.name),el('p',p.note));const actions=el('div',null,'county-actions');actions.append(link('Visit provider / apply',p.url,'primary-link'));if(p.phone)actions.append(link('Call '+p.phone,'tel:+1'+p.phone.replace(/\D/g,'')));card.append(actions,link('Provider service area / source',p.source,'source-note'));out.append(card)}}
 const more=el('article',null,'county-provider');more.append(el('h4','Find more providers: '+s.name),el('p',s.instruction),link('Search the statewide referral directory',s.url,'primary-link'));
 if(state.value==='fl')more.append(el('p','You can also check online intake for participating organizations.'),link('Florida online legal aid intake','https://www.floridalawhelp.org/apply-help'));
 const extras=el('div',null,'county-actions');extras.append(link('Find court self-help',s.court),link('Ask a volunteer lawyer online',s.clinic));more.append(extras);out.append(more);
 out.append(el('p','Not an appointment or guarantee of eligibility. Contact the provider directly to confirm coverage, costs (if any), availability and deadlines.','small'));
}
state.addEventListener('change',populate);county.addEventListener('change',render);
$('state').addEventListener('change',()=>{const v=$('state').value;if(statewide[v]&&state.value!==v){state.value=v;populate()}});
if(statewide[$("state").value])state.value=$("state").value;populate();
})();
