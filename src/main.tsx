import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import CardNav from './bits/CardNav'
import Dock from './bits/Dock'
import Threads from './bits/Threads'

import GradientText from './bits/GradientText'
import Recovery from './Recovery'
import './style.css'

const byId=(id:string)=>document.getElementById(id)!
const scenes=Array.from(document.querySelectorAll<HTMLElement>('.scene'))
const titles=scenes.map(el=>el.querySelector('h2')!.textContent!)
const groups=[
 ['Explore','Home','Story guide','My story','Music','Memorial'],
 ['Learn','Substance index','Vaping','Nicotine quit tools','FAQ','Extension'],
 ['Recovery','My recovery','Take a pause','Programs','Find support','Share'],
 ['Tools','Search','Theme studio','Reading mode']
]
const targets=['home','journey','my-story','music','memorial','all-drugs','vaping','quit-tools','faq','extension','progress','pause','programs','help','share','search','studio','reader']
let i=0
const items=groups.map(([label,...links],j)=>({label,bgColor:['#40242d','#252638','#183531','#272629'][j],textColor:'#fff',links:links.map(label=>({label,href:'#'+targets[i++]}))}))
const links=items.flatMap(g=>g.links)
const icons={
 home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 progress:'M3 4v16h18M6 14l5-5 4 3 6-8',
 pause:'M8 7a4 4 0 1 1 4 4H2m2 4h13a4 4 0 1 0-4-4M7 19h5',
 studio:'M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
}
function Icon({name}){return <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>}
const themes={Crimson:'#ff7569',Midnight:'#a7b8ff','After Hours':'#bd92ff',Recovery:'#6be3ce','Withered Rose':'#e989a1','Fallen Angel':'#e3e7eb','Rainy Night':'#86baff','New Beginning':'#ffb164',VHS:'#fd85de',Galaxy:'#908fff',Minimal:'#e8e6dc'}
const defaults={theme:'Crimson',color:themes.Crimson,quiet:false,background:'Threads',scale:100,speed:6,density:50,dock:true}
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
function App(){
 const [prefs,update]=useState(readPrefs),[reduce,setReduce]=useState(motion.matches)
 const [modal,show]=useState(''),[query,search]=useState(''),[chapter,go]=useState(0),[menu,open]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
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
   if(['pause','studio','search','reader'].includes(target)){show(target);return}
   show('')
   if(target.startsWith('chapter-')){go(Number(target.slice(8)));target='journey'}
   location.hash=target
   byId(target)?.scrollIntoView()
 }
 const hits=[...links.filter(l=>l.href!=='#search'),...titles.map((label,i)=>({label,href:'#chapter-'+i}))].filter(l=>l.label.toLowerCase().includes(query.toLowerCase()))
 const tools=['home','search','progress','pause','studio']
 const dock=tools.map(name=>({label:links.find(l=>l.href==='#'+name)!.label,icon:<Icon name={name}/>,onClick:()=>navigate(name)}))
 return <>
 {createPortal(<div className="top">
 <CardNav key={String(quiet)} lowMotion={quiet} logo={<strong onClick={()=>open(false)} className="brand">AFTER THE HIGH<span>.</span></strong>} logoAlt="After the High • Home" logoHref="#home" items={items} maxWidth={1350} open={menu} onOpenChange={open} intro={false} menuLabel={true} cta={{label:'Search',onClick:()=>navigate('search')}} onLinkClick={(l,g,e)=>{e.preventDefault();navigate(l.href.slice(1))}} accentColor={color}/>
 <a className="helpNow" href="#help" onClick={()=>open(false)}>Get help</a></div>,byId('navigation'))}
 {createPortal(quiet?'THE HIGH':<GradientText colors={[color,'#ffe2c7',color]} scale={2} animationSpeed={11}>THE HIGH</GradientText>,byId('high'))}
 {createPortal(!quiet&&prefs.background==='Threads'?<Threads color={color} accentColor="#ffd9bd" lineCount={prefs.density} angle={-8} speed={prefs.speed/10} enableMouseInteraction amplitude={1.15} opacity={.85}/>:null,byId('threads'))}
 {createPortal(<div className="selector row"><span className="kicker">Guide · {chapter+1} / {titles.length}</span><select aria-label="Choose chapter" value={chapter} onChange={e=>go(+e.target.value)}>{titles.map((t,i)=><option key={i} value={i}>{t}</option>)}</select>
 <button aria-label="Previous chapter" onClick={()=>go((chapter+titles.length-1)%titles.length)}>←</button><button aria-label="Next chapter" onClick={()=>go((chapter+1)%titles.length)}>→</button><button onClick={()=>show('reader')}>Read all</button></div>,byId('chapters'))}
 {createPortal(<Catalog/>,filters)}
 {createPortal(<Recovery pause={()=>show('pause')} color={color}/>,byId('progress'))}
 {prefs.dock&&<div className="tray">{quiet?<div className="still">{dock.map(d=><button key={d.label} aria-label={d.label} onClick={d.onClick}>{d.icon}</button>)}</div>:<Dock items={dock} baseItemSize={42} magnification={55} panelHeight={56} gap={6} tiles={false} bounce={false}/>}</div>}
 <dialog ref={dialog} aria-labelledby="panelTitle" onClose={()=>show('')} onClick={e=>{if(e.target===dialog.current)show('')}}><div className="panel" onClick={e=>{if((e.target as Element).closest('a'))show('')}}>
 <div className="row"><h2 id="panelTitle">{links.find(l=>l.href==='#'+modal)?.label}</h2><button aria-label="Close panel" onClick={()=>show('')}>×</button></div>
 {modal==='pause'&&<Pause/>}
 {modal==='search'&&<><input type="search" aria-label="Find a section" placeholder="Search sections and chapters" value={query} onChange={e=>search(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&hits.length)navigate(hits[0].href.slice(1))}}/>{hits.map(l=><button className="hit" key={l.href} onClick={()=>navigate(l.href.slice(1))}>{l.label} <span>→</span></button>)}{!hits.length&&<p>No matches. Try “vaping” or “support”.</p>}</>}
 {modal==='reader'&&<>{scenes.map((s,i)=><article key={i}><h3>{titles[i]}</h3><p>{s.querySelector('p')?.textContent}</p></article>)}<a href="#help">Get help →</a></>}
 {modal==='studio'&&<>
 <div className="swatches">{Object.entries(themes).map(([theme,c])=><button key={theme} aria-pressed={theme===prefs.theme} onClick={()=>change({theme,color:c})}><i style={{background:c}}/>{theme}</button>)}</div>
 <label>Custom accent<input type="color" value={color} onChange={e=>change({theme:'Custom',color:e.target.value})}/></label>
 <label>Background<select value={prefs.background} onChange={e=>change({background:e.target.value})}><option>Threads</option><option>Still sunset</option></select></label>
 {['speed','density','scale'].map((k,i)=><label key={k}>{['Flow speed','Thread count','Reading size'][i]} · {prefs[k]}{i===2?'%':''}<input type="range" min={[1,12,100][i]} max={[12,90,145][i]} value={prefs[k]} onChange={e=>change({[k]:+e.target.value})}/></label>)}
 <label>Low motion<input type="checkbox" disabled={reduce} checked={quiet} onChange={e=>change({quiet:e.target.checked,theme:prefs.theme==='Minimal'?'Custom':prefs.theme})}/></label>
 <label>Show quick dock<input type="checkbox" checked={prefs.dock} onChange={e=>change({dock:e.target.checked})}/></label>
 <button onClick={()=>update(defaults)}>Reset appearance</button></>}
 </div></dialog>
 </>
}
document.documentElement.classList.add('enhanced')
byId('navigation').replaceChildren()
byId('high').replaceChildren()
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
