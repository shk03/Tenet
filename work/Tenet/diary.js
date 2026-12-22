"use strict"
// The diary is part of the local backup, but never a lesson or an AI input.
const diary=$('#diary')
diary.innerHTML=`<div id="diaryPanel" hidden>
  <div class="diaryTabs"><button data-act="diaryAction:entries">Entries</button><button data-act="diaryAction:trash">Trash</button>${iconBtn('diaryAction:close','x','Hide entries (Esc)')}</div>
  <label class="diaryFind">${icon('search',16)}<input id="diarySearch" type="search" aria-label="Search diary entries" placeholder="Search text or date" spellcheck="false"></label>
  <div id="diaryResults"></div>
 </div>
 <div class="diaryCanvas entrySheet">
  <div class="diaryPage entryPage">
   <div class="diaryMast entryMeta"><button id="diaryWeekday" class="date" data-act="diaryDate"></button><div id="diaryActions"></div></div>
   <div id="diaryHeading"></div>
   <textarea id="diaryText" class="entryText" aria-labelledby="diaryHeading" placeholder="What’s on your mind?" spellcheck="true"></textarea>
   <div id="diaryFoot"></div>
  </div>
  <div class="diaryDates">
   <button data-act="diary" id="diaryToday">Today <kbd>⌘J</kbd></button>
   <div id="diaryWeek" role="group" aria-label="Week"></div>
   <button data-act="diaryDate" title="Go to date (⇧⌘D)">${icon('calendar',17)} Go to date</button>
  </div>
 </div>`
