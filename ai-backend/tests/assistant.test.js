const test=require('node:test');const assert=require('node:assert/strict');const {answerQuestion}=require('../knowledge/assistant');
test('medical gate remains default',async()=>assert.equal((await answerQuestion('ما هو العلاج الكيماوي؟')).status,'needs_medical_review'));
test('review comparison retrieves two sources',async()=>{const r=await answerQuestion('ما الفرق بين العلاج الكيماوي والإشعاعي؟',{review:true,model:async p=>{assert.match(p,/Chemotherapy/);assert.match(p,/Radiation/);return 'draft';}});assert.equal(r.status,'medical_review_draft');assert.equal(r.sources.length,2);});
test('personal question blocked',async()=>assert.equal((await answerQuestion('نتيجتي 12',{review:true})).status,'clarification_required'));
test('site navigation still works',async()=>assert.equal((await answerQuestion('ازاي اتواصل مع الدكتور؟')).status,'site_help'));
test('unknown review question blocked',async()=>assert.equal((await answerQuestion('repair a car',{review:true})).status,'no_relevant_knowledge'));

test('Arabic medical response preserves source wording and skips model',async()=>{const r=await answerQuestion('ايه وظيفة الصفائح الدموية؟',{review:true,model:async()=>{throw Error('must not call');}});assert.match(r.answer,/العدد مختلف عن كفاءة عمل الصفائح/);assert.doesNotMatch(r.answer,/she/);assert.equal(r.status,'medical_review_draft');});
test('English mixed language falls back explicitly',async()=>{const r=await answerQuestion('What is chemotherapy?',{review:true,model:async()=> 'English عربي'});assert.match(r.answer,/English translation unavailable/);});

test('cancer causes in Egyptian Arabic',async()=>{const r=await answerQuestion('اي اسباب السرطان',{review:true});assert.equal(r.status,'medical_review_draft');assert.match(r.answer,/المادة الوراثية/);});
