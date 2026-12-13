const enabled = () => process.env.AI_PROVIDER === 'gemini';
async function request(model, method, body) {
  const key = process.env.GEMINI_API_KEY;
  if (!key || !/^[a-zA-Z0-9._-]+$/.test(model)) throw Error('Cloud AI configuration missing');
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:${method}`, {method:'POST', headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)});
  if (!r.ok) throw Error(`Cloud AI HTTP ${r.status}`);
  return r.json();
}
async function generate(prompt, images=[]) {
  const parts=[{text:prompt},...images.map(data=>({inlineData:{mimeType:data.startsWith('iVBOR')?'image/png':'image/jpeg',data}}))];
  const d=await request(process.env.GEMINI_CHAT_MODEL || 'gemini-2.5-flash','generateContent',{contents:[{parts}],generationConfig:{temperature:0,maxOutputTokens:8192}});
  const c=d.candidates?.[0];
  const answer=c?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();
  if(c?.finishReason!=='STOP'||!answer) throw Error('Incomplete cloud AI response');
  return answer;
}
async function embed(texts) {
  const model=process.env.GEMINI_EMBED_MODEL || 'gemini-embedding-001';
  const d=await request(model,'batchEmbedContents',{requests:texts.map(text=>({model:`models/${model}`,content:{parts:[{text}]},outputDimensionality:768}))});
  return d.embeddings?.map(e=>e.values);
}
module.exports={enabled,generate,embed};
