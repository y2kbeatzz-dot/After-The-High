import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import CardNav from './bits/CardNav'
import Dock from './bits/Dock'
import Threads from './bits/Threads'

import Aurora from './bits/Aurora'
import DotGrid from './bits/DotGrid'
import StarBorder from './bits/StarBorder'
import ShinyText from './bits/ShinyText'
import SplitText from './bits/SplitText'
import ScrollReveal from './bits/ScrollReveal'
import CountUp from './bits/CountUp'
import StaggeredMenu from './bits/StaggeredMenu'
import GradientText from './bits/GradientText'
import Recovery from './Recovery'
import './style.css'

const byId=(id:string)=>document.getElementById(id)!
const scenes=Array.from(document.querySelectorAll<HTMLElement>('.scene'))
const titles=scenes.map(el=>el.querySelector('h2')!.textContent!)
const groups=[
 ['Explore','Home','Drug scroll','My story','Music','Memorial'],
 ['Learn','Substance index','Vaping','Nicotine quit tools','FAQ','Extension'],
 ['Recovery','My recovery','Take a pause','Programs','Find support','Share'],
 ['Tools','Search','Theme studio','Reading mode','Compare substances','Awareness quiz']
]
const targets=['home','journey','my-story','music','memorial','all-drugs','vaping','quit-tools','faq','extension','progress','pause','programs','help','share','search','studio','reader','compare','quiz']
let i=0
const items=groups.map(([label,...links],j)=>({label,bgColor:['#40242d','#252638','#183531','#272629'][j],textColor:'#fff',links:links.map(label=>({label,href:'#'+targets[i++]}))}))
const links=items.flatMap(g=>g.links)
const icons={
 journey:'M4 5h16M4 12h16M4 19h16M7 3v4m10 3v4M9 17v4',
 home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 progress:'M3 4v16h18M6 14l5-5 4 3 6-8',
 pause:'M8 7a4 4 0 1 1 4 4H2m2 4h13a4 4 0 1 0-4-4M7 19h5',
 studio:'M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
}
function Icon({name}){return <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>}
const themes={Crimson:'#ff7569',Midnight:'#a7b8ff','After Hours':'#bd92ff',Recovery:'#6be3ce','Withered Rose':'#e989a1','Fallen Angel':'#e3e7eb','Rainy Night':'#86baff','New Beginning':'#ffb164',VHS:'#fd85de',Galaxy:'#908fff',Minimal:'#e8e6dc'}
const defaults={theme:'Crimson',color:themes.Crimson,quiet:false,background:'Aurora',scale:100,speed:6,density:50,dock:true,guide:'Scroll'}
function readPrefs(){try{return {...defaults,...JSON.parse(localStorage.getItem('ath-theme')||'{}')}}catch{return defaults}}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function Pause(){
 const [seconds,set]=useState(0)
 useEffect(()=>{if(!seconds)return;const t=setTimeout(()=>set(seconds-1),1000);return()=>clearTimeout(t)},[seconds])
 return <><p>Take a minute at your own pace. You can stop whenever you like.</p>
 <div className="breath" data-on={!!seconds}>{seconds?seconds+'s':'Pause'}</div>
 <button onClick={()=>set(seconds?0:60)}>{seconds?'Stop':'Start one minute'}</button>
 <h3>Bring your attention back here</h3><p>Name five things you see, four you can touch, three you hear, two you smell and one you taste.</p>
 <a className="pillLink" href="#help">Find support →</a></>
}
const cards=Array.from(document.querySelectorAll<HTMLElement>('#all-drugs .card'))
const index=byId('all-drugs').querySelector('.grid')!
const filters=document.createElement('div')
index.before(filters)
function Catalog(){
 const [q,set]=useState(''),[type,filter]=useState('All')
 const categories=cards.map(el=>el.querySelector('small')!.textContent!)
 const shown=cards.map((el,i)=>(type==='All'||categories[i]===type)&&el.textContent!.toLowerCase().includes(q.trim().toLowerCase()))
 useEffect(()=>cards.forEach((el,i)=>{el.hidden=!shown[i]}),[q,type])
 return <div className="row filters"><input type="search" placeholder="Search substances or effects" aria-label="Search substances" value={q} onChange={e=>set(e.target.value)}/><select aria-label="Category" value={type} onChange={e=>filter(e.target.value)}>{Array.from(new Set(['All',...categories])).map(t=><option key={t}>{t}</option>)}</select><span role="status">{shown.filter(Boolean).length} results</span><button onClick={()=>{set('');filter('All')}}>Reset</button></div>
}
const questions=[
 {q:'What does naloxone do?',a:['Reverses opioid overdose','Cancels all drug effects','Replaces emergency care'],correct:0,chapter:15},
 {q:'Which fact about nicotine pouches is covered in the guide?',a:['They contain no nicotine','They can cause dependence','They are the same as approved quit aids'],correct:1,chapter:11},
 {q:'Which sign may indicate opioid overdose?',a:['Improved concentration','Increased appetite','Slow or stopped breathing'],correct:2,chapter:14},
 {q:'Can counterfeit pills contain unexpected substances?',a:['Yes','No'],correct:0,chapter:13}
]
function Quiz(){
 const [i,set]=useState(0),[answer,choose]=useState(-1)
 const q=questions[i]
 return <div className="quiz"><p className="kicker">Question {i+1} / {questions.length}</p><h3>{q.q}</h3>{q.a.map((a,j)=><button className="hit" key={j} disabled={answer!==-1} aria-pressed={answer===j} onClick={()=>choose(j)}>{a}</button>)}
 {answer!==-1&&<div role="status"><strong>{answer===q.correct?'Correct.':'Here is the fact.'}</strong><p>{scenes[q.chapter].querySelector('p')?.textContent}</p><button onClick={()=>{set((i+1)%questions.length);choose(-1)}}>{i===questions.length-1?'Start again':'Next question'}</button></div>}</div>
}
function Compare(){
 const [a,A]=useState(0),[b,B]=useState(3)
 return <><p>Read the existing awareness facts side by side. This guide cannot predict how a combination will affect someone.</p><div className="compare">{[a,b].map((n,i)=><article key={i}><select aria-label={i?'Second substance':'First substance'} value={n} onChange={e=>(i?B:A)(+e.target.value)}>{cards.map((c,j)=><option key={j} value={j}>{c.querySelector('h3')?.textContent}</option>)}</select><h3>{cards[n].querySelector('h3')?.textContent}</h3><p>{cards[n].querySelector('p')?.textContent}</p></article>)}</div><a href="#help">Find support →</a></>
}
function App(){
 const [prefs,update]=useState(readPrefs),[reduce,setReduce]=useState(motion.matches)
 const [modal,show]=useState(''),[query,search]=useState(''),[chapter,go]=useState(0),[menu,open]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const [small,setSmall]=useState(matchMedia('(max-width:650px)').matches)
 const story=byId('journey'),stage=story.querySelector<HTMLElement>('.stage')!
 const scrollGuide=!quietPlaceholder() && prefs.guide!=='Chapters'
 function quietPlaceholder(){return reduce||prefs.quiet||prefs.theme==='Minimal'}
 const start=()=>window.scrollY+story.getBoundingClientRect().top-82
 const step=()=>Math.max(1,(story.offsetHeight-stage.offsetHeight)/(scenes.length-1))
 const jump=(n:number)=>{
   const next=Math.max(0,Math.min(scenes.length-1,n))
   go(next)
   if(scrollGuide)window.scrollTo({top:start()+step()*next+1,behavior:'instant'})
 }
 useEffect(()=>{
  const mq=matchMedia('(max-width:650px)')
  const update=()=>setSmall(mq.matches)
  mq.addEventListener('change',update)
  return()=>mq.removeEventListener('change',update)
 },[])
 useEffect(()=>{
   story.classList.toggle('scroll-guide',scrollGuide)
   story.style.setProperty('--guide-reading',String(prefs.scale/100))
   let frame=0
   const sync=()=>{
     if(frame)return
     frame=requestAnimationFrame(()=>{
       frame=0
       if(!scrollGuide)return
       const rect=story.getBoundingClientRect()
       if(rect.top>83||rect.bottom<stage.offsetHeight/2)return
       const pos=Math.max(0,Math.min(scenes.length-1,(scrollY-start())/step()))
       go(Math.round(pos))
       stage.style.setProperty('--travel',String(pos-Math.round(pos)))
       stage.style.setProperty('--scroll-progress',String(pos/(scenes.length-1)))
     })
   }
   sync();window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync)
   return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',sync);window.removeEventListener('resize',sync)}
 },[scrollGuide,prefs.scale])
 
 const quiet=reduce||prefs.quiet||prefs.theme==='Minimal'
 const color=prefs.color
 const change=(patch:object)=>update({...prefs,...patch})
 useEffect(()=>{
   const root=document.documentElement
   root.style.setProperty('--accent',color)
   root.style.setProperty('--reading',prefs.scale+'%')
   root.dataset.theme=prefs.theme
   root.classList.toggle('quiet',quiet)
   try{localStorage.setItem('ath-theme',JSON.stringify(prefs))}catch{}
 },[prefs,quiet])
 useEffect(()=>{
   const progress=()=>{const range=document.documentElement.scrollHeight-innerHeight;byId('readProgress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/range))+')'}
   progress();window.addEventListener('scroll',progress,{passive:true})
   const anchor=document.getElementById(location.hash.slice(1))
   if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView())
   const keys=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open(false);show('search')}}
   const onMotion=()=>setReduce(motion.matches)
   window.addEventListener('keydown',keys);motion.addEventListener('change',onMotion)
   return()=>{window.removeEventListener('scroll',progress);window.removeEventListener('keydown',keys);motion.removeEventListener('change',onMotion)}
 },[])
 useEffect(()=>{
   if(modal){dialog.current!.showModal();dialog.current!.querySelector<HTMLInputElement>('input[type=search]')?.focus()}
   else {dialog.current!.close();search('')}
 },[modal])
 useEffect(()=>{
   scenes.forEach((s,i)=>{s.hidden=i!==chapter})
   byId('journey').style.setProperty('--tone',scenes[chapter].dataset.color!)
 },[chapter])
 function navigate(target:string){
   open(false)
   if(['pause','studio','search','reader','compare','quiz'].includes(target)){show(target);return}
   show('')
   if(target.startsWith('chapter-')){const n=Number(target.slice(8));history.pushState(null,'','#journey');if(scrollGuide)requestAnimationFrame(()=>jump(n));else{go(n);story.scrollIntoView()}return}
   location.hash=target
   byId(target)?.scrollIntoView()
 }
 const hits=[...links.filter(l=>l.href!=='#search'),...titles.map((label,i)=>({label,href:'#chapter-'+i}))].filter(l=>l.label.toLowerCase().includes(query.toLowerCase()))
 const tools=['home','journey','search','progress','pause','studio']
 const dock=tools.map(name=>({label:links.find(l=>l.href==='#'+name)!.label,icon:<Icon name={name}/>,onClick:()=>navigate(name)}))
 return <>
 {createPortal(<div className="top">
 {small&&!quiet?<StaggeredMenu key="mobile" isFixed={false} logoUrl="./ath-icon.svg" colors={['#1d1722','#49262f']} accentColor={color} displaySocials={false} displayItemNumbering={false} items={links.map(l=>({label:l.label,link:l.href}))} onItemClick={href=>navigate(href.slice(1))} onMenuOpen={()=>open(true)} onMenuClose={()=>open(false)}/>:<CardNav key={String(quiet)} lowMotion={quiet} logo={<strong onClick={()=>open(false)} className="brand">AFTER THE HIGH<span>.</span></strong>} logoAlt="After the High • Home" logoHref="#home" items={items} maxWidth={1350} open={menu} onOpenChange={open} intro={false} menuLabel={true} cta={{label:'Search',onClick:()=>navigate('search')}} onLinkClick={(l,g,e)=>{e.preventDefault();navigate(l.href.slice(1))}} accentColor={color}/>}
 <a className="helpNow" href="#help" onClick={()=>open(false)}>Get help</a></div>,byId('navigation'))}
 {createPortal(quiet?'AFTER':<SplitText tag="span" text="AFTER" textAlign="left" delay={28} trigger="load" duration={0.65} rootMargin="0px"/>,byId('after'))}
 {createPortal(quiet?'THE HIGH':<GradientText colors={[color,'#ffe2c7',color]} scale={2} animationSpeed={11}>THE HIGH</GradientText>,byId('high'))}
 {createPortal(!quiet&&prefs.background==='Aurora'?<Aurora colorStops={['#171224',color,'#856aa0']} speed={prefs.speed/12} amplitude={1.2} blend={.72} height={.65} opacity={.8} mouseInteraction={false}/>:!quiet&&prefs.background==='Threads'?<Threads color={color} accentColor="#ffd9bd" lineCount={prefs.density} angle={-8} speed={prefs.speed/10} enableMouseInteraction amplitude={1.15} opacity={.85}/>:null,byId('threads'))}
 {createPortal(<div className="guide-controls">
 <div className="guide-head"><span className="kicker">{quiet?'Drug guide':<ShinyText text="Drug guide" color={color} shineColor="#ffffff" speed={5}/>} · {String(chapter+1).padStart(2,'0')} / {titles.length}</span><div className="row"><button onClick={()=>{change({guide:scrollGuide?'Chapters':'Scroll'});requestAnimationFrame(()=>story.scrollIntoView())}} disabled={quiet}>{scrollGuide?'Chapter mode':'Scroll mode'}</button><button onClick={()=>show('reader')}>Read all</button><a href="#progress">Skip guide ↓</a></div></div>
 <div className="guide-rail" role="group" aria-label="Drug chapters">{titles.map((t,i)=><button key={i} title={t} aria-label={t} aria-current={chapter===i?'step':undefined} className={i===chapter?'active':i<chapter?'past':''} onClick={()=>jump(i)}><span>{i+1}</span></button>)}</div>
 <div className="selector row"><select aria-label="Choose chapter" value={chapter} onChange={e=>jump(+e.target.value)}>{titles.map((t,i)=><option key={i} value={i}>{t}</option>)}</select>
 <button aria-label="Previous chapter" disabled={chapter===0} onClick={()=>jump(chapter-1)}>←</button><button aria-label="Next chapter" disabled={chapter===titles.length-1} onClick={()=>jump(chapter+1)}>→</button></div>
 </div>,byId('chapters'))}
 {createPortal(!quiet?<DotGrid dotSize={2} gap={24} baseColor="#4d4855" activeColor={color} proximity={100} opacity={.45} clickShock={false} intro={false}/>:null,byId('guide-dots'))}
 {createPortal(quiet?<a href="#progress">Open recovery →</a>:<StarBorder as="a" href="#progress" color={color} radius={50} duration={6} backgroundColor="#141219">Open recovery →</StarBorder>,byId('guide-end'))}
 {createPortal(quiet?<>Every day sober is time addiction did not get to take from me.</>:<ScrollReveal baseOpacity={.72} enableBlur={false} baseRotation={0} stagger={.025}>Every day sober is time addiction did not get to take from me.</ScrollReveal>,byId('story-quote'))}
 {createPortal(<><strong>{quiet?Math.floor((Date.now()-Date.parse('2025-04-17T00:52:12-04:00'))/86400000):<CountUp to={Math.floor((Date.now()-Date.parse('2025-04-17T00:52:12-04:00'))/86400000)} separator="," duration={1.4}/>}</strong> days since my recovery began</>,byId('creator-days'))}
 {createPortal(<Catalog/>,filters)}
 {createPortal(<Recovery pause={()=>show('pause')} color={color}/>,byId('progress'))}
 {prefs.dock&&<div className="tray">{quiet?<div className="still">{dock.map(d=><button key={d.label} aria-label={d.label} onClick={d.onClick}>{d.icon}</button>)}</div>:<Dock items={dock} baseItemSize={42} magnification={55} panelHeight={56} gap={6} tiles={false} bounce={false}/>}</div>}
 <dialog ref={dialog} aria-labelledby="panelTitle" onClose={()=>show('')} onClick={e=>{if(e.target===dialog.current)show('')}}><div className="panel" onClick={e=>{if((e.target as Element).closest('a'))show('')}}>
 <div className="row"><h2 id="panelTitle">{links.find(l=>l.href==='#'+modal)?.label}</h2><button aria-label="Close panel" onClick={()=>show('')}>×</button></div>
 {modal==='pause'&&<Pause/>}
 {modal==='search'&&<><input type="search" aria-label="Find a section" placeholder="Search sections and chapters" value={query} onChange={e=>search(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&hits.length)navigate(hits[0].href.slice(1))}}/>{hits.map(l=><button className="hit" key={l.href} onClick={()=>navigate(l.href.slice(1))}>{l.label} <span>→</span></button>)}{!hits.length&&<p>No matches. Try “vaping” or “support”.</p>}</>}
 {modal==='compare'&&<Compare/>}{modal==='quiz'&&<Quiz/>}
 {modal==='reader'&&<>{scenes.map((s,i)=><article key={i}><h3>{titles[i]}</h3><p>{s.querySelector('p')?.textContent}</p></article>)}<a href="#help">Get help →</a></>}
 {modal==='studio'&&<>
 <div className="swatches">{Object.entries(themes).map(([theme,c])=><button key={theme} aria-pressed={theme===prefs.theme} onClick={()=>change({theme,color:c})}><i style={{background:c}}/>{theme}</button>)}</div>
 <label>Custom accent<input type="color" value={color} onChange={e=>change({theme:'Custom',color:e.target.value})}/></label>
 <label>Background<select value={prefs.background} onChange={e=>change({background:e.target.value})}><option>Aurora</option><option>Threads</option><option>Still sunset</option></select></label>
 {['speed','density','scale'].map((k,i)=><label key={k}>{['Flow speed','Thread count','Reading size'][i]} · {prefs[k]}{i===2?'%':''}<input type="range" min={[1,12,100][i]} max={[12,90,145][i]} value={prefs[k]} onChange={e=>change({[k]:+e.target.value})}/></label>)}
 <label>Drug guide<select value={prefs.guide} onChange={e=>change({guide:e.target.value})}><option>Scroll</option><option>Chapters</option></select></label>
 <label>Low motion<input type="checkbox" disabled={reduce} checked={quiet} onChange={e=>change({quiet:e.target.checked,theme:prefs.theme==='Minimal'?'Custom':prefs.theme})}/></label>
 <label>Show quick dock<input type="checkbox" checked={prefs.dock} onChange={e=>change({dock:e.target.checked})}/></label>
 <button onClick={()=>update(defaults)}>Reset appearance</button></>}
 </div></dialog>
 </>
}
document.documentElement.classList.add('enhanced')
byId('navigation').replaceChildren()
byId('high').replaceChildren()
for(const id of ['after','story-quote','guide-end'])byId(id).replaceChildren()
createRoot(byId('floating')).render(<App/>)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./ath-worker.js').catch(()=>{})

document.querySelectorAll<HTMLElement>('.block .card').forEach(card=>{
 card.addEventListener('pointermove',e=>{
  if(document.documentElement.classList.contains('quiet')||e.pointerType!=='mouse')return
  const box=card.getBoundingClientRect()
  card.style.setProperty('--x',e.clientX-box.left+'px')
  card.style.setProperty('--y',e.clientY-box.top+'px')
 })
})
