const test=require('node:test');const assert=require('node:assert/strict');
const {loadKnowledgeBase}=require('../knowledge/medicalKnowledge');const {rerankLexicalCandidates}=require('../knowledge/candidateReranker');const {retrieveQuestion}=require('../knowledge/questionRetrieval');
const k=loadKnowledgeBase();
test('29 unique draft terms with sources and no approval',()=>{assert.equal(k.terms.length,29);assert.equal(new Set(k.terms.map(t=>t.id)).size,29);assert.equal(k.patientDisplayAllowed,false);assert.ok(k.terms.every(t=>t.reviewStatus==='pending_medical_review'&&t.source.url.startsWith('https://')&&!t.reviewedBy));});
for(const [q,id] of [['ما معنى العلاج الكيميائي؟','chemotherapy'],['What is radiation therapy?','radiation_therapy'],['ما معنى الغثيان؟','nausea'],['What is fatigue?','cancer_fatigue'],['تساقط الشعر','hair_loss'],['infection risk','infection']])test(q,()=>assert.equal(rerankLexicalCandidates(q,k.terms,15).results[0].id,id));
test('oncology draft remains blocked',async()=>assert.equal((await retrieveQuestion('What is chemotherapy?')).answer,null));
test('reranker considers more than 15 candidates',()=>{const terms=Array.from({length:23},(_,i)=>({id:'term'+i,name:'token'+i,aliases:['token'+i]}));const r=rerankLexicalCandidates(terms.map(t=>t.name).join(' '),terms,15);assert.equal(r.rawCandidateCount,23);assert.equal(r.truncated,true);});
