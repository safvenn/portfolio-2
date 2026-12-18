import {useEffect} from 'react'

export default function usePortfolioMotion(enabled){
 useEffect(()=>{
  const container=document.querySelector('.folio'),nav=container?.querySelector('nav')
  if(!container||!nav)return
  let last=scrollY,travel=0,frame=0,animation=0,target=scrollY,start=scrollY,startAt=0,duration=1050,holdUntil=0
  const items=[...container.querySelectorAll('section>h2,section>article,.systems-grid>div,.timeline>div,.notes-grid>details,.about-intro')]
  items.forEach(el=>el.classList.add('reveal-item'))
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -20px 0px'})
  if(enabled)items.forEach(el=>observer.observe(el));else items.forEach(el=>el.classList.add('revealed'))
  const sync=()=>{
   const y=Math.max(0,scrollY),delta=y-last;last=y
   container.style.setProperty('--hero-scroll',Math.min(1,y/Math.max(innerHeight*.85,420)))
   nav.classList.toggle('scrolled',y>24)
   if(y<=48){travel=0;nav.classList.remove('nav-hidden')}
   else if(performance.now()>holdUntil&&!nav.contains(document.activeElement)&&!nav.querySelector('aside')){
    if(Math.sign(delta)!==Math.sign(travel))travel=0
    travel+=delta
    if(travel>18){nav.classList.add('nav-hidden');travel=0}
    if(travel< -12){nav.classList.remove('nav-hidden');travel=0}
   }
   let active=''
   for(const id of ['work','systems','notes','education','contact']){
    const el=document.getElementById(id)
    if(el&&el.getBoundingClientRect().top<innerHeight*.34)active=id==='systems'?'work':id==='education'?'notes':id
   }
   nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active))
  }
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(sync)}
  const run=time=>{
   const t=Math.min(1,(time-startAt)/duration),e=Math.min(1,1.001-2**(-10*t))
   window.scrollTo(0,start+(target-start)*e)
   if(t<1)animation=requestAnimationFrame(run);else animation=0
  }
  const go=(to,ms)=>{cancelAnimationFrame(animation);start=scrollY;target=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,to));startAt=performance.now();duration=ms;animation=requestAnimationFrame(run)}
  const wheel=e=>{
   if(!enabled||e.ctrlKey||e.target.closest('dialog,input,textarea,.assistant>div,aside'))return
   if(document.querySelector('dialog[open]'))return
   const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
   if(!delta)return
   e.preventDefault();go((animation?target:scrollY)+delta*.92,1050)
  }
  const anchor=e=>{
   const a=e.target.closest('a[href*="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   const url=new URL(a.href);if(url.origin!==location.origin||url.pathname!==location.pathname)return
   const el=document.querySelector(url.hash);if(!el)return
   e.preventDefault();holdUntil=performance.now()+1000;nav.classList.remove('nav-hidden')
   const y=el.getBoundingClientRect().top+scrollY-82
   if(enabled)go(y,950);else window.scrollTo(0,y)
   history.pushState(null,'',url.hash);el.setAttribute('tabindex','-1');el.focus({preventScroll:true})
  }
  const cancel=()=>{cancelAnimationFrame(animation);animation=0}
  const focus=()=>nav.classList.remove('nav-hidden')
  document.documentElement.style.scrollBehavior='auto'
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('wheel',wheel,{passive:false});window.addEventListener('touchstart',cancel,{passive:true})
  document.addEventListener('click',anchor);nav.addEventListener('focusin',focus);sync()
  return()=>{cancel();cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('wheel',wheel);window.removeEventListener('touchstart',cancel);document.removeEventListener('click',anchor);nav.removeEventListener('focusin',focus);items.forEach(el=>el.classList.add('revealed'))}
 },[enabled])
}
