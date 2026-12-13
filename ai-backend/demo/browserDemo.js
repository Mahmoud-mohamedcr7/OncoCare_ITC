const {runDemo}=require('./generativeRag');
function createDemoHandler({enabled=false,run=runDemo}={}) {
 let busy=false;
 return async (req,res)=>{
  if(!enabled) return res.status(404).json({status:'demo_disabled'});
  if(req.get('origin')!=='http://localhost:5173') return res.status(403).json({status:'origin_denied'});
  const q=req.body?.message;
  if(!['ما معنى العينة الزرقاء','What is blue sample?'].includes(q)) return res.status(400).json({status:'synthetic_only'});
  if(busy) return res.status(429).json({status:'demo_busy'});
  busy=true;
  try {return res.json(await run(q));} catch {return res.status(503).json({status:'generation_unavailable'});} finally {busy=false;}
 };
}
module.exports={createDemoHandler};
