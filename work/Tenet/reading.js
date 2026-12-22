"use strict"
const reader=$('#reader')
const libraryOfIdeas=Object.entries(collection).flatMap(([key,author])=>author.lessons.map(([title,principle,note],i)=>({
 id:key+'-'+i,key,title,principle,note,person:author.person,source:author.source
})))
const byIdea=new Map(libraryOfIdeas.map(c=>[c.id,c]))
let reading=null
function sourceLine(card){
 if(!card)return ''
 return `<button class="sourceLine" data-act="source:${card.key}" title="Open source in browser"><span>Inspired by <b>${esc(card.person)}</b> · ${esc(card.source)}</span>${icon('external',14)}</button>`
}
function sampleThree(pool,group,preferred=()=>false){
 const picks=[],used=new Set()
 while(picks.length<3&&pool.length){
  const fresh=pool.filter(x=>!used.has(group(x)))
  const options=fresh.length?fresh:pool
  const favorites=options.filter(preferred)
  const choices=favorites.length?favorites:options
  const next=choices[Math.floor(Math.random()*choices.length)]
  picks.push(next);used.add(group(next));pool=pool.filter(l=>l!==next)
 }
 return picks
}
function dailySet(refresh=false){
 const day=today(),prev=db.dailySet
 const eligible=active().filter(l=>l!==writing?.record&&!l.sample&&!blank(l)&&(l.principle.trim()||noteText(l).trim()||!l.title.trim().endsWith('?')))
 const previous=Array.isArray(prev?.ids)?prev.ids:[]
 const kept=!refresh&&prev?.day===day?previous.map(id=>eligible.find(l=>l.id===id)).filter(Boolean).slice(0,3):[]
 if(kept.length===3||kept.length===eligible.length)return kept
 const pool=eligible.filter(l=>!previous.includes(l.id))
 const picks=sampleThree(pool,l=>l.category)
 const result=kept.concat(picks).slice(0,3)
 if(result.length<3){
  const extras=eligible.filter(l=>!result.includes(l))
  result.push(...sampleThree(extras,l=>l.category).slice(0,3-result.length))
 }
 if(refresh&&result.length>1&&result[0]?.id===previous[0])result.push(result.shift())
 db.dailySet={day,ids:result.map(l=>l.id)}
 save()
 return result
}
function exploreSet(avoid=[]){
 const owned=new Set(active().map(l=>l.inspiration))
 const eligible=libraryOfIdeas.filter(c=>!owned.has(c.id))
 const history=Array.isArray(db.seenIdeas)?db.seenIdeas:[]
 const seen=new Set(history)
 let pool=eligible.filter(c=>!seen.has(c.id))
 const first=!history.length
 const fresh=pool.filter(c=>!avoid.includes(c.id))
 const chosen=sampleThree(fresh,c=>c.key,c=>first&&['obama','buffett','dalio','carnegie','kahneman'].includes(c.key))
 if(chosen.length<3){
  const retired=eligible.filter(c=>seen.has(c.id)&&!avoid.includes(c.id))
  const extra=sampleThree(retired,c=>c.key).slice(0,3-chosen.length)
  if(extra.length)db.seenIdeas=history.filter(id=>avoid.includes(id))
  chosen.push(...extra)
 }
 if(chosen.length<3)chosen.push(...sampleThree(eligible.filter(c=>!chosen.includes(c)),c=>c.key).slice(0,3-chosen.length))
 return chosen
}
function openReading(mode){
 finishLanding()
 if(!reading){
  hideMenu()
  const origin=document.activeElement
  reading={origin}
  for(const el of $$('#home,#libraryTop,body > main,#library,#map,#keyBar,#diary'))el.inert=true
  reader.hidden=false
  $('#toast').hidden=true
 }
 reading={origin:reading.origin,mode,items:mode==='daily'?dailySet():exploreSet(),index:0}
 renderReading()
}
function refreshReading(){
 if(!reading||reading.editing)return
 const old=(reading.quick?.items||reading.items).map(x=>x.id)
 const items=reading.mode==='daily'?dailySet(true):exploreSet(old)
 if(!reading.catalog&&items.length===1&&items[0].id===old[0])return
 reading={mode:reading.mode,origin:reading.origin,index:0,items}
 renderReading()
}
function exitReading(toHome=false){
 const old=reading
 reading=null
 const retire=()=>{reader.hidden=true;reader.innerHTML=''}
 for(const el of $$('#home,#libraryTop,body > main,#library,#map,#keyBar,#diary'))el.inert=false
 if(toHome&&view!==HOME)return go(HOME)
 if(view===HOME&&startLanding(retire))return
 retire()
 if(view===HOME)return homeFocus()
 const origin=old.origin?.isConnected?old.origin:actionElement(old.origin?.dataset.act)
 if(origin&&origin!==document.body)origin.focus({preventScroll:true})
 else mainFocus()
}
function readButton(act,title,key,cls=''){
 return `<button data-act="${act}" class="${cls}">${esc(title)}${key?'<kbd>'+esc(key)+'</kbd>':''}</button>`
}
function renderReading(){
 if(reading.catalog?.open)return showCatalog()
 const {mode,items,index,editing,catalog}=reading
 const daily=mode==='daily',l=items[index],last=index===items.length-1
 const modeName=daily?'Daily lessons':'Explore new lessons'
 reader.dataset.mode=mode
 reader.setAttribute('aria-label',modeName)
 const tab=(v,name,ic,k)=>`<button data-act="${v}" aria-pressed="${v===mode}" ${editing?'disabled':''}>${icon(ic,17)}${name}${editing?'':'<kbd>'+k+'</kbd>'}</button>`
 const header=`<div class="readHead">${editing||!l?'':readButton('refreshRead',catalog?'Random three':'Refresh','R','refreshRead')}<div>${tab('daily','Daily lessons','calendar','1')}${tab('explore','Explore new lessons','compass','2')}</div>${readButton(editing?'cancelEdit':catalog?'catalogBack':'endRead',editing?'Cancel':catalog?'Back to list':view===HOME?'Home':'Close','esc','closeRead')}</div>`+(!daily&&!editing?exploreLinks():'')
 if(!l){
  reader.innerHTML=header+`<div class="readContent"><h2>${daily?'Your daily selection starts here':'You’ve adopted every idea'}</h2><p>${daily?'Write a lesson or adopt one from Explore. Your reminders will appear here.':'Return to your library to revisit them.'}</p>${readButton(daily?'explore':'endRead',daily?'Explore new lessons':'Done','','primary')}</div>`
  reader.focus();return
 }
 const adopted=!daily&&active().find(x=>x.inspiration===l.id)
 if(!daily&&!editing){
  if(!Array.isArray(db.seenIdeas))db.seenIdeas=[]
  if(!db.seenIdeas.includes(l.id)){db.seenIdeas.push(l.id);save()}
 }
 const marks=catalog?'':items.map((_,i)=>`<i class="${i===index?'here':''}"></i>`).join('')
 const info=daily?new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}):catalog?.person?l.person:'From the collection'
 const meta=`<div class="readOver">${esc(info)} <span>·</span> ${index+1} of ${items.length}</div><div class="readMarks">${marks}</div>`
 let center,foot=''
 if(editing){
  center=`<div class="readOver">Make it yours</div><label>Lesson title<textarea id="ownTitle" rows="1">${esc(l.title)}</textarea></label><label>Principle<textarea id="ownPrinciple" rows="2">${esc(l.principle)}</textarea></label><label>Notes<textarea id="ownNote" rows="2">${esc(l.note)}</textarea></label>${sourceLine(l)}<p class="editNote">${connected?'On save, Luna will receive this lesson for automatic filing.':'Saved in All lessons. You can choose a category later with ⇧⌘M.'}</p>`
  foot=readButton('cancelEdit','Cancel','esc')+readButton('adopt','Adopt lesson','⌘↵','primary')
 }else{
  const title=l.title.trim()||'Untitled lesson'
  const note=daily?noteText(l).trim()||(!l.noteIncluded?byIdea.get(l.inspiration)?.note:'')||'':l.note
  const text=l.principle.trim()||note
  const lengthy=daily&&text.length>290
  const body=lengthy&&!reading.notes?text.slice(0,272).replace(/\s+\S*$/,'')+'…':text
  const source=daily?byIdea.get(l.inspiration):l
  center=meta+`<h2>${esc(title)}</h2>`+(body?'<p>'+esc(body)+'</p>':'')+sourceLine(source)
  if(lengthy||l.principle.trim()&&note){
   center+=readButton('moreRead',reading.notes?'Show less':!daily||lengthy?'Read more':'Read notes','N','readNotes')+(reading.notes&&note&&l.principle.trim()?'<div class="readExtra">'+esc(note)+'</div>':'')
  }
  if(!daily&&adopted){
   const canUndo=past.at(-1)?.label==='Adopt lesson'&&past.at(-1).ids.has(adopted.id)
   center+='<div class="adopted">'+icon('check',15)+' In your library'+(canUndo?readButton('undo','Undo','Z'):'')+'</div>'
  }
  if(index)foot+=readButton('readBack','Back','←','quiet')
  if(!daily&&!adopted)foot+=readButton('editIdea','Personalize','E')+readButton('adopt','Adopt','A','primary')
  foot+=readButton('readNext',last?(catalog?'Back to list':'Finish'):daily||catalog||adopted?'Next':'Pass',last?'↵':'→',daily||adopted?'primary':'quiet')
 }
 reader.innerHTML=header+`<div class="readScroll"><div class="readContent ${editing?'readEdit':''}" aria-live="polite">${center}</div></div><div class="readFoot">${foot}</div>`
 reader.focus({preventScroll:true})
 if(editing){
  for(const t of $$('#reader textarea')){fit(t);t.oninput=()=>fit(t)}
  $('#ownTitle').focus();$('#ownTitle').select()
 }
}
function adoptIdea(){
 const card=reading.items[reading.index]
 if(reading.mode!=='explore'||!card||active().some(x=>x.inspiration===card.id))return
 const title=($('#ownTitle')?.value??card.title).trim()
 const principle=($('#ownPrinciple')?.value??card.principle).trim()
 if(!title){const field=$('#ownTitle');if(field){field.placeholder='Enter a lesson title';field.focus()}return}
 const note=($('#ownNote')?.value??card.note).trim()
 const l={id:uid(),title,principle,inspiration:card.id,noteIncluded:true,category:'none',sections:[{heading:null,text:note}],date:today(),updated:Date.now(),star:false,deleted:0,sample:false}
 recordEdit('Adopt lesson',()=>{db.lessons.unshift(l);save()})
 queueGrouping(l)
 sidebar()
 if(view==='map'){drawMap(true);if(connected)loadAI(++requestNo)}
 else if(view===HOME||view===DIARY)status()
 else if(!current())render()
 else list()
 reading.editing=false
 renderReading()
}
function readAction(act,key){
 if(act==='source')return send('readingSource',{key})
 if(!reading)return
 if(act==='cancelEdit'){reading.editing=false;renderReading();return}
 if(act==='adopt')return adoptIdea()
 if(reading.editing)return
 if(act==='daily'||act==='explore'){
  if(reading.mode!==act)openReading(act)
  return
 }
 if(act==='refreshRead')return refreshReading()
 if(act==='catalogBack')return catalogBack()
 if(act==='ideaRow')return chooseIdea(Number(key))
 if(reading.catalog?.open)return
 if(act==='endRead')return exitReading()
 if(act==='readNext'||act==='nextLesson'){
  if(reading.index+1>=reading.items.length)return reading.catalog?catalogBack():exitReading()
  reading.index++;reading.notes=false
 }else if(act==='readBack'||act==='previousLesson'){
  if(!reading.index)return
  reading.index--;reading.notes=false
 }else if(act==='moreRead')reading.notes=!reading.notes
 else if(act==='editIdea'&&reading.mode==='explore'&&$('#reader [data-act="editIdea"]'))reading.editing=true
 else return
 renderReading()
}
function readingKeys(e){
 if(reading.catalog?.open)return catalogKeys(e)
 const k=e.key
 if(reading.mode==='explore'&&!reading.editing&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(k==='b'||k==='p')){
  e.preventDefault();openCatalog(k==='b'?'all':'people');return
 }
 if(e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&k.toLowerCase()==='r'){
  e.preventDefault();if(!e.repeat)refreshReading();return
 }
 if(k==='Tab'){e.preventDefault();cycle(controls(reader),document.activeElement,e.shiftKey?-1:1);return}
 if(k==='Escape'){e.preventDefault();readAction(reading.editing?'cancelEdit':reading.catalog?'catalogBack':'endRead');return}
 if(reading.editing&&e.metaKey&&k==='Enter'){e.preventDefault();readAction('adopt');return}
 if(e.metaKey||e.altKey||e.ctrlKey||e.target.matches('textarea'))return
 if(e.target.matches('button')&&(k==='Enter'||k===' ')){e.preventDefault();if(!e.repeat)e.target.click();return}
 const act=({ArrowLeft:'readBack',ArrowRight:'readNext',Enter:'readNext',' ':'readNext',a:'adopt',e:'editIdea',n:'moreRead'})[k]
 if(act){e.preventDefault();if(!e.repeat)readAction(act)}
 else if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(k)){
  e.preventDefault();$('.readScroll')?.scrollBy(0,(k.startsWith('Page')?290:65)*(k.endsWith('Up')?-1:1))
 }
}
