#!/usr/bin/env node
'use strict';
const {createPreparationPlan,listSupportedOptions,formatPreparationPlan}=require('./lib.js');
const HELP='Justice Without Barriers — local command-line tool\n\nUsage:\n  node cli.js --jurisdiction ny --topic housing [--format json|text]\n  node cli.js --list\n  node cli.js --help\n\nJurisdictions: ny, fl, other (other U.S. state)\nTopics: general, family, housing, debt\nDefault: other / general / json. No personal details or network required.\n';
function run(args){
 if(args.includes('--help')||args.includes('-h'))return HELP;
 if(args.length===1&&args[0]==='--list')return JSON.stringify(listSupportedOptions(),null,2)+'\n';
 const opts={};const seen=new Set();
 for(let i=0;i<args.length;i+=2){const key=args[i];const value=args[i+1];if(!['--jurisdiction','--topic','--format'].includes(key)||!value||value.startsWith('--')||seen.has(key))throw new Error('Invalid argument: '+key);seen.add(key);opts[key.slice(2)]=value}
 const {format='json',...options}=opts;
 if(format==='text')return formatPreparationPlan(options)+'\n';
 if(format==='json')return JSON.stringify(createPreparationPlan(options),null,2)+'\n';
 throw new Error('Unsupported format: '+format+'. Choose json or text.');
}
if(require.main===module){try{process.stdout.write(run(process.argv.slice(2)))}catch(error){process.stderr.write(error.message+'\nUse --help for usage.\n');process.exitCode=2}}
module.exports={run};

