const test=require('node:test');
const assert=require('node:assert/strict');
const {answerQuestion}=require('../knowledge/assistant');
test('public education uses model without approving drafts',async()=>{const r=await answerQuestion('ما هو السرطان؟',{publicEducation:true,model:async p=>{assert.match(p,/not a clinician/);return 'General explanation';}});assert.equal(r.status,'general_ai_education');assert.equal(r.sources,undefined);});
test('personal request stays blocked',async()=>{const r=await answerQuestion('حالتي سرطان',{publicEducation:true,model:async()=>{throw Error('unexpected');}});assert.equal(r.status,'clarification_required');});
test('unrelated request stays blocked',async()=>assert.equal((await answerQuestion('repair a car',{publicEducation:true})).status,'no_relevant_knowledge'));
test('provider failure is explicit',async()=>assert.equal((await answerQuestion('ما هو السرطان؟',{publicEducation:true,model:async()=>{throw Error('offline');}})).status,'retrieval_unavailable'));
