import {answerPortfolio} from '../server/portfolio-rag.js'
// Per-instance backstop; configure an edge rate limit for a fleet-wide cap.
let windowStart=Date.now(), requests=0
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({mode:'error',error:'Use POST.'})}
 const query=typeof req.body?.query==='string'?req.body.query.trim():''
 if(!query||query.length>600)return res.status(400).json({mode:'error',error:'Enter a question of 1–600 characters.'})
 if(Date.now()-windowStart>60000){windowStart=Date.now();requests=0}
 if(++requests>30){res.setHeader('Retry-After','60');return res.status(429).json({mode:'rate-limited',retry_after_sec:60,error:'Please wait a minute before trying again.'})}
 const history=Array.isArray(req.body?.history)?req.body.history.slice(-4):[]
 try{return res.status(200).json(await answerPortfolio(query,{history,apiKey:process.env.GROQ_API_KEY,model:process.env.PORTFOLIO_RAG_MODEL}))}
 catch{return res.status(503).json({mode:'error',error:'The assistant is temporarily unavailable. Please try again.'})}
}
