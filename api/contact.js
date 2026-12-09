// Server-side email delivery; never expose the API key or destination in client code.
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  if(!String(req.headers['content-type']||'').startsWith('application/json')) return res.status(415).json({error:'Invalid content type'});
  const origin=req.headers.origin;
  if(!origin || origin!=='https://'+req.headers.host) return res.status(403).json({error:'Invalid origin'});
  let body=req.body;
  try { if(typeof body==='string') body=JSON.parse(body); } catch { return res.status(400).json({error:'Invalid request'}); }
  if(!body || typeof body!=='object' || Array.isArray(body)) return res.status(400).json({error:'Invalid request'});
  const {name,email,message,website}=body;
  if(website || typeof name!=='string' || !name.trim() || name.length>120 || /[\r\n]/.test(name)
    || typeof email!=='string' || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || typeof message!=='string' || !message.trim() || message.length>3000) return res.status(400).json({error:'Check your message'});
  const key=process.env.RESEND_API_KEY, from=process.env.CONTACT_FROM_EMAIL, to=process.env.CONTACT_TO_EMAIL;
  if(!key || !from || !to) return res.status(503).json({error:'Contact service unavailable'});
  try {
    const response=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from,to:[to],reply_to:email.trim(),subject:'New Services by Sam contact message',text:'Name: '+name.trim()+'\nEmail: '+email.trim()+'\n\n'+message.trim()}),
      signal:AbortSignal.timeout(10000)
    });
    if(!response.ok) return res.status(503).json({error:'Message could not be sent'});
    return res.status(201).json({ok:true});
  } catch { return res.status(503).json({error:'Message could not be sent'}); }
}
