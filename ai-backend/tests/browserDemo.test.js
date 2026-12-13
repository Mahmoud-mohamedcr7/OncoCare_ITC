const test=require('node:test');const assert=require('node:assert/strict');const {createDemoHandler}=require('../demo/browserDemo');
async function invoke(handler,message,origin='http://localhost:5173'){let status=200,data;const res={status(n){status=n;return this},json(d){data=d;return this}};await handler({get:()=>origin,body:{message}},res);return {status,data};}
test('browser demo disabled by default',async()=>assert.equal((await invoke(createDemoHandler(),'What is blue sample?')).status,404));
test('browser demo rejects foreign origin',async()=>assert.equal((await invoke(createDemoHandler({enabled:true}),'What is blue sample?','http://other')).status,403));
test('browser demo rejects arbitrary questions',async()=>assert.equal((await invoke(createDemoHandler({enabled:true}),'What is HGB?')).status,400));
test('browser demo returns synthetic result',async()=>{const r=await invoke(createDemoHandler({enabled:true,run:async()=>({status:'synthetic_demo_unverified',answer:'fictional'})}),'What is blue sample?');assert.equal(r.data.answer,'fictional');});
test('browser demo handles failure',async()=>assert.equal((await invoke(createDemoHandler({enabled:true,run:async()=>{throw Error()}}),'What is blue sample?')).status,503));
