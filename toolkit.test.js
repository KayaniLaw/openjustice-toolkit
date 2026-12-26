'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const {getTasks,getResources,makeChecklist}=require('./toolkit.js');
test('general and unknown topics use the general checklist',()=>{assert.equal(getTasks('general').length,5);assert.deepEqual(getTasks('__proto__'),getTasks('general'))});
test('each supported specialist topic adds two distinct items',()=>{for(const topic of ['family','housing','debt']){const tasks=getTasks(topic);assert.equal(tasks.length,7);assert.equal(new Set(tasks).size,7)}});
test('resources keep jurisdiction boundaries',()=>{assert.ok(getResources('ny').every(r=>r.url.includes('nycourts.gov')));assert.ok(getResources('fl').every(r=>r.url.includes('flcourts.gov')));assert.deepEqual(getResources('other'),[]);assert.deepEqual(getResources('__proto__'),[])});
test('export includes selected options and correct checkmarks',()=>{const text=makeChecklist('fl','family',new Set([0,2]));assert.match(text,/Jurisdiction: Florida/);assert.match(text,/Issue: Family law/);assert.equal((text.match(/\[x\]/g)||[]).length,2);assert.equal((text.match(/\[ \]/g)||[]).length,5);assert.match(text,/Not legal advice/);assert.doesNotMatch(text,/nycourts\.gov/)});
test('unknown jurisdiction and topic export safely',()=>{const text=makeChecklist('__proto__','__proto__',new Set());assert.match(text,/Other \/ not sure/);assert.match(text,/official court website/);assert.equal((text.match(/\[ \]/g)||[]).length,5)});