const diaryText=$('#diaryText'),diarySearch=$('#diarySearch')
let diaryEntry=null,diaryPanel=''
const validDiaryDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&d>='0001-01-01'&&today(new Date(d+'T12:00:00'))===d
const diaryDay=d=>new Date(d+'T12:00:00')
function shiftDay(day,offset){
 const t=diaryDay(day)
 t.setDate(t.getDate()+offset)
 return t.getFullYear()>9999||t.getFullYear()<1?'':today(t)
}
const blankDiary=date=>({id:uid(),date,text:'',created:Date.now(),updated:Date.now(),deleted:0})
const byDiaryDate=(a,b)=>b.date.localeCompare(a.date)||b.created-a.created
const diaryTime=r=>new Date(r.created).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
const diaryRows=(trash=false)=>db.diary.filter(r=>!!r.deleted===trash).sort(byDiaryDate)
const onDiaryDay=date=>db.diary.filter(r=>!r.deleted&&r.date===date).sort(byDiaryDate)
function openDiary(date=today(),fresh=false){
 if(!validDiaryDate(date))return
 diaryPanel='';diarySearch.value=''
 diaryEntry=(!fresh&&onDiaryDay(date)[0])||blankDiary(date)
 go(DIARY,view===DIARY?db.selected:current()?.id||'')
}
function closeDiary(){
 if(!diaryEntry)return
 fieldHistory.delete(diaryText);fieldHistory.delete(diarySearch)
 diaryEntry=null;diaryPanel=''
 diaryText.value=diarySearch.value=''
 $('#diaryResults').replaceChildren()
}
function diaryFocus(){
 if(!diaryEntry)return
 if(diaryEntry.deleted)return focusOn(actionElement('diaryAction:restore',diary))
 return focusOn(diaryText)
}
function renderDiary(){
 if(!diaryEntry)diaryEntry=onDiaryDay(today())[0]||blankDiary(today())
 const r=diaryEntry
 fieldHistory.delete(diaryText)
 diaryText.readOnly=!!r.deleted
 diaryText.value=r.text
 fieldEpoch++
 diaryHeader();renderDiaryList();status()
 diaryFocus()
 const caret=r.date===today()?r.text.length:0
 diaryText.setSelectionRange(caret,caret)
 rememberField(diaryText).last=inputState(diaryText)
 diaryText.scrollTop=caret?diaryText.scrollHeight:0
}
function diaryHeader(){
 const r=diaryEntry,d=diaryDay(r.date),now=today()
 const monday=1-(d.getDay()||7)
 const dates=new Set(db.diary.filter(x=>!x.deleted).map(x=>x.date))
 const days=Array.from({length:7},(_,i)=>{
  const day=shiftDay(r.date,monday+i),when=diaryDay(day)
  if(!validDiaryDate(day))return '<span></span>'
  return `<button data-act="diaryAction:${day}" class="diaryDay ${dates.has(day)?'filled':''} ${day===now?'today':''}" aria-pressed="${day===r.date}" aria-label="${short(day,true)}${dates.has(day)?', has entries':''}"><span>${when.toLocaleDateString('en-US',{weekday:'short'})}</span><b>${when.getDate()}</b></button>`
 })
 $('#diaryWeek').innerHTML=iconBtn('diaryAction:prevWeek','back','Previous week')+days.join('')+iconBtn('diaryAction:nextWeek','arrow','Next week')
 const weekday=$('#diaryWeekday')
 weekday.disabled=!!r.deleted
 weekday.dataset.act=r.text.trim()?'diaryAction:date':'diaryDate'
 weekday.title=r.text.trim()?'Change entry date':'Go to date (⇧⌘D)'
 weekday.innerHTML=icon('calendar',15)+(r.date===now?'Today · ':'')+d.toLocaleDateString('en-US',{weekday:'long'})
 $('#diaryHeading').textContent=d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})
 $('#diaryActions').innerHTML=r.deleted?button('diaryAction:restore','Restore','restore')+button('diaryAction:purge','Delete forever…','','danger'):r.text.trim()?iconBtn('diaryAction:remove','trash','Move entry to Trash (⌘⌫)'):''
 const entries=onDiaryDay(r.date).reverse()
 $('#diaryFoot').innerHTML=r.deleted?'In Trash · Read only':entries.length>1||(!r.text.trim()&&entries.length)?
  entries.map((x,i)=>`<button data-act="diaryAction:open" data-entry="${x.id}" aria-current="${r===x}">${i+1} · ${diaryTime(x)}</button>`).join('')+(r.text.trim()?'':'<span>New entry</span>'):r.text.trim()?diaryTime(r):''
 $('#diaryFoot [aria-current=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function renderDiaryList(){
 $('#diaryPanel').hidden=!diaryPanel
 diary.classList.toggle('withIndex',!!diaryPanel)
 $('#editorFind').setAttribute('aria-expanded',!!diaryPanel)
 $('#editorBack kbd').textContent=diaryPanel?'⌘0':'esc'
 if(!diaryPanel){$('#diaryResults').replaceChildren();return}
 const trash=diaryPanel==='trash'
 for(const t of ['entries','trash'])actionElement('diaryAction:'+t,diary)?.setAttribute('aria-pressed',diaryPanel===t)
 const terms=diarySearch.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
 const rows=diaryRows(trash).filter(r=>{
  if(!terms.length)return true
  const text=[r.text,r.date,diaryDay(r.date).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})].join(' ').toLowerCase()
  return terms.every(q=>text.includes(q))
 })
 const results=$('#diaryResults')
 results.innerHTML=rows.map(r=>{
  const idx=terms.length?r.text.toLowerCase().indexOf(terms[0]):0
  const snippet=(idx>36?'…':'')+r.text.slice(Math.max(0,idx-36),Math.max(0,idx)+120).trim()
  return `<button class="diaryResult" data-act="diaryAction:open" data-entry="${r.id}" aria-current="${diaryEntry===r}"><span>${short(r.date,true)}<small>${diaryTime(r)}</small></span><div>${esc(snippet)}</div></button>`
 }).join('')||`<p>${terms.length?'No matching entries':trash?'Trash is empty.':'Your entries will appear here as you write.'}</p>`
}
function diarySide(which){
 diaryPanel=which
 diarySearch.value=''
 renderDiaryList()
 if(which){focusOn(diarySearch);$('#diaryResults').scrollTop=0}
 else diaryFocus()
}
function diarySelect(r){
 if(!r)return
 diaryEntry=r
 if(r.deleted)diaryPanel='trash'
 else if(diaryPanel==='trash')diaryPanel='entries'
 renderDiary()
 $('#diaryResults [aria-current=true]')?.scrollIntoView({block:'nearest'})
}
function diaryStep(delta){
 const rows=diaryRows(!!diaryEntry.deleted)
 const i=rows.indexOf(diaryEntry)
 const r=i>=0?rows[i-delta]:delta<0?rows.find(x=>byDiaryDate(x,diaryEntry)>0):rows.reverse().find(x=>byDiaryDate(x,diaryEntry)<0)
 if(r)diarySelect(r)
 else toast(delta<0?'No earlier entries':'No later entries')
}
function diaryDatePicker(move=false){
 const date=view===DIARY?diaryEntry.date:today()
 modal(move?'Change entry date':'Go to diary date',`<label for="jumpDay">Year, month, day (YYYY-MM-DD)</label><div class="dateFields"><input id="jumpDay" class="input" value="${date}" maxlength="10"><input type="date" class="input" id="jumpCalendar" aria-label="Choose from calendar" value="${date}" min="0001-01-01" max="9999-12-31"></div><p class="error" id="jumpError"></p>`,()=>{
  const value=$('#jumpDay').value
  if(!validDiaryDate(value)){$('#jumpError').textContent='Enter a valid date such as '+today();return}
  dialog.close()
  if(!move)return openDiary(value)
  const r=diaryEntry
  if(r.date!==value)recordEdit('Change diary date',()=>{r.date=value;r.updated=Date.now();save()},{diaryRecord:r})
  diarySelect(r)
 },move?'Save':'Open')
 $('#jumpCalendar').onchange=()=>{if($('#jumpCalendar').value)$('#jumpDay').value=$('#jumpCalendar').value}
 $('#jumpDay').oninput=()=>{if(validDiaryDate($('#jumpDay').value))$('#jumpCalendar').value=$('#jumpDay').value}
}
function diaryTrash(restore){
 const r=diaryEntry
 if(!r?.text.trim()||!!r.deleted!==restore)return
 const label=restore?'Restore diary entry':'Move diary entry to Trash'
 recordEdit(label,()=>{
  r.deleted=restore?0:Date.now()
  save()
 },{diaryRecord:r,notice:true})
 if(restore)diarySelect(r)
 else diarySelect(onDiaryDay(r.date)[0]||blankDiary(r.date))
 toast(restore?'Entry restored':'Entry moved to diary Trash',true)
}
function diaryAction(id,el){
 if(view!==DIARY)return
 if(validDiaryDate(id))return openDiary(id)
 switch(id){
 case 'panel':return diarySide(diaryPanel?'':'entries')
 case 'close':return diarySide('')
 case 'entries':case 'trash':return diarySide(id)
 case 'open':return diarySelect(db.diary.find(x=>x.id===el.dataset.entry))
 case 'date':return diaryDatePicker(true)
 case 'purge':{
  const r=diaryEntry
  if(!r.deleted)return
  return confirmAction('Delete diary entry forever?','This removes the entry from your library. You can undo it during this session. Earlier backups may still contain it.','Delete forever',()=>{
   recordEdit('Delete diary entry',()=>{db.diary=db.diary.filter(x=>x!==r);save()},{diaryRecord:r})
   diarySelect(diaryRows(true)[0]||onDiaryDay(r.date)[0]||blankDiary(r.date))
  })
 }
 case 'remove':return diaryTrash(false)
 case 'restore':return diaryTrash(true)
 case 'prevWeek':case 'nextWeek':return openDiary(shiftDay(diaryEntry.date,id==='prevWeek'?-7:7))
 }
}
diarySearch.oninput=()=>{renderDiaryList();$('#diaryResults').scrollTop=0}
diaryText.oninput=e=>{
 const r=diaryEntry
 if(!r||r.deleted||view!==DIARY)return
 if(diaryPanel==='trash'){diaryPanel='entries';diarySearch.value='';renderDiaryList()}
 const h=rememberField(diaryText),old=h.last
 const wasSaved=db.diary.includes(r)
 recordEdit('Edit text',()=>{
  r.text=diaryText.value;r.updated=Date.now()
  if(r.text.trim()){
   if(!wasSaved){r.created=r.updated;db.diary.unshift(r)}
  }else if(wasSaved)db.diary.splice(db.diary.indexOf(r),1)
  if(wasSaved!==!!r.text.trim())diaryHeader()
  if(diaryPanel==='entries'){
   const item=$('#diaryResults [aria-current=true] div')
   if(!item||!r.text.trim()||diarySearch.value)renderDiaryList()
   else item.textContent=r.text.trim().slice(0,120)
  }
  save()
 },{only:r,diaryRecord:r,field:diaryText,typing:groupKey(diaryText,e),caret:{start:old.start,end:old.end}})
 h.last=inputState(diaryText)
}
function diaryCommand(action){
 switch(action){
 case 'find':
  if(!diaryPanel)diarySide('entries')
  focusOn(diarySearch);diarySearch.select();break
 case 'previousLesson':case 'nextLesson':diaryStep(action==='previousLesson'?-1:1);break
 case 'trashShortcut':
  if(document.activeElement!==diarySearch){
   const id=document.activeElement.dataset.entry
   if(id&&id!==diaryEntry.id)diarySelect(db.diary.find(x=>x.id===id))
   if(diaryPanel!=='trash'||document.activeElement===diaryText)diaryTrash(false)
  }
  break
 case 'star':case 'addHeading':case 'pickCategory':case 'duplicate':case 'date':case 'remove':break
 default:return false
 }
 return true
}
function diaryKeys(e,t){
 const k=e.key
 if(e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey){
  const act=({Enter:'diaryNew','[':'previousLesson',']':'nextLesson',Backspace:'trashShortcut',Delete:'trashShortcut'})[k]
  if(act){e.preventDefault();if(!e.repeat)command(act)}
  return
 }
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(k==='Escape'){
  e.preventDefault()
  if(diaryPanel&&diarySearch.value){diarySearch.value='';diarySearch.oninput();focusOn(diarySearch)}
  else if(diaryPanel)diarySide('')
  else command('home')
 }else if(k==='F6'){
  e.preventDefault()
  if(t.closest('#diaryPanel'))diaryFocus()
  else if(diaryPanel)focusOn(diarySearch)
  else diarySide('entries')
 }else if((t===diarySearch||t.matches('.diaryResult'))&&['ArrowUp','ArrowDown','Enter'].includes(k)){
  e.preventDefault()
  const rows=$$('.diaryResult')
  if(k==='Enter'){(t===diarySearch?rows[0]:t)?.click();return}
  const i=rows.indexOf(t)+(k==='ArrowDown'?1:-1)
  if(i<0)focusOn(diarySearch)
  else focusOn(rows[i])
 }else if(t.matches('.diaryDay')&&k.startsWith('Arrow')){
  e.preventDefault()
  const target=shiftDay(t.dataset.act.split(':')[1],{ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7}[k])
  if(validDiaryDate(target)){openDiary(target);focusOn(actionElement('diaryAction:'+target,diary))}
 }else if(t.matches('button')&&(k==='Enter'||k===' ')){
  e.preventDefault();if(!e.repeat)t.click()
 }
}
function diaryHints(t,pair){
 if(t.closest('#diaryPanel'))return [['↑ ↓','Browse'],['↵','Open'],['F6','Write'],['esc','Back']]
 if(diaryEntry?.deleted)return [...pair,['tab','Controls'],['esc','Back']]
 if(t.matches('.diaryDay'))return [['← →','Day'],['↑ ↓','Week'],['↵','Write'],['esc','Back']]
 return [...pair,['⇧⌘D','Go to date'],['⌘⌫','Trash']]
}
