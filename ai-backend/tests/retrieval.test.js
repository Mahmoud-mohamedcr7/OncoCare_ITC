const test = require('node:test');
const assert = require('node:assert/strict');
const {loadKnowledgeBase} = require('../knowledge/medicalKnowledge');
const {rerankLexicalCandidates} = require('../knowledge/candidateReranker');
const {retrieveQuestion} = require('../knowledge/questionRetrieval');
const knowledge = loadKnowledgeBase();
const cases = [
['ما متوسط تركيز الهيموجلوبين داخل كرات الدم الحمراء؟',['mchc']],
['ما متوسط كمية الهيموجلوبين في الخلية؟',['mch']],
['ما هي نسبة حجم كرات الدم الحمراء من حجم الدم؟',['hematocrit']],
['ما متوسط حجم كرات الدم الحمراء؟',['mcv']],
['ما المؤشر الذي يقيس تفاوت احجام كرات الدم الحمراء؟',['rdw']],
['What is Mean Corpuscular Hemoglobin?',['mch']],
['What is Mean Corpuscular Hemoglobin Concentration?',['mchc']],
['What is Absolute Neutrophil Count?',['anc']],
['What is the difference between MCH and MCHC?',['mch','mchc']],
['Explain RBC and WBC.',['red_blood_cells','white_blood_cells']],
['ما الفرق بين الهيموجلوبين والصفائح الدموية؟',['hemoglobin','platelets']],
['ما الفرق بين كرات الدم الحمراء وخلايا الدم البيضاء؟',['red_blood_cells','white_blood_cells']],
['معلومات عن العدلات والحمضات والوحيدات',['neutrophils','eosinophils','monocytes']],
['Explain ANC and neutrophils.',['anc','neutrophils']],
['What is hemoglobin?',['hemoglobin']],['ايه المقصود بالحمضات؟',['eosinophils']],['ما وظيفة الصفائح الدموية؟',['platelets']],['Explain MCV.',['mcv']],['What is RDW-SD?',['rdw']],['ما هو تحليل ANC؟',['anc']],
['Explain hemoglobin and Mean Corpuscular Hemoglobin.',['hemoglobin','mch']],
['Explain Mean Corpuscular Hemoglobin and MCHC.',['mch','mchc']],
['ما متوسط كمية الهيموجلوبين في الخلية وما وظيفة الهيموجلوبين؟',['mch','hemoglobin']],
['Explain Mean Corpuscular Hemoglobin and HGB.',['mch','hemoglobin']],
['Explain Mean Corpuscular Hemoglobin Concentration and MCH.',['mchc','mch']],
['Explain Absolute Neutrophil Count and neutrophils.',['anc','neutrophils']],
...['ما هو تحليل الحديد؟','What is ferritin?','What is creatinine?','How do I repair a car engine?','MCHCX','بالحمضاتيات'].map(q=>[q,[]]),
['HGB and mean corpuscular hemoglobin concentration',['hemoglobin','mchc']],
['ANC and absolute neutrophil count',['anc']],
['MCH and mean corpuscular hemoglobin concentration and Hb',['mch','mchc','hemoglobin']]
];
for(const [q,ids] of cases) test(q,()=>assert.deepEqual(rerankLexicalCandidates(q,knowledge.terms,15).results.map(x=>x.id).sort(),ids.sort()));
const fixture = () => ({...structuredClone(knowledge),reviewStatus:'approved',patientDisplayAllowed:true,terms:knowledge.terms.map(t=>({...t,summary:'TEST ONLY',reviewStatus:'approved',reviewedBy:'TEST',reviewedAt:'2026-01-01'}))});
test('real knowledge blocks chat before search',async()=>{const r=await retrieveQuestion('HGB',{search:()=>{throw Error('must not call')}});assert.equal(r.status,'needs_medical_review');assert.equal(r.answer,null)});
test('approved fixture definition only',async()=>assert.equal((await retrieveQuestion('What is HGB?',{load:fixture})).answer,'TEST ONLY'));
test('personal question blocked',async()=>assert.equal((await retrieveQuestion('Is HGB 8 dangerous?',{load:fixture})).answer,null));
test('semantic candidate cannot produce answer',async()=>assert.equal((await retrieveQuestion('iron test',{load:fixture,search:async()=>[{score:.8}]})).status,'clarification_required'));
test('semantic failure safe',async()=>assert.equal((await retrieveQuestion('iron test',{load:fixture,search:async()=>{throw Error()}})).status,'retrieval_unavailable'));
test('unapproved term blocked',async()=>{const k=fixture();k.terms.find(t=>t.id==='hemoglobin').reviewStatus='pending';assert.equal((await retrieveQuestion('HGB',{load:()=>k})).answer,null)});
