"use strict"
// One session-wide timeline. Only changed records are kept in each entry.
// Navigation, reading progress, AI cache writes and autosaves are not edits.
const past=[],future=[]
let editingHistory=false,fieldEpoch=0
let fieldHistory=new WeakMap()
const locationOf=t=>({start:t.selectionStart,end:t.selectionEnd})
const localField=t=>t?.matches('input,textarea')&&!t.closest('article')&&t.id!=='diaryText'
const journalField=t=>t?.matches('article textarea,#diaryText')
const inputState=t=>({value:t.value,...locationOf(t)})
const typingKinds=new Set(['insertText','insertCompositionText','deleteContentBackward','deleteContentForward'])
function groupKey(t,e){
 const kind=e.inputType||'insertText'
 return typingKinds.has(kind)?[fieldEpoch,t.id,kind].join('/'):null
}
function inputStack(t){
 // Personalization is one temporary form. Undo can follow edits across
 // its three fields without changing the saved library underneath.
 const form=t.closest('.readEdit')
 if(!form)return rememberField(t)
 if(!fieldHistory.has(form))fieldHistory.set(form,{past:[],future:[]})
 return fieldHistory.get(form)
}
function rememberField(t){
 if(!fieldHistory.has(t))fieldHistory.set(t,{past:[],future:[],last:inputState(t)})
 return fieldHistory.get(t)
}
document.addEventListener('focusin',e=>{
 fieldEpoch++
 if(e.target.matches('input,textarea')){
  const h=rememberField(e.target)
  if(h.last.value!==e.target.value){
   h.past.length=h.future.length=0
   h.last=inputState(e.target)
  }
 }
},true)
document.addEventListener('beforeinput',e=>{
 const t=e.target
 if(editingHistory||!t.matches('input,textarea'))return
 if(e.inputType==='historyUndo'||e.inputType==='historyRedo'){
  if(e.cancelable){e.preventDefault();runHistory(e.inputType==='historyUndo'?'undo':'redo')}
  return
 }
 const local=rememberField(t)
 local.last=inputState(t)
},true)
document.addEventListener('input',e=>{
 const t=e.target
 if(editingHistory||!localField(t))return
 const field=rememberField(t),h=inputStack(t),before=field.last,after=inputState(t)
 field.last=after
 if(before.value===after.value)return
 const prev=h.past.at(-1),key=groupKey(t,e),now=Date.now()
 if(key&&prev?.key===key&&now-prev.when<900&&prev.after.start===before.start&&before.start===before.end){
  prev.after=after;prev.when=now
 }else h.past.push({before,after,key,when:now,target:t})
 if(h.past.length>100)h.past.shift()
 h.future.length=0
},true)
function fieldUndo(t,redo){
 const h=inputStack(t)
 const step=(redo?h.future:h.past).pop()
 if(!step)return false
 const destination=redo?h.past:h.future
 destination.push(step)
 t=step.target
 const value=redo?step.after:step.before
 editingHistory=true
 try{
  t.focus();t.value=value.value
  if(value.start!=null)t.setSelectionRange(value.start,value.end)
  rememberField(t).last=value
  t.dispatchEvent(new Event('input',{bubbles:true}))
 }finally{editingHistory=false}
 return true
}
function clearHistory(){
 past.length=0;future.length=0;fieldEpoch++
 fieldHistory=new WeakMap()
 $('#toast').hidden=true
}
function editLocation(field){
 const t=field||document.activeElement
 const draft=writing?{origin:writing.origin,previous:writing.previous,id:writing.record.id,empty:blank(writing.record)?JSON.stringify(writing.record):null}:null
 return {view,lessonPanel,lessonBeforeSearch,diary:view===DIARY?diaryEntry?.id:null,diaryDate:diaryEntry?.date,selected:db.selected,query:search.value,draft,peek:peek?.id,
  map:view==='map'?mapPosition():null,mapOrigin:view==='map'?mapOrigin:null,
  field:journalField(t)?t.id:null,caret:journalField(t)?locationOf(t):null,
  page:$('#page').scrollTop,list:$('#list').scrollTop}
}
function records(only){
 const out=new Map()
 const add=(l,index)=>out.set(l.id,{index,ref:l,text:JSON.stringify(l)})
 if(only)add(only,db.lessons.indexOf(only))
 else{
  db.lessons.forEach(add)
  if(writing&&!out.has(writing.record.id))add(writing.record,-1)
 }
 return out
}
function capture(only,field,diaryRecord){
 if(diaryRecord)return {lessons:new Map(),at:editLocation(field),diary:{
  saved:db.diary.includes(diaryRecord),record:{...diaryRecord}
 }}

 return {lessons:records(only),categories:only?null:JSON.stringify(db.categories),quick:only?null:JSON.stringify(db.quick??null),
  sort:db.sort,design:db.design,at:editLocation(field)}
}
function recordEdit(label,work,opts={}){
 if(editingHistory||!db||restorePending)return work()
 const {only,field,typing}=opts
 const before=capture(only,field,opts.diaryRecord)
 if(opts.map)before.at.map=opts.map
 if(field&&opts.caret)before.at.caret=opts.caret
 editingHistory=true
 let result
 try{result=work()}finally{editingHistory=false}
 const after=capture(only,field,opts.diaryRecord)
 for(const [id,x] of before.lessons){
  const y=after.lessons.get(id)
  if(x.text===y?.text){before.lessons.delete(id);after.lessons.delete(id)}
 }
 for(const name of ['categories','quick','sort','design'])if(before[name]===after[name]){
  delete before[name];delete after[name]
 }
 const ids=new Set([...before.lessons.keys(),...after.lessons.keys()])
 if(opts.diaryRecord&&before.diary.saved===after.diary.saved&&Object.keys(before.diary.record).every(k=>before.diary.record[k]===after.diary.record[k]))return result
 if(!opts.diaryRecord&&!ids.size&&!['categories','quick','sort','design'].some(k=>k in before))return result
 const prev=past.at(-1),when=Date.now()
 const combine=typing&&prev?.typing===typing&&when-prev.when<900&&prev.only===only.id&&
   before.at.caret.start===before.at.caret.end&&prev.after.at.caret.end===before.at.caret.start
 const auto=label==='Automatic filing'&&prev?.label==='Adopt lesson'&&ids.size===1&&prev.after.lessons.has(only.id)
 if(combine){prev.after=after;prev.when=when}
 else if(auto)prev.after.lessons.set(only.id,after.lessons.get(only.id))
 else past.push({label,before,after,ids,typing,when,only:only?.id})
 if(past.length>150)past.shift()
 future.length=0
 // A notification can only undo the operation that produced it.
 if($('#toast button')&&!opts.notice)$('#toast').hidden=true
 return result
}
function textEdit(l,t,e,work){
 const h=rememberField(t)
 const old=h.last
 recordEdit('Edit text',work,{only:l,field:t,typing:groupKey(t,e),caret:{start:old.start,end:old.end}})
 h.last=inputState(t)
}
function restoreRecords(entry,s){
 if(s.diary){
  const {record,saved}=s.diary
  db.diary=db.diary.filter(r=>r.id!==record.id)
  if(saved)db.diary.push({...record})
  return
 }
 // Reinsert changed records in their previous order, including a draft
 // that was still empty and therefore had no entry on disk.
 const others=db.lessons.filter(l=>!entry.ids.has(l.id))
 const restored=[...s.lessons.values()].sort((a,b)=>a.index-b.index)
 for(const {ref,text,index} of restored){
  const saved=JSON.parse(text)
  for(const key of Object.keys(ref))if(!(key in saved))delete ref[key]
  Object.assign(ref,saved)
  delete ref.autoPending
  if(index>=0)others.splice(index,0,ref)
 }
 db.lessons=others
 if('categories' in s)db.categories=JSON.parse(s.categories)
 if('quick' in s)db.quick=JSON.parse(s.quick)
 if('sort' in s)db.sort=s.sort
 if('design' in s){
  if(s.design==null)delete db.design
  else db.design=s.design
  pageDesign()
 }
}
function restoreLocation(s){
 const a=s.at
 if(peek)closeInspection(false)
 endBatch()
 if(marked)clearMarks()
 writing=null
 if(a.draft){
  const record=s.lessons.get(a.draft.id)?.ref||db.lessons.find(l=>l.id===a.draft.id)||(a.draft.empty?JSON.parse(a.draft.empty):null)
  if(record&&!record.deleted)writing={...a.draft,record}
 }
 lessonPanel=a.lessonPanel;lessonBeforeSearch=a.lessonBeforeSearch;mapOrigin=a.mapOrigin;view=a.view;db.selected=a.selected;search.value=a.query
 if(view===DIARY){
  const r=s.diary?.record
  diaryEntry=db.diary.find(x=>x.id===a.diary)||(r&&!r.deleted?{...r}:blankDiary(a.diaryDate||today()))
  diaryPanel=diaryEntry.deleted?'trash':''
  diarySearch.value=''
 }
 render(false)
 if(a.map){
  filter.value=a.map.q;expanded=a.map.branch
  drawMap()
  if(dimensions){
   zoomMap(a.map.scale)
   viewport.scrollLeft=a.map.x
   $('#branchRail').scrollTop=a.map.branches
   $('#lessonRail').scrollTop=a.map.lessons
   updateLinks()
   if(a.peek&&actionElement('leaf:'+a.peek,tree))inspectLesson(a.peek)
  }
 }
 $('#list').scrollTop=a.list
 $('#page').scrollTop=a.page
 if(reading)return
 const field=a.field&&document.getElementById(a.field)
 if(field&&shown(field)){
  field.focus({preventScroll:true})
  field.setSelectionRange(a.caret.start,a.caret.end)
  if(view!==DIARY&&!writing)$('#list .selected')?.scrollIntoView({block:'nearest'})
 }else if(view==='map'&&!peek&&a.map?.index>=0&&leaves()[a.map.index]){
  leaves()[a.map.index].focus({preventScroll:true})
 }else mainFocus()
}
function runHistory(action,force=false){
 if(!db||restorePending||editingHistory)return
 const redo=action==='redo',t=document.activeElement
 fieldEpoch++
 if(!force&&localField(t)&&fieldUndo(t,redo))return
 if(dialog.open||reading?.editing||reading?.catalog?.open)return
 const from=redo?future:past,to=redo?past:future
 const entry=from.at(-1)
 if(!entry){toast(redo?'Nothing to redo':'Nothing to undo');return}
 if(reading&&(entry.label!=='Adopt lesson'||reading.mode!=='explore')){exitReading();finishLanding()}
 hideMenu()
 clearTimeout(toastTimer);$('#toast').hidden=true
 const state=redo?entry.after:entry.before
 editingHistory=true
 try{
  restoreRecords(entry,state)
  restoreLocation(state)
  save()
  from.pop();to.push(entry)
  if(reading)renderReading()
  if(entry.label!=='Edit text'&&!reading)toast(entry.label+(redo?' · Redone  ·  ⌘Z to undo':' · Undone  ·  ⇧⌘Z to redo'))
 }finally{editingHistory=false}
}
