import React,{useState,useEffect} from 'react'
import SpotlightCard from './bits/SpotlightCard'
type Tracker={name:string,start:string,cost:number,goal:number}
type Entry={date:string,mood:string,level:number,note:string}
type Data={trackers:Tracker[],entries:Entry[]}
const empty:Data={trackers:[],entries:[]}
const storageKey='ath-private-v1'
const day=86400000
const localDate=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
const enc=new TextEncoder()
const pack=(bytes:Uint8Array)=>Array.from(bytes).map(x=>x.toString(16).padStart(2,'0')).join('')
function unpack(hex:string){
 if(typeof hex!=='string'||!/^([0-9a-f]{2})+$/.test(hex))throw Error()
 return Uint8Array.from(hex.match(/../g)!,x=>parseInt(x,16))
}
async function derive(pass:string,salt:Uint8Array<ArrayBuffer>){
 const material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(data:Data,pass:string){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const key=await derive(pass,salt)
 const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(data)))
 return JSON.stringify({salt:pack(salt),iv:pack(iv),data:pack(new Uint8Array(bytes))})
}
async function read(raw:string,pass:string):Promise<Data>{
 const blob=JSON.parse(raw)
 const key=await derive(pass,unpack(blob.salt))
 const result=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unpack(blob.iv)},key,unpack(blob.data))))
 if(!Array.isArray(result.trackers)||!Array.isArray(result.entries))throw Error()
 return result
}
function download(text:string){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='ath-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function Calendar({entries}:{entries:Entry[]}){
 const [offset,move]=useState(0)
 const now=new Date(),month=new Date(now.getFullYear(),now.getMonth()+offset,1)
 const count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate()
 return <div className="calendar"><div className="row"><button aria-label="Previous month" onClick={()=>move(offset-1)}>←</button><b>{month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</b><button disabled={!offset} aria-label="Next month" onClick={()=>move(offset+1)}>→</button></div>
 <div className="month">{'SMTWTFS'.split('').map((c,i)=><small key={i}>{c}</small>)}
 {Array.from({length:count},(_,i)=>{
 const date=[month.getFullYear(),String(month.getMonth()+1).padStart(2,'0'),String(i+1).padStart(2,'0')].join('-')
 const checks=entries.filter(e=>e.date===date)
 return <span key={date} style={!i?{gridColumnStart:month.getDay()+1}:{}} data-checked={!!checks.length} aria-label={date+' '+checks.length+' check-ins'} title={checks.map(e=>e.mood).join(', ')}>{i+1}</span>
 })}</div><small>Highlighted dates have check-ins.</small></div>
}
function milestone(days:number){
 const paper=document.createElement('canvas')
 paper.width=1080;paper.height=1080
 const ctx=paper.getContext('2d')!
 const g=ctx.createLinearGradient(0,0,0,1080)
 g.addColorStop(0,'#0c0b18');g.addColorStop(0.6,'#893a48');g.addColorStop(1,'#161119')
 ctx.fillStyle=g;ctx.fillRect(0,0,1080,1080)
 const sun=ctx.createLinearGradient(0,230,0,670)
 sun.addColorStop(0,'#ffedca');sun.addColorStop(1,'#ff655c')
 ctx.fillStyle=sun;ctx.beginPath();ctx.arc(540,540,328,0,2*Math.PI);ctx.fill()
 for(let i=0;i<5;i++){
 ctx.fillStyle=['#623344','#462636','#301f2d','#201723','#110e18'][i]
 ctx.beginPath();ctx.moveTo(0,1080)
 for(let x=0;x<=1080;x++)ctx.lineTo(x,650+i*38+Math.sin(x/86+i)*38+Math.cos(x/29+i)*12+Math.sin(x/7)*4)
 ctx.lineTo(1080,1080);ctx.fill()
 }
 ctx.textAlign='center';ctx.fillStyle='#fff4ea';ctx.font='bold 34px system-ui';ctx.fillText('AFTER THE HIGH',540,110)
 ctx.fillStyle='#1a1019';ctx.font='900 186px system-ui';ctx.fillText(String(days),540,522,550)
 ctx.font='bold 44px system-ui';ctx.fillText(days===1?'DAY':'DAYS',540,593)
 ctx.fillStyle='#fff4ea';ctx.font='bold 46px system-ui';ctx.fillText('One day at a time.',540,958)
 const link=document.createElement('a');link.href=paper.toDataURL();link.download='milestone.png';link.click()
}

function Counter({t,remove}:{t:Tracker,remove:()=>void}){
 const [now,tick]=useState(Date.now())
 useEffect(()=>{const id=setInterval(()=>tick(Date.now()),1000);return()=>clearInterval(id)},[])
 const elapsed=Math.max(0,now-new Date(t.start+'T00:00').getTime()),days=Math.floor(elapsed/day)
 return <article className="clock"><div className="row"><b>{t.name}</b><button onClick={remove}>Remove</button></div>
 <strong>{days} {days===1?'day':'days'}</strong> {new Date(elapsed%day).toISOString().slice(11,19)}
 <progress max={t.goal} value={Math.min(t.goal,days)}/>
 <small>{days>=t.goal?'Goal reached!':(t.goal-days)+' days to goal'} · Since {t.start}</small>
 <p>Estimated savings {((elapsed/day)*t.cost).toLocaleString('en-US',{style:'currency',currency:'USD'})}</p>
 <div className="badges">{[1,7,30,90,180,365,t.goal].filter((v,i,a)=>v<=days&&a.indexOf(v)===i).sort((a,b)=>a-b).map(v=><span key={v}>✓ {v}d</span>)}</div><button onClick={()=>milestone(days)}>Download milestone · PNG</button></article>
}
export default function Recovery({pause,color}){
 const [data,set]=useState<Data>(empty),[dirty,mark]=useState(false)
 const [locked,lock]=useState(()=>{try{return !!localStorage.getItem(storageKey)}catch{return false}})
 const [pass,password]=useState(''),[msg,say]=useState(''),[busy,wait]=useState(false)
 const [level,rate]=useState(3),[expanded,expand]=useState(false)
 useEffect(()=>{if(!dirty)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn)},[dirty])
 function edit(next:Data){set(next);mark(true);say('')}
 async function action(mode:string,file?:File){
   if(busy)return
   if(pass.length<12){say('Enter a passphrase of at least 12 characters.');return}
   wait(true)
   try{
    if(mode==='unlock'||mode==='restore'){
      if(file&&file.size>30000000)throw Error()
      const next=await read(file?await file.text():localStorage.getItem(storageKey)!,pass)
      if(file&&!confirm('Replace the open session with this backup? Save afterwards to keep it here.'))return
      set(next);lock(false);mark(!!file);say(file?'Backup opened. Save to keep it on this browser.':'Unlocked.')
    }else{
      const raw=await seal(data,pass)
      if(mode==='backup'){download(raw);say('Encrypted backup downloaded.')}
      else{localStorage.setItem(storageKey,raw);mark(false);say('Saved on this browser and locked.');set(empty);lock(true);expand(false)}
    }
    password('')
   }catch{say('Could not complete that action. Check the passphrase, file and browser storage.')}
   finally{wait(false)}
 }
 const props={spotlightColor:color,className:'tile'}
 return <div className="dashboard">
 <div className="kicker">Personal workspace</div>
 <h2>My recovery<span>.</span></h2>
 <p>Every day counts. A setback doesn't erase the work you've done.</p>
 <div className="bento">
 <SpotlightCard {...props}><h3>{locked?'Your journal is locked':'Private session'}</h3>
 <p>{locked?'Enter your passphrase to resume.':'Changes stay in this tab until you save. Saving locks your trackers and check-ins on this browser. Keep the passphrase safe. It cannot be recovered.'}</p>
 <fieldset disabled={busy}>
 <input aria-label="Passphrase" type="password" autoComplete="off" value={pass} placeholder="Passphrase · 12+ characters" onChange={e=>password(e.target.value)}/>
 <div className="row"><button onClick={()=>action(locked?'unlock':'save')}>{locked?'Unlock':'Save & lock'}</button>
 {!locked&&<><button onClick={()=>action('backup')}>Export backup</button>
 <label className="import">Restore backup<input type="file" accept=".json" onChange={e=>{const f=e.target.files?.[0];if(f)action('restore',f);e.target.value=''}}/></label></>}
 <button onClick={()=>{if(confirm('Delete all personal trackers and check-ins from this browser and session?')){try{localStorage.removeItem(storageKey)}catch{say('Storage unavailable.');return}set(empty);lock(false);password('');mark(false);say('Cleared.');expand(false)}}}>Clear data</button></div>
 </fieldset>
 <div role="status">{busy?'Working…':msg}{dirty?' Unsaved changes.':''}</div>
 </SpotlightCard>
 <SpotlightCard {...props}><div className="orb"/><h3>Need a moment?</h3><p>Try a quiet minute or reach out to someone.</p><div className="row"><button onClick={pause}>Take a pause</button><a href="#help">Find support →</a></div></SpotlightCard>
 {!locked&&<fieldset className="editor" disabled={busy}>
 <SpotlightCard {...props}><h3>My trackers</h3>
 {data.trackers.map((t,i)=><Counter key={i} t={t} remove={()=>{if(confirm('Remove this tracker?'))edit({...data,trackers:data.trackers.filter((_,j)=>i!==j)})}}/>)}
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f);const name=String(d.get('name')).trim();if(!name)return;edit({...data,trackers:[...data.trackers,{name,start:String(d.get('start')),cost:Number(d.get('cost')),goal:Number(d.get('goal'))}]});f.reset()}}>
 <label>What are you tracking?<input name="name" required maxLength={48} placeholder="e.g. Nicotine-free"/></label>
 <label>Start date<input name="start" required type="date" min="1900-01-01" defaultValue={localDate()} max={localDate()}/></label>
 <div className="pair"><label>Daily spend ($)<input type="number" name="cost" min="0" max="100000" step=".01" defaultValue="0"/></label><label>Goal in days<input type="number" name="goal" required min="1" max="100000" defaultValue="30"/></label></div>
 <button>Add tracker</button></form></SpotlightCard>
 <SpotlightCard {...props}><h3>Daily check-in</h3>
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f);edit({...data,entries:[{date:localDate(),mood:String(d.get('mood')),level,note:String(d.get('note'))},...data.entries]});f.reset();rate(3)}}>
 <label>How are you feeling?<select name="mood">{['Steady','Hopeful','Happy','Tired','Anxious','Low','Overwhelmed'].map(m=><option key={m}>{m}</option>)}</select></label>
 <label>Craving intensity · {level}/10<input type="range" min="0" max="10" value={level} onChange={e=>rate(+e.target.value)}/></label>
 <label>Journal<textarea name="note" rows={4} maxLength={3000} placeholder="What helped? What felt difficult?"/></label>
 <button>Add check-in</button></form>
 {data.entries.length>0&&<><Calendar entries={data.entries}/><p>{data.entries.filter(e=>e.date>=new Date(Date.parse(localDate())-6*day).toISOString().slice(0,10)).length} check-ins in the last 7 days</p>
 {data.entries.slice(0,expanded?undefined:3).map((e,i)=><article key={i}><b>{e.date} · {e.mood} · {e.level}/10</b><p>{e.note}</p><button onClick={()=>{if(confirm('Remove this entry?'))edit({...data,entries:data.entries.filter((_,j)=>j!==i)})}}>Remove</button></article>)}
 {data.entries.length>3&&<button onClick={()=>expand(!expanded)}>{expanded?'Show fewer':'Full history'}</button>}</>}
 </SpotlightCard></fieldset>}
 </div></div>
}
