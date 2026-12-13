const test=require('node:test');const assert=require('node:assert/strict');const {answerQuestion}=require('../knowledge/assistant');
test('Egyptian definition',async()=>{const r=await answerQuestion('اي هو السرطان',{review:true,search:async()=>{throw Error('not needed')}});assert.equal(r.status,'medical_review_draft');assert.match(r.answer,/نمو خلايا/);});
test('semantic fallback',async()=>{const r=await answerQuestion('السرطان بيحصل ليه',{review:true,search:async()=>[{id:'cancer_causes',score:.75},{id:'cancer_basics',score:.55}]});assert.equal(r.status,'medical_review_draft');});
test('ambiguous semantic rejected',async()=>{const r=await answerQuestion('السرطان بيحصل ليه',{review:true,search:async()=>[{id:'cancer_basics',score:.65},{id:'cancer_causes',score:.63}]});assert.equal(r.status,'no_relevant_knowledge');});
test('public gate',async()=>assert.equal((await answerQuestion('اي هو السرطان')).status,'needs_medical_review'));
