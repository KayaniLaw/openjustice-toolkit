'use strict';
const {getTasks,getResources,makeChecklist}=require('./toolkit.js');
const jurisdictions=Object.freeze({ny:'New York',fl:'Florida',other:'Other U.S. state / not sure'});
const topics=Object.freeze({general:'General / not sure',family:'Family law',housing:'Housing',debt:'Consumer debt'});
function validateChoice(value,options,label){
  if(typeof value!=='string'||!Object.hasOwn(options,value))throw new RangeError('Unsupported '+label+': '+String(value)+'. Choose '+Object.keys(options).join(', ')+'.');
}
function createPreparationPlan({jurisdiction='other',topic='general'}={}){
  validateChoice(jurisdiction,jurisdictions,'jurisdiction');
  validateChoice(topic,topics,'topic');
  return {
    schemaVersion:1,
    jurisdiction:{id:jurisdiction,label:jurisdictions[jurisdiction]},
    topic:{id:topic,label:topics[topic]},
    disclaimer:'Organizational support only. Not legal advice. Verify all deadlines and requirements independently.',
    tasks:getTasks(topic).map((text,i)=>({id:'task-'+(i+1),text})),
    resources:getResources(jurisdiction,topic).map(({title,url,description,scope})=>({title,url,description,scope,sourceCheckedOn:'2026-12-26'}))
  };
}
function listSupportedOptions(){return {jurisdictions:Object.entries(jurisdictions).map(([id,label])=>({id,label})),topics:Object.entries(topics).map(([id,label])=>({id,label}))}}
function formatPreparationPlan(options={}){const plan=createPreparationPlan(options);return makeChecklist(plan.jurisdiction.id,plan.topic.id,new Set())}
module.exports={createPreparationPlan,listSupportedOptions,formatPreparationPlan};
