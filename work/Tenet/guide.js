"use strict"
// Capture the static shell before the library is loaded. A same-origin frame
// lets WebKit move keyboard focus between guide controls and the practice UI.
const practiceShell=practice?'':'<!doctype html>'+document.documentElement.outerHTML
const tour=$('#tour')
const chapters=[
 ['Write a lesson','new','L','edit'],
 ['Daily lessons','daily','1','calendar'],
 ['Explore new lessons','explore','2','compass'],
 ['Mind map','map','M','map'],
 ['Search lessons','searchLessons','⇧L','search'],
 ['Find anything','commands','K','search'],
 ['New Diary Entry','diaryNew','J','diary']
]
let tourState=null
function tourButton(action,name,key='',cls=''){
 return `<button data-tour="${action}" class="${cls}">${esc(name)}${key?'<kbd>'+esc(key)+'</kbd>':''}</button>`
}
function openTour(){
 if(practice){practiceTell('topics');return}
 if(tour.open||!db||restorePending)return
 hideMenu(true)
 const origin=document.activeElement
 tourState={index:0,origin,complete:new Set(),frame:null,ready:false}
 tour.showModal()
 tourTopics()
}
function tourTopics(){
 const {complete}=tourState
 tourState.frame?.remove()
 Object.assign(tourState,{frame:null,ready:false,index:0})
 const heading=complete.size?'Practice with Tenet':'Welcome to Tenet'
 tour.innerHTML=`<div class="tourPage">
  <div class="tourMast"><div class="brand">${$('#libraryTop .brand svg').outerHTML}Tenet</div>${tourButton('exit',complete.size?'Close guide':'Skip guide','esc')}</div>
  <div class="tourIntro">
   <div class="tourWelcome"><div class="tourKicker">Interactive guide</div><h2>${heading}</h2>
    <p>Try writing a lesson, moving it on the map and finding it again. Everything you try here stays in a temporary practice library.</p>
    ${tourButton('start',complete.size?'Continue guide':'Start guide','↵','primary')}
    ${landscape(false)}
   </div>
   <div class="tourChapters"><div class="tourKicker">Choose a topic</div>
    ${chapters.map(([name,act,key,ic],i)=>`<button data-tour="step:${i+1}"><span class="tourSymbol ${complete.has(i+1)?'done':''}">${icon(complete.has(i+1)?'check':ic,19)}</span><span>${name}</span><kbd>${key}</kbd>${icon('arrow',15)}</button>`).join('')}
   </div>
  </div>
  <div class="tourHint"><kbd>↑ ↓</kbd> Choose a topic <kbd>↵</kbd> Open <kbd>⇧⌘T</kbd> Reopen guide</div>
 </div>`
 tour.querySelector('[data-tour=start]').focus()
}
function closeTour(){
 const {origin}=tourState
 tourState.frame?.remove()
 tourState=null
 tour.close();tour.innerHTML=''
 if(!focusOn(origin))mainFocus()
}
function tourStep(index){
 if(index<1)return tourTopics()
 if(index>chapters.length)return finishTour()
 const s=tourState
 s.index=index
 if(!s.frame){
  tour.innerHTML=`<div class="tourPractice">
   <div class="tourCoach">
    <div class="tourNumber"></div>
    <div class="tourTask" aria-live="polite"></div>
    <div class="tourAssist"></div>
    ${tourButton('exit','End guide','⌘.','tourEnd')}
   </div>
   <div class="tourWindow"></div>
   <div class="tourNav">${tourButton('topics','All topics')}<div class="tourSteps"></div><span class="tourFocus"><kbd>F6</kbd> Switch focus</span>${tourButton('back','Back','⌘←')}${tourButton('next','Next topic','⌘→','primary')}</div>
  </div>`
  const frame=document.createElement('iframe')
  s.frame=frame
  frame.title='Tenet practice library'
  frame.srcdoc=practiceShell
  tour.querySelector('.tourWindow').append(frame)
  sizeTour()
 }
 const [name,,key]=chapters[index-1]
 tour.querySelector('.tourNumber').innerHTML=`<div class="tourKicker">Practice · ${index} / ${chapters.length}</div><b>${name}</b> <kbd>${key}</kbd>`
 tour.querySelector('.tourPractice').classList.remove('achieved')
 tour.querySelector('.tourTask').textContent='Opening practice library…'
 tour.querySelector('.tourAssist').innerHTML=''
 tour.querySelector('[data-tour=next]').firstChild.textContent=index===chapters.length?'Finish':'Next topic'
 tour.querySelector('.tourSteps').innerHTML=chapters.map(([title],i)=>`<button data-tour="step:${i+1}" title="${title}" aria-label="${title}" ${index===i+1?'aria-current="step"':''}></button>`).join('')
 if(s.ready)showPractice()
}
function sizeTour(){
 const f=tourState?.frame
 if(!f)return
 const {clientWidth:w,clientHeight:h}=f.parentElement
 const scale=Math.min(1,w/890,h/575)
 if(!scale)return
 f.style.cssText='width:'+Math.ceil(w/scale)+'px;height:'+Math.ceil(h/scale)+'px;transform:scale('+scale+')'
}
window.addEventListener('resize',sizeTour)
function toPractice(type,action){
 const s=tourState
 if(s?.ready&&s.frame?.contentWindow)s.frame.contentWindow.postMessage({type,action,step:s.index},'*')
}
function showPractice(){
 sizeTour()
 tourState.frame.focus({preventScroll:true})
 toPractice('step')
}
function finishTour(){
 tourState.frame?.remove()
 Object.assign(tourState,{frame:null,ready:false,index:chapters.length+1})
 tour.innerHTML=`<div class="tourPage"><div class="tourMast"><div class="brand">${$('#libraryTop .brand svg').outerHTML}Tenet</div>${tourButton('exit','Close guide','esc')}</div><div class="tourFinish"><div class="tourKicker">End of guide</div><h2>Make Tenet your own</h2><p>Your practice library has been cleared. Use <kbd>L</kbd> on Home to write a lesson or <kbd>⌘2</kbd> to explore. Return Home with <kbd>⌘0</kbd>.</p><p>Tenet saves your lessons on this Mac. You can export a backup in Settings.</p><div>${tourButton('topics','Review topics')}${tourButton('exit','Finish guide','↵','primary')}</div>${landscape(true)}</div><div class="tourHint">Reopen the guide from Home or press <kbd>⇧⌘T</kbd>.</div></div>`
 tour.querySelector('.primary').focus()
}
function tourAction(action){
 if(!tourState)return
 const [name,key]=action.split(':')
 const s=tourState
 if(name==='exit')return closeTour()
 if(name==='topics')return tourTopics()
 if(name==='start')return tourStep(chapters.findIndex((_,i)=>!s.complete.has(i+1))+1||1)
 if(name==='step')return tourStep(Number(key))
 if(name==='next'||name==='back')return tourStep(s.index+(name==='next'?1:-1))
 if(name==='assist'){s.frame.focus({preventScroll:true});toPractice('assist',key)}
}
tour.addEventListener('click',e=>{
 const b=e.target.closest('[data-tour]')
 if(b)tourAction(b.dataset.tour)
})
tour.addEventListener('cancel',e=>{e.preventDefault();closeTour()})
function tourCommand(action){
 if(action==='tour')return tourTopics()
 const s=tourState
 if(s?.frame&&s.ready){
  if(document.activeElement!==s.frame)s.frame.focus({preventScroll:true})
  toPractice('command',action)
 }else if(s?.index===0){
  const step=chapters.findIndex(c=>c[1]===action)
  if(step>=0)tourStep(step+1)
 }
}
function tourKeys(e){
 const t=document.activeElement,k=e.key
 if(e.metaKey&&k==='.') {e.preventDefault();return closeTour()}
 if(e.metaKey&&e.shiftKey&&k.toLowerCase()==='t'){e.preventDefault();return tourTopics()}
 if(e.metaKey&&tourState.frame&&(k==='ArrowLeft'||k==='ArrowRight')){
  e.preventDefault();return tourAction(k==='ArrowLeft'?'back':'next')
 }
 if(e.metaKey||e.ctrlKey||e.altKey)return
 e.preventDefault()
 if(k==='Escape')return closeTour()
 if(k==='Enter'||k===' '){if(!e.repeat&&t.matches('button'))t.click();return}
 if(k==='Tab'||k.startsWith('Arrow')){
  const choices=k==='Tab'?controls(tour):[...tour.querySelectorAll('.tourChapters button,.tourFinish button,.tourNav button')]
  cycle(choices,t,k==='ArrowLeft'||k==='ArrowUp'||k==='Tab'&&e.shiftKey?-1:1)
 }
 if(k==='F6'&&tourState.frame){tourState.frame.focus();toPractice('focus')}
}

