"use strict"
// The two illustrations share a horizon and a paper palette.
function landscape(sea){
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 let seed=sea?309:427
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const strokes=(color,opacity,n,left,right,y,h,w)=>Array.from({length:n},()=>{
  const x=left+rand()*(right-left)
  return '<path d="M'+x+' '+(y+rand()*h)+'h'+(2+rand()*w)+'" stroke="'+color+'" opacity="'+opacity+'" stroke-width="'+(.45+rand())+'"/>'
 }).join('')
 const pines=(from,to,n,y,base,h,c)=>Array.from({length:n},()=>{
  const x=from+rand()*(to-from),t=base+h*rand()
  return '<path transform="translate('+x+' '+y(x)+') scale('+t+')" d="M0 -1l-.052 .23 .022 -.015 -.069 .21 .04 -.021 -.09 .22 .055 -.02 -.101 .22 .064 -.02 -.091 .19 .2 -.018 .18 .018 -.095 -.2 .068 .027 -.104 -.227 .059 .018 -.09 -.21 .041 .019 -.066 -.204 .02 .012Z" fill="'+c+'"/>'
 }).join('')
 const gulls=(sea?[[119,48,1.15],[154,33,.75],[169,52,.56]]:[[288,39,1],[311,28,.69],[324,41,.52]]).map(([x,y,s])=>'<path transform="translate('+x+' '+y+') scale('+s+')" d="M-9 -3Q-2 -3 0 2Q3 -3 10 -4" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linecap="round"/>').join('')
 let scene
 if(sea){
  scene=path('M0 70L47 79L106 104L134 102L183 122H0Z','#e7c093')+
  path('M301 125L344 104L373 100L431 74L480 69V131Z','#e2b383')+
  path('M0 93L65 100L93 111L116 114L150 129H0ZM361 127L399 112L432 110L480 87V130Z','#c78c66')+
  path('M0 123Q210 120 480 123V221H0Z','#d4aa7f')+
  strokes('#fdf4d7',.63,165,0,480,124,94,58)+strokes('#976346',.39,96,0,480,135,80,40)+
  '<g transform="translate(252 150)"><path d="M0 -85V6" stroke="#674032" stroke-width="1.7"/>'+
  path('M-3 -78Q-34 -40 -37 -5L-3 -6Z','#fffdf1')+path('M3 -66L29 -9L3 -6Z','#fff1d2')+
  path('M-41 -1H36L26 7H-32Z','#6e422b')+path('M-29 10H23L-6 36Z','#fff1d277')+'</g>'+
  strokes('#fbe5c1',.84,33,213,268,163,36,23)+
  path('M0 150L42 158L55 171L104 184L121 191L170 203L209 221H0Z','#a56040')+
  path('M480 138L457 145L442 162L391 176L352 197L301 217L278 221H480Z','#975236')+
  path('M0 175L31 182L64 201L91 203L124 221H0ZM480 176L451 182L439 193L400 202L362 221H480Z','#6f402e')
 }else{
  scene=path('M0 96L28 93L71 67L90 63L129 34L163 66L196 70L239 104L294 77L315 80L371 52L391 57L421 32L480 65V149H0Z','#b6c8b3')+
  path('M86 66L129 34L157 60L135 49L127 58L125 47L107 62L111 54ZM394 56L421 32L446 46L421 40L419 48L413 45Z','#f3f5e8')+
  path('M0 65L49 89L96 83L146 102L189 90L243 119L332 90L389 82L458 53L480 51V155H0Z','#8fad99')+
  path('M0 138H480V221H0Z','#aac4b2')+strokes('#f6f6de',.65,120,0,480,141,80,44)+
  path('M0 87Q113 130 210 143L0 151ZM480 86L278 146L480 153Z','#608b78')+
  pines(0,193,92,x=>96+x*.235,4,19,'#608b78')+pines(288,480,110,x=>145-(x-288)*.26,4,19,'#608b78')+
  path('M0 112L168 170L0 184ZM480 91L286 177L480 185Z','#396d59')+
  pines(0,159,68,x=>117+x*.345,14,39,'#396d59')+pines(297,480,87,x=>181-(x-286)*.437,8,36,'#396d59')+
  path('M0 149L219 221H0ZM480 137L274 221H480Z','#204f44')+
  pines(0,175,55,x=>158+x*.32,18,65,'#204f44')+pines(335,480,43,x=>219-(x-305)*.39,15,68,'#204f44')
 }
 return '<svg class="landscape" viewBox="0 0 480 220" preserveAspectRatio="none" aria-hidden="true">'+scene+gulls+'</svg>'
}
const home=$('#home')
// Keep the badges and single-key actions on Home in sync.
const homeKeys={daily:'1',explore:'2',map:'M',stars:'5',new:'L',diaryNew:'J',searchLessons:'⇧L',searchDiary:'⇧J',find:'F',commands:'K',shortcuts:'?',tour:'T',settings:','}
const homeActions=new Map(Object.entries(homeKeys).map(([action,key])=>[key.toLowerCase(),action]))
homeActions.set('/','find')
homeActions.set('q','new')
function navigationAction(e){
 const k=e.key.toLowerCase()
 if(e.shiftKey&&k==='m')return 'pickCategory'
 return (e.shiftKey&&homeActions.get('⇧'+k))||homeActions.get(k)
}
function buildHome(){
 const shortcut=(act,name,ic)=>`<button data-act="${act}">${icon(ic,19)}${name}<kbd>${homeKeys[act]}</kbd></button>`
 const cover=(act,title,subtitle,ic)=>`<button class="cover" data-act="${act}"><span class="coverTop">${icon(ic,24)}<kbd>${homeKeys[act]}</kbd></span><strong>${title}</strong><span class="caption">${subtitle}</span>${landscape(act==='explore')}</button>`
 home.innerHTML=`<div class="homeTop"><div class="brand">${$('#libraryTop .brand svg').outerHTML}Tenet</div><div class="homeTools">${shortcut('commands','Commands','keys')}${iconBtn('settings','settings','Settings ('+homeKeys.settings+')')}</div></div>
 <div class="homeBody">
 <div class="todayLine"><time></time></div>
 <div class="covers">${cover('daily','Daily lessons','Revisit lessons from your own collection.','calendar')}${cover('explore','Explore new lessons','Find an idea to make your own.','compass')}</div>
 <div class="homeActions">
  <div class="homePair" role="group" aria-label="Lessons">${shortcut('new','New Lesson','edit')}${shortcut('searchLessons','Search lessons','search')}</div>
  <div class="homePair" role="group" aria-label="Diary">${shortcut('diaryNew','New Diary Entry','diary')}${shortcut('searchDiary','Search diary entries','search')}</div>
 </div>
 </div>
 <div class="homeFoot"><div class="homeHelp">${shortcut('shortcuts','Shortcuts','keys')}${practice?'':shortcut('tour','Interactive guide','book')}</div><button id="homeError" hidden data-act="status">Save failed · Retry</button><span><kbd>↑ ↓ ← →</kbd> Navigate　<kbd>↵</kbd> Open</span></div>`
}
// A single toolbar for the diary, lesson composer and lesson browser.
function updateEditorBar(){
 const journal=view===DIARY
 const back=$('#editorBack'),find=$('#editorFind'),create=$('#editorNew')
 const done=!!writing
 back.dataset.act=done?'finishPage':'home'
 back.firstChild.textContent=done?'Done ':'Home '
 back.querySelector('kbd').textContent=done||journal||!lessonPanel?'esc':'⌘0'
 for(const b of $$('.editorSwitch button'))b.setAttribute('aria-pressed',(b.dataset.act==='diary')===journal)
 find.dataset.act=journal?'diaryAction:panel':lessonPanel?'hideLessons':'find'
 find.title=journal?'Search diary entries (⌘F or ⇧⌘J)':lessonPanel?'Hide lesson search (Esc)':'Search lessons (⌘F or ⇧⌘L)'
 find.setAttribute('aria-label',find.title)
 if(journal)find.setAttribute('aria-controls','diaryPanel')
 else{find.setAttribute('aria-controls','library');find.setAttribute('aria-expanded',lessonPanel)}
 create.dataset.act=journal?'diaryNew':'new'
 create.querySelector('span').textContent=journal?'New entry':'New lesson'
 $('#draftHint').hidden=journal||!db.quick
}
function updateHomeDate(){
 const line=$('#home time')
 if(line)line.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
}
window.addEventListener('focus',updateHomeDate)
let homeChoice='daily'
// The Home layer owns focus immediately. Keep the outgoing view painted
// underneath until the fade ends, or retire it on the next command.
let landing=null
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function finishLanding(){
 if(!landing)return
 const {animation,retire,inactive,timer}=landing
 clearTimeout(timer)
 landing=null
 animation.onfinish=null
 animation.cancel()
 home.classList.remove('landing')
 inactive.forEach(el=>el.inert=false)
 retire()
}
function startLanding(retire){
 if(document.hidden||reduceMotion()||!home.animate||!home.children.length)return false
 const inactive=$$('body>main,#libraryTop,#library,#map,#keyBar,#reader,#diary').filter(el=>!el.hidden)
 inactive.forEach(el=>el.inert=true)
 home.hidden=false;home.classList.add('landing')
 const animation=home.animate([{opacity:0},{opacity:1}],{duration:195,easing:'cubic-bezier(.18,.65,.32,1)'})
 // WebKit can pause animation callbacks when a window is obscured.
 const timer=setTimeout(finishLanding,240)
 landing={animation,retire,inactive,timer}
 animation.onfinish=finishLanding
 updateHomeDate();homeFocus()
 return true
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishLanding()})
function showHome(){
 if(!home.children.length)buildHome()
 updateHomeDate()
 $('article').innerHTML=''
 status();homeFocus()
}
function homeFocus(){
 return focusOn(actionElement(homeChoice,home)||$('.cover'))
}
home.addEventListener('focusin',e=>{if(e.target.closest('.homeBody'))homeChoice=e.target.dataset.act})
function homeKey(e){
 const k=e.key,t=document.activeElement
 if(k.startsWith('Arrow')){
  e.preventDefault()
  const items=controls($('.homeBody'))
  if(!items.includes(t))homeFocus()
  else spatial(items,t,k)
  return
 }
 const act=navigationAction(e)
 if(k.toLowerCase()==='z'){e.preventDefault();if(!e.repeat)command(e.shiftKey?'redo':'undo')}
 else if(k==='g'){e.preventDefault();command('categories')}
 else if(k==='u'&&shown($('#toast button'))){e.preventDefault();$('#toast button').click()}
 else if(act){e.preventDefault();if(!e.repeat)command(act)}
 else if(k==='Escape'){e.preventDefault();homeFocus()}
 else if(k==='Enter'||k===' '){e.preventDefault();if(!e.repeat)(t.matches('button')?t:$('.cover')).click()}
}

