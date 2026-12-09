import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  if(!String(req.headers['content-type']||'').startsWith('application/json')) return res.status(415).json({error:'Invalid content type'});
  const origin=req.headers.origin;
  if(!origin || origin!=='https://'+req.headers.host) return res.status(403).json({error:'Invalid origin'});
  let body=req.body;
  try { if(typeof body==='string') body=JSON.parse(body); } catch { return res.status(400).json({error:'Invalid response'}); }
  if(!body || typeof body!=='object') return res.status(400).json({error:'Invalid response'});
  const {respondentRole='not-provided',understanding,concerns,answered,feedback,device,website}=body;
  if(website) return res.status(400).json({error:'Unable to submit'});
  const validConcerns=['contribution','outcomes','process','relevance','nothing','other'];
  if(!['recruiter','hiring-manager','design-research','other-professional','student','other','prefer-not-to-say','not-provided'].includes(respondentRole)
  || !['yes','partially','no','not-looking'].includes(understanding)
  || !['yes','partially','no','no-questions'].includes(answered)
  || !Array.isArray(concerns) || concerns.length>validConcerns.length
  || !concerns.every(v=>validConcerns.includes(v)) || new Set(concerns).size!==concerns.length
  || (concerns.includes('nothing')&&concerns.length>1)
  || typeof feedback!=='string'||feedback.length>1000
  || !['mobile','tablet','desktop'].includes(device)) return res.status(400).json({error:'Check your response'});
  const record={respondentRole,understanding,concerns,answered,feedback:feedback.trim(),viewportCategory:device,page:'/feedback',submittedAt:new Date().toISOString()};
  try {
    await put('feedback/'+randomUUID()+'.json',JSON.stringify(record),{access:'private',contentType:'application/json'});
    return res.status(201).json({ok:true});
  } catch { return res.status(503).json({error:'Feedback could not be saved. Please try again later.'}); }
}