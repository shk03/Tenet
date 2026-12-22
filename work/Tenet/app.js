"use strict"
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
// A guide frame has its own JavaScript state and no native storage or network bridge.
const practice=window!==window.top
const send=(action,extra={})=>practice?practiceMessage(action,extra):window.webkit.messageHandlers.tenet.postMessage({action,...extra})
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const uid=()=>crypto.randomUUID()
const paths={
 diary:'M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM3 18q0-3 3-3h13M8 3v12M12 7h4M12 10h3',
 external:'M14 4h6v6M20 4 9 15M10 5H5v14h14v-5',
 up:'m6 15 6-6 6 6',
 back:'M20 12H4m7-7-7 7 7 7', keys:'M2 5h20v14H2zM6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8',
 map:'M6 4v16M6 12h6m0-7v14m0-14h5m-5 14h5M3 9h6v6H3zM17 3h5v4h-5zM17 17h5v4h-5z',
 spark:'m10 4 2.4 6.6L19 13l-6.6 2.4L10 22l-2.4-6.6L1 13l6.6-2.4ZM19 2v6m-3-3h6',
 minus:'M5 12h14',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.1',
 inbox:'M3 13 6 4h12l3 9v7H3ZM3 13h5l2 3h4l2-3h5',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 star:'m12 2 3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0m-6-4-2.6 5.4L8 16l2.6-5.4Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 plus:'M5 12h14M12 5v14', x:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5L20 6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 sort:'M8 4v16l-4-4M16 20V4l4 4', down:'m6 9 6 6 6-6',
 trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
 settings:'m9 4 1-2h4l1 2 2 1 2-.2 2 3-1 2.2v4l1 2.2-2 3-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3L4 14v-4L3 7.8l2-3 2 .2ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 work:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM9 7V4q0-1 1-1h4q1 0 1 1v3M7 7v14M17 7v14',
 heart:'M12 21 3.7 12.5c-5.6-6.1 3-13.6 8.3-7 5.3-6.6 13.9.9 8.3 7Z',
 activity:'M2 12h5l3-9 4 18 3-9h5',leaf:'M20 3C18 6 2 2 4 15c1 7 12 7 15 0 1-3 1-7 1-12ZM3 22l12-12',
 money:'M3 7v12q0 2 2 2h16V8H5a2 2 0 1 1 0-4h14v4m2 4h-5v5h5',
 bulb:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 22h4',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 3q7 4 0 8m1 3q5 1 5 7',
 home:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1',
 flag:'M5 22V4c5-5 10 5 16 0v11c-6 5-11-5-16 0',
 mountain:'m2 20 8-16 5 10 3-6 5 12ZM7 10l3 2 3-2',
 folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 3v4m8-4v4M3 10h18',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',shrink:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 lines:'M4 5h16M4 10h12M4 15h16M4 20h9',arrow:'M3 12h18m-7-7 7 7-7 7',
 edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',copy:'M9 9h12v12H9zM15 6V3H3v12h3',
 saved:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
 restore:'M3 10a9 9 0 1 1 1 7M3 4v6h6',
 export:'M12 16V3m-5 5 5-5 5 5M3 14v7h18v-7',import:'M12 3v13m-5-5 5 5 5-5M3 14v7h18v-7',
 shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3'
}
function icon(name,size=18,solid=false){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='more'?3.6:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}
$$('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon))
const colors=['#487656','#526fa4','#b65a59','#97703b','#8064a1','#328081','#bc6d38','#73787c']
const symbols='leaf work heart activity compass money bulb people sun home target flag mountain book star folder'.split(' ')
const general={id:'none',name:'No category',color:7,symbol:'folder'}
function today(date=new Date()){
 return [String(date.getFullYear()).padStart(4,'0'),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
function fresh(){
 const categories=['Personal growth','Work','Relationships','Health','Decisions','Money'].map((name,i)=>({name,id:uid(),color:[0,1,2,5,4,3][i],symbol:symbols[i]}))
 const lessons=[
 [1,'Protect your best hours','Give the clearest part of your day to the work that matters most.','I spent the first two hours of every morning answering messages. By the time I opened the proposal, I’d used up my best thinking on things that could have waited.','Block the first 90 minutes for one important task. Leave the inbox closed until the block ends.',true],
 [2,'Ask before giving advice','Find out whether someone wants a solution or a listening ear.','A friend told me about a difficult week. I jumped in with a plan, and they went quiet.','Ask, “Would you like to talk it through, or brainstorm together?”',false],
 [0,'Make the first step smaller','When a good habit stalls, shrink the commitment until starting feels easy.','A blank journal page felt like another assignment. One sentence before bed was easy to keep up.','Set a minimum I can manage even on a bad day.',true],
 [4,'Test a reversible decision','If you can easily undo a choice, try it on a small scale and set a date to review it.','We debated a meeting schedule for longer than a trial would have taken.','Suggest a two-week experiment and agree on what would make it worth keeping.',false],
 [3,'Treat rest as part of the plan','Build recovery into the week while there’s still room on the calendar.','After five late nights I had a free Saturday and no energy to enjoy it.','Protect one quiet evening before accepting another invitation.',false],
 [5,'Wait out the first impulse','Give unplanned purchases a day to lose their urgency.','I left a new camera in my cart overnight. The next morning I remembered that what I really wanted was time outside.','Write down the experience I’m hoping to buy and try a simpler way to get it.',false]
 ].map(([i,title,principle,story,next,star],n)=>{
  let d=new Date();d.setDate(d.getDate()-[0,2,5,8,11,14][n])
  const heading=['My morning routine','A better question','The smallest commitment','A two-week trial','A quiet evening','Before I buy'][n]
  return {id:uid(),category:categories[i].id,title,principle,sections:[{heading:null,text:story},{heading,text:next}],star,date:today(d),updated:+d,deleted:0,sample:true}
 })
 return {version:3,categories,lessons,diary:[],sort:'updated',selected:lessons[0].id}
}
function valid(d){
 if(!d||d.version!==3||!Array.isArray(d.lessons)||!Array.isArray(d.categories)||!['updated','date','title'].includes(d.sort))return false
 let ids=new Set(['none','all','stars','trash','map'])
 const unique=id=>typeof id==='string'&&/^[a-zA-Z0-9-]{1,80}$/.test(id)&&!ids.has(id)&&ids.add(id)
 if(!d.categories.every(c=>c&&unique(c.id)&&typeof c.name==='string'&&c.name.trim()&&Number.isInteger(c.color)&&colors[c.color]&&symbols.includes(c.symbol)))return false
 if(d.diary!==undefined&&(!Array.isArray(d.diary)||!d.diary.every(r=>r&&unique(r.id)&&typeof r.text==='string'&&validDiaryDate(r.date)&&['created','updated','deleted'].every(k=>Number.isFinite(r[k])&&Number.isFinite(+new Date(r[k]))))))return false
 const cats=new Set(d.categories.map(c=>c.id).concat('none'))
 if(d.quick!=null&&(!cats.has(d.quick.category)||typeof d.quick.title!=='string'||typeof d.quick.principle!=='string'||typeof d.quick.star!=='boolean'))return false
 return d.lessons.every(l=>l&&unique(l.id)&&cats.has(l.category)&&Array.isArray(l.sections)&&l.sections.length>0&&l.sections.every(s=>s&&(s.heading===null||typeof s.heading==='string')&&typeof s.text==='string')&&['title','principle','date'].every(k=>typeof l[k]==='string')&&/^\d{4}-\d\d-\d\d$/.test(l.date)&&Number.isFinite(Date.parse(l.date))&&Number.isFinite(l.updated)&&Number.isFinite(l.deleted)&&typeof l.star==='boolean'&&typeof l.sample==='boolean')
}
const HOME='@home',DIARY='@diary'
let db,view=HOME,revision=0,problem='',saving=false,toastTimer,restorePending=null
const search=$('#search'), menu=$('#menu'), dialog=$('dialog')
const categories=()=>[...db.categories,general]
const category=id=>categories().find(c=>c.id===id)||general
const current=()=>view===HOME||view===DIARY||batch?null:writing?.record||db.lessons.find(l=>l.id===db.selected)
const active=()=>db.lessons.filter(l=>!l.deleted)
const theme=c=>`--accent:${colors[c.color]};--wash:${colors[c.color]}18`
const iconBtn=(cmd,symbol,title,extra='')=>`<button class="icon ${extra}" data-act="${cmd}" title="${title}" aria-label="${title}">${icon(symbol,19,extra==='star')}</button>`
const button=(act,text,ic='',cls='')=>`<button data-act="${act}" class="${cls}">${ic?icon(ic,17):''}${esc(text)}</button>`
const option=(act,name,ic='',cls='')=>button(act,name,ic,'option '+cls)
const short=(day,year=false)=>new Date(day+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:year||day.slice(0,4)!==today().slice(0,4)?'numeric':undefined})
const blank=l=>l&&!lessonText(l).trim()
let pending
function flush(){
 if(pending){clearTimeout(pending);pending=null;send('save',{revision,data:JSON.stringify(db)})}
}
function save(replace=false){
 if(writing&&!replace)syncPage()
 saving=true;revision++
 if(pending)clearTimeout(pending)
 if(replace){pending=null;send('save',{revision,data:JSON.stringify(db),replace:true})}
 else pending=setTimeout(flush,150)
 status()
}
function finish(){
 leavePage()
 flush();send('quit')
}
function receive(event,v){
 if(event==='cloudInitial'||event==='cloudState')return cloudState(v,event==='cloudInitial')
 if(event==='cloudReply')return cloudReply(v)
 if(event==='load'){
  try{db=readLibrary(v===null?fresh():JSON.parse(v))}catch{broken();return}
  clearHistory();pageDesign()
  render()
  if(v===null){save();flush()}
  send('ready')
  if(v===null&&!practice)openTour()
 }else if(event==='saved'){
  if(v.revision!==revision)return
  saving=false;problem=v.error
  if(restorePending){
   if(problem)db=restorePending
   else {clearHistory();pageDesign();toast('Backup restored')}
   restorePending=null;document.body.inert=false;go('all')
  }
  status()
 }else if(event==='notice')toast(v)
 else if(event==='error')notice('Couldn’t complete that',v)
 else if(event==='broken')broken(v)
 else if(event==='import'){
  let data
  try{data=readLibrary(JSON.parse(v))}catch{return notice('Invalid backup','Choose a Tenet JSON backup. Your library has not been changed.')}
  confirmAction('Restore backup?',`Replace this library with ${data.lessons.length} lessons and ${data.diary.length} diary ${data.diary.length===1?'entry':'entries'} (including Trash) and ${data.categories.length} categories? A snapshot of the current library will be kept in the data folder.`,'Restore',()=>{
   if(job&&!job.test)stopJob();endBatch();leavePage(false);flush();data.lessons.forEach(l=>delete l.autoPending);restorePending=db;db=data;document.body.inert=true;save(true)
  })
 }
}
function broken(message='The library file could not be read.'){
 document.body.classList.remove('atHome')
 document.body.innerHTML=`<div class="empty" style="grid-column:1/-1"><h2>Couldn’t open your library</h2><p>${esc(message)}<br>Your files are unchanged. Move Library.json aside and reopen Tenet to restore a backup from Settings.</p>${button('folder','Show data folder','folder','primary')}</div>`
}
function toast(text,undo){
 clearTimeout(toastTimer)
 let t=$('#toast');t.hidden=false;t.textContent=text
 if(undo){let b=document.createElement('button');b.textContent='Undo (⌘Z)';b.onclick=()=>runHistory('undo',true);t.append(b)}
 toastTimer=setTimeout(()=>{const focused=t.contains(document.activeElement);t.hidden=true;if(focused&&!dialog.open)mainFocus()},undo?8000:2400)
}
function status(){
 if($('#homeError'))$('#homeError').hidden=!problem
 let previous=document.activeElement.closest('footer button')?.dataset.act
 let l=current()
 let words=(l?lessonText(l):view===DIARY?diaryEntry?.text||'':'').trim().split(/\s+/).filter(Boolean).length
 updateHints()
 $('footer').innerHTML=(l||view===DIARY?`<span class="wordCount">${words} word${words===1?'':'s'}</span>`+(l?.sample?button('samples','Starter lesson','book'):''):'')+button('status',practice?'Practice only':problem?'Save failed · Retry':saving?'Saving…':'Saved locally',problem?'restore':saving?'':'saved',problem?'error':'')
 if(previous)focusOn($('footer [data-act="'+previous+'"]'))
}
function visible(){
 let q=search.value.toLowerCase().trim().split(/\s+/)
 const rows=db.lessons.filter(l=>{
  if(view==='trash'?!l.deleted:l.deleted)return false
  if(view==='stars'?!l.star:!['all','stars','trash'].includes(view)&&l.category!==view)return false
  let text=[lessonText(l),category(l.category).name].join(' ').toLowerCase()
  return q.every(term=>text.includes(term))
 }).sort((a,b)=>view==='trash'?b.deleted-a.deleted:db.sort==='title'?a.title.localeCompare(b.title):db.sort==='date'?b.date.localeCompare(a.date)||b.updated-a.updated:b.updated-a.updated)
 // Show a new empty row immediately without writing an empty lesson to disk.
 if(writing&&blank(writing.record))rows.unshift(writing.record)
 return rows
}
// The lesson list and its filters are a search surface, independent of draft state.
let lessonPanel=false,lessonBeforeSearch=''
function closeLessonSearch(id=db.selected){
 if(!lessonPanel)return
 go('all',id||lessonBeforeSearch)
 mainFocus()
}
const categoryQuery=$('#categoryQuery'),categoryPanel=$('#lessonCategories')
const hasCategory=()=>!['all','stars','trash'].includes(view)
function sidebar(){
 $('#draftHint').hidden=view===DIARY||!db.quick
 if(!lessonPanel)return
 const tab=view==='stars'||view==='trash'?view:'showAll'
 for(const b of $$('#lessonTabs button:not(.icon)'))b.setAttribute('aria-pressed',b.dataset.act===tab)
 $('#categoryFilter').hidden=tab!=='showAll'
 const chip=$('#appliedCategory')
 chip.hidden=!hasCategory()||!categoryPanel.hidden
 if(hasCategory()){
  const c=category(view)
  chip.innerHTML=`<button data-act="categories" title="Change category filter (⌘G)" style="${theme(c)}">${icon(c.symbol,15)}<span class="trim">${esc(c.name)}</span>${icon('down',13)}</button>${iconBtn('filterCategory:all','x','Clear category filter')}`
 }
 search.placeholder=hasCategory()?'Search in category':view==='trash'?'Search Trash':view==='stars'?'Search starred':'Search lessons'
}
function filterCategories(){
 const q=categoryQuery.value.trim().toLowerCase()
 const counts=new Map()
 for(const l of active())counts.set(l.category,(counts.get(l.category)||0)+1)
 const items=categories().filter(c=>c.name.toLowerCase().includes(q))
 const preferred=items.find(c=>q?c.name.toLowerCase()===q:c.id===view)||items[0]
 $('#cats').innerHTML=items.map((c,index)=>`<div class="filterRow">
  <button id="categoryChoice${index}" data-act="filterCategory:${c.id}" class="${c===preferred?'picked':''}" aria-pressed="${view===c.id}" style="${theme(c)}"><i>${icon(c.symbol,16)}</i><span class="trim">${esc(c.name)}</span><small>${counts.get(c.id)||0}</small></button>
  ${c===general?'':iconBtn('edit:'+c.id,'more','Edit category · '+esc(c.name))}
 </div>`).join('')||'<p>No matching categories</p>'
 const choice=$('#cats .picked')
 if(choice){
  categoryQuery.setAttribute('aria-activedescendant',choice.id)
  choice.scrollIntoView({block:'nearest'})
 }else categoryQuery.removeAttribute('aria-activedescendant')
}
categoryQuery.oninput=filterCategories
function categoryPicker(open){
 categoryPanel.hidden=!open
 $('#searchbar').hidden=$('#libraryTools').hidden=$('#list').hidden=open
 $('#appliedCategory').hidden=open||!hasCategory()
 $('#categoryFilter').setAttribute('aria-expanded',open)
 if(open){
  categoryQuery.value=''
  filterCategories()
  focusOn(categoryQuery)
 }
}
function applyFilter(id){
 endBatch()
 view=id
 $('#list').scrollTop=0
 render()
 focusOn(search)
}
function filterKeys(e,t){
 const k=e.key
 if(t===search&&!search.value&&k==='Backspace'&&hasCategory()){
  e.preventDefault();applyFilter('all');return true
 }
 if(categoryPanel.hidden)return false
 if(k==='Escape'||t===categoryQuery&&k==='Backspace'&&!t.value){
  e.preventDefault();categoryPicker(false);focusOn(search);return true
 }
 if(!categoryPanel.contains(t))return false
 if(k==='ArrowDown'||k==='ArrowUp'){
  e.preventDefault()
  const rows=$$('#cats [data-act^="filterCategory:"]')
  const picked=$('#cats .picked')
  const next=rows[(rows.indexOf(picked)+(k==='ArrowDown'?1:-1)+rows.length)%rows.length]
  if(next){
   picked?.classList.remove('picked');next.classList.add('picked')
   categoryQuery.setAttribute('aria-activedescendant',next.id)
   next.scrollIntoView({block:'nearest'})
   if(t!==categoryQuery)focusOn(next)
  }
  return true
 }
 if(k==='Enter'&&t===categoryQuery){
  e.preventDefault();if(!e.repeat)($('#cats .picked')||$('#createFilter')).click()
  return true
 }
 return false
}
function list(rows){
 if(!lessonPanel)return
 rows??=visible()
 $('#selectRows').hidden=!canSelect()||!rows.length
 $('#selectRows').textContent=batch?'Cancel':'Select'
 if(batch)refreshBatch(rows)
 const selected=writing?.record.id||db.selected
 $('#searchbar [data-act=clear]').hidden=!search.value
 $('#resultCount').textContent=rows.length+(rows.length===1?' lesson':' lessons')
 $('#list').innerHTML=rows.map(l=>{
  let c=category(l.category)
  return `<button data-act="open:${l.id}" title="${esc(c.name)} · ${short(l.date,true)}" class="lesson ${!batch&&selected===l.id?'selected':''}" ${batch?'aria-pressed="'+batch.ids.has(l.id)+'"':''}>
   ${batch?'<span class="mark">'+(batch.ids.has(l.id)?icon('check',14):'')+'</span>':''}
   <div class="flag" style="${theme(c)}">${l.star?'<i class="star">'+icon('star',14,true)+'</i>':'<span class="dot"></span>'}</div>
   <h3>${esc(l.title.trim()||(l===writing?.record?'New lesson':'Untitled lesson'))}</h3>
   <div class="preview">${esc(l.principle.trim()||noteText(l).trim())}</div></button>`
 }).join('')||`<div class="empty">${icon(search.value?'search':'book',26)}${search.value?'No matches in this view':view==='stars'?'Star a lesson to find it here.':view==='trash'?'Trash is empty':'No lessons yet'}${search.value?button('clear','Clear search'):''}</div>`
}
const fit=t=>{t.style.height='0px';t.style.height=(t.scrollHeight+2)+'px'}
function resize(){ $$('textarea:not(#diaryText)').filter(t=>t.offsetWidth).forEach(fit) }
function render(scroll=true){
 if(carry)cancelCarry()
 finishLanding()
 const atHome=view===HOME
 function resetLayout(){
  if(!categoryPanel.hidden)categoryPicker(false)
  if(view!=='map'&&marked)clearMarks()
  if(peek)closeInspection(false)
  const lesson=!atHome&&view!==DIARY&&view!=='map'
  document.body.classList.toggle('browsing',lesson&&lessonPanel)
  document.body.classList.toggle('atHome',atHome)
  document.body.classList.toggle('mapOnly',view==='map')
  document.body.classList.toggle('solo',lesson&&!lessonPanel)
  home.hidden=!atHome
  document.body.classList.toggle('diaryOpen',view===DIARY)
  const editing=!atHome&&view!=='map'
  document.body.classList.toggle('writingScreen',editing)
  if(editing)updateEditorBar()
  diary.hidden=view!==DIARY
  if(diary.hidden)closeDiary()
  if(atHome){
   if(batch)endBatch()
   if(!reading&&!reader.hidden){reader.hidden=true;reader.innerHTML=''}
   showHome()
  }
 }
 if(atHome&&home.hidden&&startLanding(resetLayout))return
 resetLayout()
 if(atHome)return
 if(view===DIARY){$('article').innerHTML='';renderDiary();return}
 $('#map').hidden=view!=='map';$('#library').hidden=$('main').hidden=view==='map'
 if(view==='map'){$('article').innerHTML='';sidebar();startMap();status();return}
 let rows=visible()
 if(!writing&&!rows.some(l=>l.id===db.selected))db.selected=rows[0]?.id||''
 if(lessonPanel){sidebar();list(rows)}
 else $('#list').replaceChildren()
 if(!batch)editor();else status()
 if(scroll)$('#list .selected')?.scrollIntoView({block:'nearest'})
}
function editor(){
 let l=current(),area=$('article')
 $('#page').scrollTop=0
 status()
 if(!l){
  area.innerHTML=`<div class="empty">${icon('book',34)}<h2>${search.value?'No matching lessons':view==='trash'?'Trash is empty':view==='stars'?'Keep favorites close':'What did you learn?'}</h2><p>${search.value?'Try a different word or search all lessons.':view==='trash'?'Deleted lessons stay here until you remove them.':view==='stars'?'Click the star on any lesson to save it here.':'Start with one sentence. You can fill in the rest later.'}</p>${search.value?button('showAll','Show all lessons','','primary'):button('new','New lesson','plus','primary')}</div>`
  return
 }
 const field=(id,ph,label)=>`<textarea rows="1" id="${id}" aria-label="${label}" ${l.deleted?'readonly':''} placeholder="${l.deleted?'':ph}"></textarea>`
 area.innerHTML=`<div class="meta entryMeta"></div>
 ${field('title','What did you learn?','Lesson title')}
 <div class="principle"><label class="eyebrow" for="principle">${icon('compass',17)}Principle</label>${field('principle','Add a principle…','Principle')}</div>
 ${sourceLine(byIdea.get(l.inspiration))}
 <div id="sections"></div>
 ${l.deleted?'':'<button class="addHeading" data-act="addHeading">'+icon('plus',16)+'Add heading <kbd>⇧⌘H</kbd></button>'}`
 meta()
 $$('#title,#principle').forEach(t=>{
  t.value=l[t.id]
  if(writing&&t.id==='title')t.placeholder='Untitled'
  t.oninput=e=>textEdit(l,t,e,()=>{l[t.id]=t.value;fit(t);touch(l)})
  t.onkeydown=e=>{
   if(e.isComposing||e.defaultPrevented)return
   if(e.key==='Enter'&&!e.shiftKey&&(t.id==='title'||e.metaKey)){
    e.preventDefault();focusOn(t.id==='title'?$('#principle'):$('#sections textarea'))
   }
  }
 })
 drawSections(l);resize()
}
function meta(){
 let l=current(),c=category(l.category)
 const question=c.name.toLowerCase()==='open questions'
 $('.principle label').innerHTML=icon(question?'bulb':'compass',17)+(question?'My answer':'Principle')
 $('#principle').placeholder=l.deleted?'':question?'Add an answer when you’re ready…':'Add a principle…'
 $('#principle').setAttribute('aria-label',question?'My answer':'Principle')
 $('.meta').innerHTML=`<button class="cat" data-act="assign" title="${c===general?'Choose a category with ⇧⌘M. Connect Luna for automatic grouping.':'Change category (⇧⌘M)'}" style="${theme(c)}" ${l.deleted?'disabled':''}>${icon(c.symbol,15)}<span class="trim">${esc(c.name)}</span>${icon('down',13)}</button>
 <button class="date" data-act="date" ${l.deleted?'disabled':''}>${icon('calendar',15)}${short(l.date,true)}</button>
 <div class="toolbox">${l.deleted?button('restore','Restore','restore'):iconBtn('star','star',l.star?'Unstar (⌘D)':'Star (⌘D)',l.star?'star':'')}${iconBtn('more','more','Lesson options')}${l.deleted?'':iconBtn('remove','trash','Move lesson to Trash (⌘⌫)')}</div>`
}
function touch(l){
 l.updated=Date.now();l.sample=false
 const counted=db.lessons.includes(l)
 save()
 if(peek){
  const node=actionElement('leaf:'+l.id,tree)
  if(node){node.title=l.title;node.querySelector('strong').textContent=l.title.trim()||'Untitled lesson'}
  return
 }
 if(writing&&counted!==db.lessons.includes(l))sidebar()
 list()
 if(writing)$('#list .selected')?.scrollIntoView({block:'nearest'})
}
function go(where,id='',panel=![HOME,DIARY,'map','all'].includes(where)){
 if(where!==HOME)endBatch()
 leavePage()
 if(panel&&!lessonPanel)lessonBeforeSearch=view===HOME?'':db.selected
 lessonPanel=panel
 search.value='';view=where;db.selected=id
 if(where!==HOME)$('#list').scrollTop=0
 render()
}
function openLesson(id){
 if(writing?.record.id===id){focusOn($('#title'));return}
 leavePage()
 db.selected=id;render()
}
function pop(anchor,html){
 menuAnchor=anchor
 menu.innerHTML=html;menu.hidden=false
 let b=anchor.getBoundingClientRect()
 menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-12,b.left))+'px'
 menu.style.top=Math.max(30,Math.min(innerHeight-menu.offsetHeight-10,b.bottom+5))+'px'
 updateHints()
 menu.scrollTop=0
 focusOn(menu.querySelector('button'))
}
function modal(title,html,done,label='Save',danger=false){
 hideMenu()
 if(!dialog.open)rememberDialogOrigin()
 if(dialog.open)dialog.close()
 dialog.innerHTML=iconBtn('close','x','Close')+'<h2 id="modalHeading">'+esc(title)+'</h2>'+html+(done?`<div class="row">${button('close','Cancel')}${button('submit',label,'','primary'+(danger?' danger':''))}</div>`:'')
 dialog.showModal()
 dialog.insertAdjacentHTML('beforeend','<div class="dialogKeys"><kbd>tab</kbd> Move <kbd>esc</kbd> Close '+(done?'<kbd>⌘↵</kbd> Confirm':'')+'</div>')
 if(done){
  $('[data-act="submit"]').onclick=done
  let field=$('dialog input:not([type=checkbox])')
  if(field){field.focus();field.select?.();field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.defaultPrevented){e.preventDefault();done()}}}
 }
}
function notice(title,text){modal(title,'<p>'+esc(text)+'</p>',()=>dialog.close(),'OK');$('dialog .row button:first-child').remove()}
function confirmAction(title,text,label,fn){
 modal(title,'<p>'+esc(text)+'</p>',()=>{dialog.close();fn()},label,true)
}
function editCategory(c,suggested='',onSaved=null,moveTo=null){
 let color=c?.color??0,symbol=c?.symbol??'folder'
 modal(c?'Edit category':'New category',`<label for="name">Name</label><input id="name" class="input" placeholder="e.g. Creativity" maxlength="60" value="${esc(suggested||c?.name||'')}"><div id="warning" class="error"></div><label>Color</label><div class="swatches palette"></div><label>Icon</label><div class="swatches symbol"></div>${c?'<br>'+option('removeCat:'+c.id,'Delete category','trash','danger'):''}`,()=>{
  let name=$('#name').value.trim()
  if(!name||categories().some(k=>k!==c&&k.name.toLowerCase()===name.toLowerCase())){$('#warning').textContent=name?'That name is already in use.':'Enter a category name.';return}
  recordEdit(moveTo?'Create category and move':c?'Edit category':'Create category',()=>{
  let updated={name,color,symbol,id:c?.id||uid()}
  if(c)Object.assign(c,updated);else db.categories.push(updated)
  onSaved?.()
  dialog.close()
  if(moveTo){moveTo(updated.id);return}
  save();if(!c&&!categoryPanel.hidden)applyFilter(updated.id);else if(!c&&!suggested)go(updated.id);else render()
  },{notice:!!moveTo})
 },c?'Save':'Create')
 function draw(){
  $('.palette').innerHTML=colors.map((v,i)=>`<button title="${['Green','Blue','Rose','Gold','Purple','Teal','Orange','Gray'][i]}" class="${i===color?'chosen':''}" style="--accent:${v}">${i===color?icon('check'):''}</button>`).join('')
  $('.symbol').innerHTML=symbols.map(s=>`<button title="${s}" class="${s===symbol?'chosen':''}" style="--accent:${colors[color]}">${icon(s)}</button>`).join('')
  $$('.palette button').forEach((el,i)=>el.onclick=()=>{color=i;draw();focusOn($('.palette .chosen'))})
  $$('.symbol button').forEach((el,i)=>el.onclick=()=>{symbol=symbols[i];draw();focusOn($('.symbol .chosen'))})
 }
 draw()
}
function assignTo(id){
 return recordEdit('Change category',()=>{
 let l=current();delete l.autoPending;delete l.ai;l.category=id;touch(l)
 if(peek){expanded=id;sidebar();meta();drawMap();showMapSelection();return}
 if(!['stars','all'].includes(view))view=id==='none'?'all':id
 search.value='';sidebar();list();meta()
 $('#list .selected')?.scrollIntoView({block:'nearest'})
 })
}
function samples(){
 let n=active().filter(l=>l.sample).length
 modal('Starter lessons',`<p>Tenet comes with six fictional examples. Edit a lesson to make it yours, or move the untouched examples to Trash. Your edits will stay in the library.</p>${n?option('clean','Move '+n+' starter lesson'+(n>1?'s':'')+' to Trash','trash','danger'):'<p>No untouched examples remain.</p>'}`)
}
function settings(){
 modal('Settings',`<p>Tenet saves your library on this Mac. Diary entries stay out of AI grouping. Backups include all lessons, categories, diary entries and Trash.</p>
 ${option('appearance','Page style','sun')}${option('aiSettings','Smart grouping · '+(connected?'GPT-6 Luna':'Set up AI'),'spark')}<hr>${option('export','Export JSON backup…','export')}${option('import','Restore from backup…','import')}${option('folder','Show data folder','folder')}<hr>${option('samples','Manage starter lessons','book')}${option('shortcuts','Keyboard shortcuts','edit')}${practice?'':option('tour','Interactive guide · ⇧⌘T','book')}
 <p style="font-size:12px">Local files are unencrypted. Tenet keeps up to ten previous library snapshots in the data folder.</p>`)
}
function moveToTrash(items){
 return recordEdit('Move to Trash',()=>{
 const fromHome=!!writing||view===HOME
 endBatch();leavePage(false)
 if(fromHome)view=HOME
 const rows=visible(),i=rows.indexOf(current())
 if(i>=0&&items.includes(rows[i]))db.selected=(rows[i+1]||rows[i-1])?.id||''
 for(let l of items)l.deleted=Date.now()
 render();save()
 toast(items.length>1?'Lessons moved to Trash':'Lesson moved to Trash',true)
 },{notice:true})
}
function dispatchAction(action,anchor){
 const label=({star:'Toggle star',duplicate:'Duplicate lesson',restore:'Restore lesson',order:'Sort lessons',design:'Page style'})[action.split(':')[0]]
 if(label)return recordEdit(label,()=>applyAction(action,anchor))
 return applyAction(action,anchor)
}
function applyAction(action,anchor){
 if(action==='folder'){send('folder');return}
 if(!db||restorePending)return
 const [act,id]=action.split(':'),l=current()
 if(dialog.open&&!anchor&&!['export','import','settings'].includes(act))return
 hideMenu()
 if(act.startsWith('ai'))return cloudAction(act,id)
 switch(act){
 case 'home':go(HOME);break
 case 'diary':openDiary();break
 case 'diaryDate':diaryDatePicker();break
 case 'diaryNew':openDiary(view===DIARY?diaryEntry.date:today(),true);break
 case 'diaryAction':diaryAction(id,anchor);break
 case 'finishPage':returnFromPage();break
 case 'moveBranch':selectBranch();break
 case 'markAll':selectBranch(marked.ids.size!==leaves().length);break
 case 'markCancel':clearMarks();mainFocus();break
 case 'selectRows':if(batch)cancelBatch();else beginBatch();break
 case 'toggleAll':
  if(batch.ids.size===visible().length){batch.ids.clear();list();focusOn(listRow(batch.cursor))}
  else selectAll()
  break
 case 'previousLesson':stepLesson(-1);break
 case 'nextLesson':stepLesson(1);break
 case 'commands':palette();break
 case 'daily':case 'explore':openReading(act);break
 case 'source':readAction(act,id);break
 case 'backMap':closeInspection();break
 case 'categories':
  if(lessonPanel){
   if(batch)cancelBatch()
   categoryPicker(true)
  }else palette(true)
  break
 case 'cancelFilter':categoryPicker(false);focusOn(search);break
 case 'filterCategory':applyFilter(id);break
 case 'navCategory':navigateCategory(Number(id));break
 case 'appearance':appearance();break
 case 'design':db.design=id;pageDesign();dialog.close();save();resize();break
 case 'jump':go('all',id);focusOn($('#title'));break
 case 'pickCategory':case 'assign':movePicker();break
 case 'close':dialog.close();break
 case 'new':newLesson();break
 case 'category':editCategory(null,categoryPanel.hidden?'':categoryQuery.value.trim());break
 case 'edit':editCategory(category(id));break
 case 'removeCat':confirmAction('Delete category?',`Lessons in “${category(id).name}” will lose this category. All lessons will be kept.`,'Delete',()=>recordEdit('Delete category',()=>{
  db.lessons.filter(l=>l.category===id).forEach(l=>l.category='none')
  db.categories=db.categories.filter(c=>c.id!==id)
  if(view===id)view='all'
  if(writing?.record.category===id)writing.record.category='none'
  if(writing?.origin===id)writing.origin='all'
  if(db.quick?.category===id)db.quick.category='none'
  render();save()
 }));break
 case 'open':if(batch)beginBatch(id);else if(view==='trash')openLesson(id);else closeLessonSearch(id);break
 case 'view':go(id);break
 case 'fileIdeas':case 'maphelp':case 'smaller':case 'bigger':case 'fit':case 'branch':case 'leaf':mapAction(act,id);break
 case 'map':openMap();break
 case 'backToSearch':backToSearch();break
 case 'all':go('all',view===DIARY?db.selected:current()?.id||'');break
 case 'showAll':go('all','',true);break
 case 'hideLessons':closeLessonSearch();break
 case 'stars':case 'trash':go(act);break
 case 'searchDiary':
  if(view!==DIARY||diaryEntry?.deleted)openDiary()
  if(diaryPanel!=='entries')diarySide('entries')
  focusOn(diarySearch);diarySearch.select();break
 case 'searchLessons':case 'find':
  if(act==='find'&&view==='map'){filter.focus();filter.select();break}
  if(batch)cancelBatch()
  if(!categoryPanel.hidden)categoryPicker(false)
  if(!lessonPanel||act==='searchLessons'&&view!=='all'){
   leavePage()
   go('all',db.selected,true)
  }
  focusOn(search);search.select();break
 case 'clear':search.value='';render();search.focus();break
 case 'sort':pop(anchor,Object.entries({updated:'Last edited',date:'Lesson date',title:'Title A–Z'}).map(([v,s])=>option('order:'+v,s,db.sort===v?'check':'')).join(''));break
 case 'order':db.sort=id;render();save();break
 case 'star':
  if(!l||l.deleted)return
  l.star=!l.star
  if(writing&&view==='stars'&&!l.star)view='all'
  sidebar();list();meta()
  if(view==='stars'&&!l.star){render()}
  save();break
 case 'date':
  modal('Lesson date',`<label for="day">Year, month, day (YYYY-MM-DD)</label><div class="dateFields"><input class="input" id="day" value="${l.date}" maxlength="10" required><input type="date" class="input" aria-label="Choose from calendar" id="calendar" value="${l.date}" min="0001-01-01" max="9999-12-31"></div><p class="error" id="dateError"></p>`,()=>{
   const value=$('#day').value
   let date=new Date(value+'T12:00:00')
   if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||isNaN(date)||today(date)!==value){$('#dateError').textContent='Enter a valid date such as '+today();$('#day').focus();return}
   recordEdit('Change date',()=>{l.date=value;dialog.close();touch(l);meta()},{only:l})
  })
  $('#calendar').onchange=()=>{if($('#calendar').value)$('#day').value=$('#calendar').value}
  $('#day').oninput=()=>{if(/^\d{4}-\d{2}-\d{2}$/.test($('#day').value))$('#calendar').value=$('#day').value}
  break
 case 'addHeading':if(l&&!l.deleted)insertHeading(l,l.sections.length-1);break
 case 'section':sectionOptions(l,+id,anchor);break
 case 'insert':case 'head':case 'rename':case 'unhead':case 'drop':case 'up':case 'down':changeSection(l,+id,act);break
 case 'more':pop(anchor,l.deleted?option('restore','Restore lesson','restore')+option('delete','Delete forever…','trash','danger'):option('copy','Copy as text','copy')+option('duplicate','Duplicate','book')+'<hr>'+option('remove','Move to Trash','trash','danger').replace('</button>','<kbd>⌘⌫</kbd></button>'));break
 case 'copy':send('copy',{data:[l.title,category(l.category).name+' · '+l.date,l.principle?'Principle\n'+l.principle:'',noteText(l)].filter(Boolean).join('\n\n')});toast('Lesson copied');break
 case 'duplicate':{
  let copy={...l,sections:l.sections.map(s=>({...s})),title:(l.title||'Untitled lesson')+' (copy)',updated:Date.now(),id:uid(),sample:false,star:false,date:today()}
  delete copy.autoPending;delete copy.ai;db.lessons.unshift(copy);go('all',copy.id);save();$('#title').focus();$('#title').select();break
 }
 case 'remove':if(!l||l.deleted)return;if(writing&&blank(l))returnFromPage();else moveToTrash([l]);break
 case 'restore':l.deleted=0;go('all',l.id);save();toast('Lesson restored');break
 case 'delete':confirmAction('Delete forever?',`“${l.title||'Untitled lesson'}” will be removed from this library. You can undo this during the current session. Older backups may still contain it.`,'Delete forever',()=>recordEdit('Delete permanently',()=>{
  db.lessons=db.lessons.filter(x=>x!==l);render();save()
 }));break
 case 'status':if(problem){notice('Save failed',problem+' Tenet will try again now. You can also export a backup from Settings.');save()}else settings();break
 case 'settings':settings();break
 case 'samples':samples();break
 case 'clean':dialog.close();moveToTrash(active().filter(l=>l.sample));break
 case 'shortcuts':showShortcuts();break
 case 'export':case 'import':dialog.close();send(act,act==='export'?{data:JSON.stringify(db,null,2)}:{});break
 }
}
document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))hideMenu()})
document.addEventListener('click',e=>{
 let button=e.target.closest('button[data-act]')
 if(!button||button.disabled)return
 if(button.matches('.lesson')&&canSelect()&&(batch||e.metaKey||e.shiftKey)){
  beginBatch(rowID(button),false,e.shiftKey);return
 }
 command(button.dataset.act,button)
})
search.oninput=()=>{endBatch();leavePage();db.selected='';render()}
window.addEventListener('resize',()=>{hideMenu(true);resize()})
window.addEventListener('error',e=>send('log',{message:e.message,line:e.lineno}))
document.addEventListener('DOMContentLoaded',()=>send('load'))