// Selection belongs to the displayed list. Never carry hidden rows into a move.
let batch=null
const rowID=b=>b?.dataset.act?.slice(5)
const listRow=id=>actionElement('open:'+id,$('#list'))
const canSelect=()=>lessonPanel&&categoryPanel.hidden&&view!==DIARY&&!writing&&view!==HOME&&view!=='trash'&&view!=='map'
function endBatch(){
 batch=null
 $('#selectionBar').hidden=$('#movePanel').hidden=true
 $('#page').hidden=false
 document.body.classList.remove('selecting')
}
function cancelBatch(){
 const id=batch.cursor||''
 endBatch()
 db.selected=id;render();mainFocus()
}
function beginBatch(id,all=false,range=false){
 if(!canSelect())return
 const rows=visible()
 if(!rows.length)return
 const cursor=id||db.selected||rows[0].id
 const anchor=range?db.selected:cursor
 if(!batch){
  batch={ids:new Set(),cursor,anchor}
  status()
  document.body.classList.add('selecting')
  $('#selectionBar').hidden=$('#movePanel').hidden=false
  $('#page').hidden=true
  $('#selectionBar').innerHTML='<button data-act="toggleAll"></button><button data-act="pickCategory">Move <kbd>⇧M</kbd></button>'
  $('#movePanel').innerHTML='<div class="eyebrow">Move lessons</div><h2 aria-live="polite"></h2><p></p><div id="bulkChoices"></div>'
  buildPicker($('#bulkChoices'),()=>active().filter(l=>batch.ids.has(l.id)))
 }
 if(all)batch.ids=new Set(rows.map(l=>l.id))
 else if(id)markRow(id,range,rows)
 list(rows)
 focusOn(listRow(batch.cursor))
}
function markRow(id,range,rows){
 batch.cursor=id
 if(range){
  const indices=[batch.anchor,id].map(k=>rows.findIndex(l=>l.id===k))
  const span=rows.slice(Math.max(0,Math.min(...indices)),Math.max(...indices)+1)
  batch.ids=new Set(span.map(l=>l.id))
 }else{
  batch.anchor=id
  if(!batch.ids.delete(id))batch.ids.add(id)
 }
}
function refreshBatch(rows){
 const ids=new Set(rows.map(l=>l.id))
 for(const id of batch.ids)if(!ids.has(id))batch.ids.delete(id)
 if(!ids.has(batch.cursor))batch.cursor=rows[0]?.id
 if(!ids.has(batch.anchor))batch.anchor=batch.cursor
 const n=batch.ids.size
 $('#selectionBar button').innerHTML=(n===rows.length?'Deselect all':'Select all')+' <kbd>A</kbd>'
 $('#selectionBar button:last-child').disabled=!n
 $('#movePanel h2').textContent=n+' lesson'+(n===1?'':'s')+' selected'
 $('#movePanel p').textContent=n?'Choose a destination category.':'Click a lesson or press Space to select it. Use A to select the entire list.'
 $('#bulkChoices').hidden=!n
 $('#bulkChoices').refresh()
}
function selectAll(){
 const t=document.activeElement
 if(t.matches('input,textarea')){try{t.select()}catch{};return}
 if(reading||dialog.open||!menu.hidden||!db||restorePending)return
 if(view==='map'&&!peek)return selectBranch(true)
 if(canSelect())beginBatch(t.matches('.lesson')?rowID(t):undefined,true)
}
function batchKeys(e,t,k){
 if(!batch||t.matches('input,textarea'))return false
 if(k==='Escape'){e.preventDefault();cancelBatch();return true}
 if(!t.matches('.lesson'))return false
 const id=rowID(t)
 if(k===' '||k==='Enter'){
  e.preventDefault()
  if(k==='Enter'&&batch.ids.size)focusOn($('#bulkChoices input'))
  else if(!e.repeat)beginBatch(id,false,e.shiftKey)
  return true
 }
 if(k==='ArrowRight'&&batch.ids.size){e.preventDefault();focusOn($('#bulkChoices input'));return true}
 if(k==='ArrowUp'||k==='ArrowDown'||k==='Home'||k==='End'){
  e.preventDefault()
  const rows=visible(),i=rows.findIndex(l=>l.id===id)
  const j=k==='Home'?0:k==='End'?rows.length-1:Math.max(0,Math.min(rows.length-1,i+(k==='ArrowUp'?-1:1)))
  batch.cursor=rows[j].id
  if(e.shiftKey)beginBatch(batch.cursor,false,true)
  else focusOn(listRow(batch.cursor))
  return true
 }
 return false
}
function pickerKeys(e,t){
 if(!t.matches('.moveQuery'))return false
 const k=e.key,box=t.closest('.picker')
 if(['ArrowDown','ArrowUp','Enter'].includes(k)){
  e.preventDefault()
  if(k==='Enter'){
   if(!e.repeat)(box.querySelector('.picked')||box.querySelector('.makeCategory')).click()
  }
  else highlight(box.querySelector('.moveOptions'),k==='ArrowDown'?1:-1)
  return true
 }
 if(k==='Escape'&&!dialog.open){
  e.preventDefault()
  if(t.value){t.value='';box.refresh()}
  else focusOn(listRow(batch.cursor))
  return true
 }
 return false
}
function buildPicker(box,items){
 box.classList.add('picker')
 box.innerHTML='<input class="input moveQuery" aria-label="Find a destination category" placeholder="Find a category…" spellcheck="false"><div class="moveOptions"></div><button class="option makeCategory">'+icon('plus',17)+'New category</button>'
 const query=box.querySelector('input'),out=box.querySelector('.moveOptions')
 const choose=id=>{
  const selected=items()
  if(dialog.open)dialog.close()
  if(writing){assignTo(id);focusOn($('#title'));return}
  moveLessons(selected,id)
 }
 box.refresh=query.oninput=()=>{
  const selected=items()
  const q=query.value.toLowerCase().trim()
  const choices=categories().filter(c=>c.name.toLowerCase().includes(q)&&selected.some(l=>l.category!==c.id))
  out.innerHTML=choices.map((c,i)=>`<button class="option ${i?'':'picked'}" data-to="${c.id}"><i style="color:${colors[c.color]}">${icon(c.symbol,17)}</i><span class="trim">${esc(c.name)}</span><kbd>↵</kbd></button>`).join('')||'<p>No matching destinations</p>'
  box.querySelector('.makeCategory').classList.toggle('picked',!choices.length)
  out.scrollTop=0
 }
 out.onclick=e=>{const b=e.target.closest('[data-to]');if(b)choose(b.dataset.to)}
 box.querySelector('.makeCategory').onclick=()=>editCategory(null,query.value.trim(),null,choose)
 box.refresh()
}
function movePicker(){
 if(batch){
  if(batch.ids.size){const input=$('#bulkChoices input');focusOn(input);input.select()}
  else focusOn(listRow(batch.cursor))
  return
 }
 const l=current()
 if(!l||l.deleted)return
 showMovePicker([l])
}
function showMovePicker(items){
 const l=items[0],name=items.length>1?items.length+' lessons':l.title.trim()||'New lesson'
 modal('Move to category','<p class="trim">'+esc(name)+' · '+esc(category(l.category).name)+'</p><div id="singleChoices"></div>')
 $('dialog .dialogKeys').innerHTML='<kbd>↑ ↓</kbd> Choose <kbd>↵</kbd> Move <kbd>esc</kbd> Cancel'
 buildPicker($('#singleChoices'),()=>items)
 focusOn($('#singleChoices input'))
}
function moveLessons(items,id,pos=view==='map'?mapPosition():null){
 const changed=items.filter(l=>!l.deleted&&l.category!==id&&db.lessons.includes(l))
 if(!changed.length||category(id).id!==id)return
 return recordEdit(changed.length===1?'Move lesson':'Move '+changed.length+' lessons',()=>{
 const first=changed[0].id
 const previousIndex=visible().findIndex(l=>l.id===(batch?.cursor||first))
 if(batch)endBatch()
 for(const l of changed){
  delete l.autoPending;delete l.ai
  l.category=id
 }
 if(pos)refreshAfterMove(pos,changed,id)
 else{
  const left=visible()
  db.selected=left.find(l=>l.id===first)?.id||left[Math.min(left.length-1,Math.max(0,previousIndex))]?.id||''
  render();mainFocus()
 }
 save()
 const n=changed.length
 toast('Moved '+n+' lesson'+(n===1?'':'s')+' to '+category(id).name,true)
 if(document.activeElement===search)focusOn($('#toast button'))
 },{notice:true,map:pos})
}
