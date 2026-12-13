// Developer-only experiment. Synthetic facts only; no patient data.
const {retrieveQuestion} = require('../knowledge/questionRetrieval');
const fixture = {patientDisplayAllowed:true,reviewStatus:'approved',terms:[
 {id:'demo_blue',name:'Blue sample',arabicName:'العينة الزرقاء',aliases:['blue sample','العينة الزرقاء'],summary:'العينة الزرقاء عنصر وهمي في تجربة برمجية.',details:'تستخدم العينة الزرقاء لاختبار عرض النصوص فقط.',limitations:'لا تمثل أي قياس طبي.',source:{title:'Synthetic developer fixture',organization:'OncoCare test fixture',url:null},reviewStatus:'approved',reviewedBy:'synthetic test fixture only',reviewedAt:'2026-01-01'}
]};
async function generate(prompt){
 const r=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(180000),body:JSON.stringify({model:'qwen3-vl:2b-instruct',prompt,stream:false,options:{temperature:0,num_predict:180}})});
 if(!r.ok) throw new Error('Ollama HTTP '+r.status);
 return (await r.json()).response;
}
async function runDemo(question,{model=generate}={}){
 const result=await retrieveQuestion(question,{load:()=>fixture,search:async()=>[]});
 if(result.status!=='educational_only') return {status:result.status,answer:null};
 const t=result.terms[0];
 const prompt=`Rewrite the following fictional software test facts in ${/[\u0600-\u06ff]/u.test(question) ? "simple Arabic" : "simple English"}, in at most two sentences. Do not add facts, medical advice, or citations. Facts: ${JSON.stringify([t.summary,t.details,t.limitations])}`;
 try {
 const answer=await model(prompt);
 if(typeof answer!=='string'||!answer.trim()||answer.length>1500) throw new Error('Invalid output');
 return {status:'synthetic_demo_unverified',answer:answer.trim(),source:t.source,grounding:[t.summary,t.details,t.limitations],warning:'Generated output is unverified and not for patient use.'};
 } catch {return {status:'generation_unavailable',answer:null};}
}
module.exports={runDemo};
if(require.main===module) runDemo(process.argv.slice(2).join(' ')||'ما معنى العينة الزرقاء').then(x=>{console.log(JSON.stringify(x,null,2));if(x.status==='generation_unavailable')process.exitCode=1;}).catch(e=>{console.error(e.message);process.exitCode=1;});
