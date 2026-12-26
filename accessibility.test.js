const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=fs.existsSync(path.join(__dirname,'dist/index.html'))?'dist':'';
const read=file=>fs.readFileSync(path.join(__dirname,base,file),'utf8');
const html=read('index.html'),page=read('page.js'),pro=read('professional.js'),guides=require(path.join(__dirname,base,'guides.js'));
test('new navigation and real in-page targets exist without duplicate ids',()=>{
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),id);
 for(const id of ['first-court','professionals','review-register','primary-sources','accessibility-help','official-forms','text-size'])assert.ok(ids.includes(id));
});
test('guide register covers published state/topic pairs with unique IDs and sources',()=>{
 const items=['ny','fl'].flatMap(state=>['general','family','housing','debt'].flatMap(topic=>guides.getGuides(state,topic)));
 assert.equal(items.length,20);assert.equal(new Set(items.map(g=>g.id)).size,20);
 for(const g of items){assert.ok(g.links.length);assert.ok(g.links.every(l=>l.url.startsWith('https://')))}
 assert.match(pro,/Independent review pending/);assert.match(pro,/justicewithoutbarriers\.com\//);
});
test('guide sharing and text-size control are present and keep the review caveat',()=>{
 assert.match(page,/params\.get\('state'\)/);assert.match(page,/guide\.open=true/);assert.match(page,/classList\.toggle\('large-text'\)/);
 assert.match(html,/independent legal review is invited and has not been completed/i);
});
test('consumer-first navigation and help pathways have valid destinations',()=>{
 const mainNav=html.match(/<nav class="section-nav"[^>]*>(.*?)<\/nav>/s)[1];
 assert.equal([...mainNav.matchAll(/<a /g)].length,5);
 for(const id of ['free-legal-help','urgent-help','court-costs','papers','pro-bono-volunteer','library'])assert.ok(html.includes('id="'+id+'"'),id);
 assert.match(html,/LawHelpNY/i);assert.match(html,/Florida Law Help/i);assert.match(html,/freelegalanswers\.org/i);
 assert.match(html,/independent legal review is invited and has not been completed/i);
 const resources=require(path.join(__dirname,base,'learn.js')).getLearnResources('all');
 assert.ok(resources.some(r=>r.state==='ny'));assert.ok(resources.some(r=>r.state==='fl'));
});
