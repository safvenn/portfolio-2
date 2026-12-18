import usePortfolioMotion from './usePortfolioMotion'
import Studio from './Studio'
import {useState,useEffect,useRef} from 'react'
import {ArrowUp,Sun,Moon,Settings2,Volume2,VolumeX,Expand} from 'lucide-react'
import {projects,certifications,email,experiences} from './portfolioData'

import './folio.css'

const work=[projects[2],projects[3],projects[0]]
const flows=[
 ['PDF / CSV','Semantic chunks','Chroma + optional BM25','Cross-encoder','Groq • answer & sources'],
 ['Chat','FastAPI','LangChain tool request','User approval for writes','PostgreSQL'],
 ['Train & station','Live observations','Previous-stop features','Random Forest','Delay estimate']
]
const notes=[
 ['Retrieval & grounding','What if the right passage never makes the shortlist?','A cross-encoder can reorder only the passages it receives. A semantically similar paragraph can crowd out a precise identifier. NexusRAG can also search a BM25 index when available. That gives exact terms a second path into the candidate pool.','For a retrieval test, label the supporting passage first. Compare dense and hybrid candidate lists at the same depth, then check where the reranker puts the passage. Keep unanswered questions in a separate set.'],
 ['Agentic AI','When should a chat message change a balance?','“I spent 250” and “Did I spend 250?” share nearly every word. A tool call based on the wrong interpretation could create a real expense. Expense Agent pauses before a write so the user can review it.','Test the refusal path too. Decline a proposed purchase, reopen the ledger and check that neither the amount nor the transaction count changed.'],
 ['Machine learning','What does a five-minute error mean?','RailCast reports a Random Forest test MAE of 5.93 minutes in its notebook. That averages absolute misses in both directions. It cannot tell a passenger how late their particular train will be.','The API loads a separately saved model. To evaluate it, replay held-out journeys in stop order and supply only the observations available at each prediction. Compare errors by route and remaining stops.']
]
const resume='/resume_ats.html'
const facts=[
 [/nexus|rag\b|retriev|hybrid|chroma|rerank|documents?/i,0],
 [/expense|tool call|agentic|postgres/i,1],
 [/rail|train delay|random forest/i,2],
 [/built|projects?|portfolio/i,work.map(p=>p.title+' — '+p.subtitle).join('. '),'#work'],
 [/skills?|stack|python|technolog/i,'I use Python and FastAPI for APIs, ChromaDB for retrieval, LangChain for agent workflows and scikit-learn for machine learning.','#work'],
 [/education|college|degree|study|studied|bca/i,'BCA (2023–2026) at MES Kalladi College, Mannarkkad, and data science training at Luminar Technolab.','#education'],
 [/certif|credential|coursera|oracle/i,'Oracle Agentic AI Foundations Associate (2026) • '+certifications.slice(0,3).map(c=>c.title).join(' • '),'#education'],
 [/approach|reliab|test|failure/i,'I look for the point where an error changes the outcome. In retrieval that means inspecting candidates before reranking. In Expense Agent it means reviewing writes before they reach the ledger.','#notes'],
 [/experience|career|goals?|focus|who|role/i,'My focus is applied AI engineering. I build document question answering systems, agents with approval steps and machine learning APIs.','#work'],
 [/contact|email/i,email,'#contact']
]
function answer(q){
 const hit=facts.find(([pattern])=>pattern.test(q))
 if(!hit||/salary|age\b|married|years of|revenue|users|accuracy|gpa|pricing/i.test(q))return ['I can’t verify that from the portfolio. You can ask me directly by email.','#contact']
 const [,a,url]=hit
 return url?[a,url]:[work[a].title+' — '+work[a].description+' '+work[a].tools.join(', '),work[a].link]
}
function Assistant(){
 const [chat,set]=useState([]),[busy,wait]=useState(false),[q,type]=useState('')
 const clock=useRef(),times=useRef([]),log=useRef()
 useEffect(()=>()=>clearTimeout(clock.current),[])
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[chat,busy])
 function ask(question){
  if(busy||!question.trim())return
  times.current=times.current.filter(t=>Date.now()-t<60000)
  if(times.current.length>=10){set([...chat,[question,'Please wait a minute before asking again.']]);return}
  times.current.push(Date.now())
  wait(true);type('')
  clock.current=setTimeout(()=>{set([...chat,[question,...answer(question)]]);wait(false)},300)
 }
 return <div className="assistant">
 <div ref={log} aria-live="polite">{chat.map(([question,a,url],i)=><p key={i}><b>{question}</b><br/>{a} {url&&<a href={url}>Source ↗</a>}</p>)}{busy&&'Searching portfolio…'}</div>
 <form onSubmit={e=>{e.preventDefault();ask(q)}}><span>✦</span><input value={q} maxLength={240} onChange={e=>type(e.target.value)} placeholder="Ask about Safvan’s work…" aria-label="Ask about Safvan"/><button disabled={busy||!q.trim()} aria-label="Ask"><ArrowUp size={19}/></button></form>
 {chat.length||busy?<button onClick={()=>{clearTimeout(clock.current);set([]);wait(false);type('')}}>Reset conversation</button>:['What have you built?','What’s your AI experience?','How do you approach problems?'].map(s=><button key={s} onClick={()=>ask(s)}>{s}</button>)}
 </div>
}
function Project({i}){
 const p=work[i], [mode,select]=useState(0),viewer=useRef()
 const art=mode===1?<div className="flow">{flows[i].map(s=><span key={s}>{s}</span>)}</div>:mode===2?<span className="frame"><iframe sandbox="" tabIndex={-1} title={p.title+' static preview'} src={'/pview'+i+'.html'}/></span>:<svg viewBox="0 0 500 310" aria-label={p.title+' concept'} role="img">
 <g transform="translate(250 155) rotate(-22)" stroke="#d5b26e" fill="#242720">
 {Array.from({length:12},(_,j)=>i===0?<g key={j} transform={'translate('+((j-6)*9)+' '+((6-j)*8)+')'}><rect x="-78" y="-96" width="156" height="192" rx="8"/><path d="M-50 -60h60M-50 -36h100M-50 -22h90M-50 -8h98"/><circle cx="32" cy="40" r="22"/><path d="M48 56l20 20"/></g>:i===1?<g key={j} transform={'translate(0 '+(55-j*10)+')'}><ellipse rx="111" ry="52"/><ellipse rx="96" ry="43"/><path d="M-20 -20h45m-45 10h45m-38 -10q47 23 -7 23l34 21" strokeWidth="4" fill="none"/></g>:<g key={j} transform={'translate('+((j-6)*24)+' '+(40*Math.sin(j*.5))+') rotate('+(38*Math.cos(j*.5))+')'}><rect x="-9" y="-45" width="18" height="90" rx="4"/><path d="M-17 -29h34M-17 29h34" strokeWidth="5"/></g>)}
 </g></svg>
 return <article id={'project'+i}><div><div className="tabs">{['Artwork','Architecture','Preview'].map((s,j)=><button key={s} aria-pressed={j===mode} onClick={()=>select(j)}>{s}</button>)}</div>
 <button className="art" aria-label={'Expand '+p.title} onClick={()=>viewer.current.showModal()}>{art}<Expand size={18}/></button>
 {mode===2&&<small>Static interface · backend disconnected</small>}<dialog ref={viewer}><button onClick={()=>viewer.current.close()}>Close ×</button>{art}</dialog></div>
 <div><small>{p.subtitle}</small><h3>{p.title}</h3><p>{p.description}</p><p>{p.tools.join(' · ')}</p>
 <a href={'?case='+i}>Case study →</a>&emsp;<a href={p.link}>GitHub ↗</a>&emsp;{i===2&&<a href="https://rail-cast.vercel.app/">Live app ↗</a>}</div></article>
}
export default function Folio(){
 const [light,theme]=useState(true),[motion,toggle]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches),[sound,mute]=useState(false),[settings,show]=useState(false)
 const name='Hi, I am Safvan', [count,step]=useState(()=>location.search||location.hash?name.length:1)
 const audio=useRef()
 const [copied,copyState]=useState(false)
 const [introRun,replay]=useState(0)
 const [studioReady,markReady]=useState(false)
 const [phase,setPhase]=useState(()=>location.hash||location.search.includes('case=')?'settled':'assembly')
 const active=motion&&phase!=='settled'
 usePortfolioMotion(motion)
 const idx=['0','1','2'].indexOf(new URLSearchParams(location.search).get('case'))
 useEffect(()=>{
 if(!motion||!studioReady||phase==='settled')return
 const started=performance.now()
 const tick=setInterval(()=>{
  const elapsed=performance.now()-started
  step(Math.min(name.length,Math.max(0,Math.floor((elapsed-630)/70))))
  if(elapsed>=2400)setPhase('settling')
  else if(elapsed>=820)setPhase('typing')
  if(elapsed>=3980){setPhase('settled');clearInterval(tick)}
 },35)
 const skip=()=>{setPhase('settled');step(name.length)}
 const scroll=()=>{if(scrollY>24)skip()}
 window.addEventListener('wheel',skip,{passive:true});window.addEventListener('scroll',scroll,{passive:true})
 return()=>{clearInterval(tick);window.removeEventListener('wheel',skip);window.removeEventListener('scroll',scroll)}
 // Phase advances inside this single timeline.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[motion,studioReady,introRun])
 useEffect(()=>{
 if(!sound||!active)return
 audio.current??=new AudioContext()
 const ctx=audio.current
 const tone=ctx.createOscillator(),gain=ctx.createGain()
 tone.frequency.value=520
 gain.gain.setValueAtTime(.025,ctx.currentTime)
 gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.035)
 tone.connect(gain);gain.connect(ctx.destination);tone.start();tone.stop(ctx.currentTime+.04)
 },[sound,active,count])
 
 return <div id="top" data-intro={motion?phase:'settled'} data-motion={motion?'full':'reduced'} className={'folio '+(light?'light':'')}>
 <nav>{['Work','Notes','Resume','Contact'].map(s=><a key={s} href={s==='Resume'?resume:'./#'+s.toLowerCase()}>{s}</a>)}<button aria-label="Change theme" onClick={()=>theme(!light)}>{light?<Moon/>:<Sun/>}</button><button aria-label="Settings" aria-expanded={settings} onClick={()=>show(!settings)}><Settings2/></button>
 {settings&&<aside><button onClick={()=>toggle(!motion)}>Motion {motion?'on':'off'}</button><button onClick={()=>mute(!sound)}>Sound {sound?'on':'off'}</button><button onClick={()=>{toggle(true);step(0);setPhase('assembly');replay(n=>n+1);show(false);window.scrollTo(0,0)}}>Replay intro</button></aside>}</nav>
 <main>{idx>=0?<section><a href={'./#project'+idx}>← Selected work</a><Project i={idx}/><h2>{notes[idx][1]}</h2><p>{notes[idx][2]}</p><h3>Implementation</h3><p>{flows[idx].join(' → ')}</p><h3>Next verification step</h3><p>{notes[idx][3]}</p></section>:<>
 <header><div className="hero-panel"><div className="hero-copy"><h1 aria-label={name}>{active?name.slice(0,count):<>Hi, I am <i>Safvan</i></>}<em>{active?'|':''}</em></h1><small>AI Engineer · Kerala, India</small>
 <p><a download href={resume}>Resume ↓</a>&emsp;<a href={'mailto:'+email}>{email}</a></p>
 <Assistant/></div>
 <div><Studio light={light} motion={motion} sound={sound} phase={motion?phase:'settled'} introRun={introRun} onReady={markReady}/>
 {active&&<div><button aria-label="Toggle sound" onClick={()=>mute(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button><button onClick={()=>{step(name.length);setPhase('settled')}}>Skip intro →</button></div>}</div>
 </div><a className="down" href="#work">Scroll to explore ↓</a></header>
 <section id="work"><h2>Selected work<em>.</em></h2>{work.map((p,i)=><Project key={p.title} i={i}/>)}</section>
 <section id="systems"><h2>Systems built<br/><em>to be inspected.</em></h2><p>I build AI workflows with source evidence, review steps and measurable results.</p>
 <div className="systems-grid">{[
 ['Retrieval & grounding','Search, rerank and cite','NexusRAG retrieves document passages, reranks candidates and returns source context.'],
 ['Agentic AI','Review before a write','Expense Agent asks for approval before adding, editing or deleting expense records.'],
 ['Machine learning','Predictions with context','RailCast combines historical patterns with previous-stop observations to estimate delays.'],
 ['Backend development','Python APIs and persistence','FastAPI, PostgreSQL and structured request validation support my AI applications.'],
 ['Computer vision','From camera to attendance','FacePunch Studio combines face registration, recognition and daily attendance records.']
 ].map(([label,title,body])=><div key={label}><small>{label}</small><h3>{title}</h3><p>{body}</p></div>)}</div>
 <h3>Experience & education</h3><div className="timeline"><div><small>July 2026 — Present</small><div><h4>Data science training</h4><p>Luminar Technolab</p><p>Applied Python, machine learning, data analysis and project development.</p></div></div>{experiences.slice(1).map(e=><div key={e.company}><small>{e.dates}</small><div><h4>{e.title}</h4><p>{e.company}</p><p>{e.description}</p></div></div>)}<div><small>2023 — 2026</small><div><h4>Bachelor of Computer Applications</h4><p>MES Kalladi College, Mannarkkad</p></div></div></div></section>
 <section id="notes"><div className="about-intro"><h2>I build AI tools that help people <em>find answers and get things done.</em></h2><div><p>My projects begin with practical questions. Can a document answer this? Can a chat message record an expense safely? Can recent train observations improve a delay estimate?</p><p>I work with Python, retrieval systems, language models and APIs, and use each project to understand what needs testing next.</p><a href={resume}>Resume →</a></div></div>
 <h3>Engineering notes</h3><div className="notes-grid">{notes.map(([topic,title,body,test],i)=><details key={topic}><summary><small>{topic}</small><h3>{title}</h3></summary><p>{body}</p><p>{test}</p><a href={work[i].link}>{work[i].title} ↗</a></details>)}</div></section>
 <section id="education"><img className="portrait" src="/safvan-hero.jpg" alt="Safvan Sidheeq"/><h2>Safvan Sidheeq<em>.</em></h2><p>I build Python backends for generative AI, agentic AI and machine learning. My work on retrieval-augmented generation starts with a simple question. Can I trace an answer back to the document?</p>
 <h3>Certificates</h3><p>Oracle Agentic AI Foundations Associate · 27 July 2026 · 1Z0-1157-26</p>{certifications.map(c=><div key={c.title}><a href={c.pdf}>{c.title} ↗</a></div>)}</section></>}
 <section id="contact"><a href="./">Safvan Sidheeq</a><h2>Let’s build something<br/><em>useful.</em></h2><p>Open to junior AI and machine learning engineering opportunities.</p><p><a href={'mailto:'+email}>{email}</a> <button onClick={async()=>{try{await navigator.clipboard.writeText(email);copyState(true)}catch{copyState(false)}}}>{copied?'Copied':'Copy email'}</button></p><div className="contact-links"><a href="https://github.com/safvenn">GitHub ↗</a><a href="https://www.linkedin.com/in/safvenn/">LinkedIn ↗</a><a href={resume}>Resume</a></div></section></main></div>
}