// Practice runs a separate copy of the interface. Only guide controls and
// progress pass between frames. Persistence and native services stop here.
let exercise=null,checkTimer
function practiceTell(type,extra={}){
 window.parent.postMessage({type,step:exercise?.index,...extra},'*')
}
function practiceMessage(action,payload){
 if(action==='load'){
  const sample=fresh()
  sample.lessons.forEach(l=>{l.sample=false})
  receive('load',JSON.stringify(sample))
 }else if(action==='ready')practiceTell('ready')
 else if(action==='save'){
  queueMicrotask(()=>receive('saved',{revision:payload.revision,error:''}))
  schedulePracticeCheck()
 }else if(action!=='log')toast('This action is available outside practice.')
}
function beginExercise(index){
 hideMenu()
 if(dialog.open)dialog.close()
 if(carry)cancelCarry()
 if(reading)exitReading()
 endBatch();go(HOME);finishLanding()
 clearHistory()
 exercise={index,initial:new Map(active().map(l=>[l.id,l.category]))}
 if(index===7||index>=2&&index<=5)command(chapters[index-1][1])
 exercise.first=reading?.items[0]?.id
 if(index===4)focusOn(leaves()[0])
 else mainFocus()
 checkPractice()
}
function tryExample(){
 if(!writing)return
 const t=$('#title')
 if(!t.value.trim()){
  t.value='Pause before replying'
  t.dispatchEvent(new Event('input',{bubbles:true}))
 }
 focusOn(t)
}
function schedulePracticeCheck(){
 if(!practice||!exercise)return
 clearTimeout(checkTimer)
 checkTimer=setTimeout(checkPractice,0)
}
function checkPractice(){
 const s=exercise
 if(!s)return
 const report=(instruction,assist='',label='',target=null,done=false)=>{
  document.querySelectorAll('.tourTarget').forEach(el=>el.classList.remove('tourTarget'))
  if(!done&&target)target.classList.add('tourTarget')
  s.done=done
  const key=JSON.stringify([instruction,assist,done])
  if(key===s.last)return
  s.last=key
  practiceTell('coach',{instruction,assist,label,done})
 }
 const success=msg=>report(msg,'','',null,true)
 const reset=()=>report('You can explore freely or return to this exercise.','reset','Try again')
 if(s.done)return
 switch(s.index){
 case 1:
  if(writing){
   if(blank(writing.record))return report('Give the lesson a title. A few words are enough.','example','Use example',$('#title'))
   return report('Notes are optional. Press Esc or choose Done to return Home.','','',actionElement('finishPage'))
  }
  if(active().some(l=>!s.initial.has(l.id)))return success('Saved in practice. In your own library, Tenet saves as you type.')
  if(view!==HOME||reading)return reset()
  return report('On Home, press L or choose New Lesson to open a blank page.','','',actionElement('new',home))
 case 2:
  if(reading?.mode!=='daily')return reset()
  if(reading.index||reading.items[0]?.id!==s.first)return success('Daily lessons are read-only reminders from your library. Press R for another set.')
  return report('Review your own lessons one at a time. Press → or choose Next.','','',actionElement('readNext',reader))
 case 3:
  if(active().some(l=>l.inspiration&&!s.initial.has(l.id)))return success('You now have an editable copy. Press B to browse all 250 reflections or P to choose a person.')
  if(reading?.mode!=='explore')return reset()
  if(reading.catalog?.open)return report('Choose a reflection and press Return to read it.')
  if(reading.editing)return report('Make it yours, then press ⌘Return to adopt it.','','',actionElement('adopt',reader))
  return report('Choose Adopt (A) to save a copy, or Personalize (E) to edit it first.','','',actionElement('adopt',reader))
 case 4:
  if(active().some(l=>s.initial.has(l.id)&&s.initial.get(l.id)!==l.category))return success('Lesson moved. Space selects multiple lessons. A selects the whole branch. Z undoes a move.')
  if(view!=='map'||reading)return reset()
  if(dialog.open&&$('#singleChoices'))return report('Choose another category with the arrow keys and press Return.')
  if(dialog.open)return reset()
  return report('Open Mind map from Search lessons or press M. Drag a lesson to a category or press ⇧M to move it.','','',leaves()[0])
 case 5:
  if(future.at(-1)?.label==='Toggle star')return success('Undone. Use ⇧⌘Z to redo. These shortcuts work for edits, moves and deletions too.')
  if(past.at(-1)?.label==='Toggle star')return report('Now undo that change with ⌘Z.','undo','Undo')
  if(view!=='all'||reading||!active().length)return reset()
  return report('⇧L searches lessons from Home. Use @ to filter by category. Press Return to open a lesson. Click its star or press ⌘D.','','',actionElement('star',$('main')))
 case 7:
  if(view!==DIARY)return reset()
  if(diaryEntry.text.trim())return success('Saved in practice. Press ⌘↵ for another entry or ⇧⌘J to search the diary. Diary entries stay out of lessons and AI grouping.')
  return report('J on Home starts a fresh entry. Write a few words about today.','','',diaryText)
 case 6:
  if(view==='map')return success('You found the map. Press 0 for Home and ? for shortcuts.')
  if(dialog.open&&$('#query'))return report('Type “Mind map” and press Return to open it.','','',$('#query'))
  if(dialog.open)return reset()
  return report(view===HOME?'On Home, press K to find a command or lesson by name.':'Press ⌘K to find a command or lesson by name.','commands','Open commands',actionElement('commands',home))
 }
}
function practiceKeys(e){
 schedulePracticeCheck()
 let action
 if(e.metaKey&&e.key==='.')action='exit'
 if(e.metaKey&&e.key==='ArrowRight')action='next'
 if(e.metaKey&&e.key==='ArrowLeft')action='back'
 if(e.key==='F6'){if(exercise)exercise.focus=document.activeElement;action='nav'}
 if(e.key==='Escape'&&view===HOME&&!reading&&!dialog.open&&menu.hidden)action='topics'
 if(!action)return false
 e.preventDefault()
 if(!e.repeat)practiceTell(action)
 return true
}
if(practice){
 document.body.classList.add('practicing')
 for(const type of ['click','input','pointerup'])document.addEventListener(type,schedulePracticeCheck,true)
}
window.addEventListener('message',e=>{
 const m=e.data
 if(!m)return
 if(practice){
  if(e.source!==window.parent)return
  if(m.type==='step')return beginExercise(m.step)
  if(m.step!==exercise?.index)return
  if(m.type==='focus')return focusOn(exercise.focus)||mainFocus()
  if(m.type==='command')return command(m.action)
  if(m.type==='assist'){
   if(m.action==='reset')return beginExercise(m.step)
   if(m.action==='example')return tryExample()
   command(m.action)
  }
  return
 }
 const s=tourState
 if(!tour.open||!s?.frame||e.source!==s.frame.contentWindow)return
 if(m.type==='ready'){s.ready=true;showPractice();return}
 if(m.step!==s.index)return
 if(['topics','next','back','exit'].includes(m.type))return tourAction(m.type)
 if(m.type==='nav')return focusOn(tour.querySelector('[data-tour=next]'))
 if(m.type==='coach'){
  if(m.done)s.complete.add(s.index)
  tour.querySelector('.tourPractice').classList.toggle('achieved',m.done)
  tour.querySelector('.tourTask').textContent=m.instruction
  tour.querySelector('.tourAssist').innerHTML=m.assist?tourButton('assist:'+m.assist,m.label):''
  sizeTour()
  tour.querySelectorAll('.tourSteps button').forEach((el,i)=>el.classList.toggle('done',s.complete.has(i+1)))
 }
})
