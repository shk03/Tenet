"use strict"
// A blank page lives outside the library until it contains text.
let writing=null,menuAnchor=null,dialogOrigin=null
const shown=e=>!!e&&e.isConnected&&!e.disabled&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'
const controls=root=>[...root.querySelectorAll('button,input,textarea,[tabindex="0"]')].filter(shown)
const actionElement=(key,root=document)=>[...root.querySelectorAll('[data-act]')].find(b=>b.dataset.act===key&&shown(b))
function focusOn(e){
 if(!shown(e))return false
 e.focus({preventScroll:true})
 if(e!==document.activeElement)return false
 e.scrollIntoView({block:'nearest',inline:'nearest'})
 return true
}
function mainFocus(){
 if(dialog.open)return focusOn(controls(dialog)[0])
 if(reading)return reader.focus()
 if(view===HOME)return homeFocus()
 if(view===DIARY)return diaryFocus()
 if(batch)return focusOn(listRow(batch.cursor))
 if(lessonPanel&&!categoryPanel.hidden)return focusOn(categoryQuery)
 if(view!=='map'&&!lessonPanel)return focusOn($('#title'))||focusOn($('article .empty button'))
 if(peek)return focusOn($('#backMap'))
 if(view==='map')return focusOn(actionElement('branch:'+expanded,tree))||focusOn($('#tree .root'))||focusOn(filter)
 return focusOn($('#list .selected'))||focusOn($('#title'))||focusOn(search)
}
function syncPage(){
 if(!writing)return
 const l=writing.record
 const i=db.lessons.indexOf(l)
 if(blank(l)){
  if(i>=0)db.lessons.splice(i,1)
  db.selected=writing.previous
 }else{
  if(i<0)db.lessons.unshift(l)
  db.selected=l.id
 }
}
function leavePage(group=true){
 if(!writing)return
 syncPage()
 const finished=writing.record
 writing=null
 if(group&&!blank(finished)&&finished.category==='none')queueGrouping(finished)

}
function returnFromPage(){
 if(!writing)return
 const {origin}=writing
 leavePage()
 go(origin==='map'?'map':HOME);mainFocus()
}
function newLesson(){
 endBatch()
 lessonPanel=false
 const origin=writing?writing.origin:(view===HOME||view===DIARY)?'all':view
 const old=writing?.record
 if(old&&blank(old)){
  meta();resize();focusOn($('#title'));return
 }
 leavePage()
 const resume=db.quick
 const initial=old?.category||(['all','stars','trash','map'].includes(origin)?'none':origin)
 const record={id:uid(),title:resume?.title||'',principle:resume?.principle||'',sections:[plainSection()],star:resume?.star??(origin==='stars'),category:resume?.category||initial,date:today(),updated:Date.now(),deleted:0,sample:false}
 writing={origin,record,previous:db.selected}

 search.value=''
 view='all'
 if(resume){db.quick=null;save()}
 $('#list').scrollTop=0
 render()
 const title=$('#title')
 focusOn(title);title.setSelectionRange(title.value.length,title.value.length)
 $('#page').scrollTop=0
}
function hideMenu(restore=false){
 if(menu.hidden)return
 menu.hidden=true;updateHints()
 if(restore)focusOn(menuAnchor)
}
function rememberDialogOrigin(){
 dialogOrigin=document.activeElement
}
dialog.addEventListener('close',()=>{
 if(dialog.open)return
 if(document.activeElement===document.body||!shown(document.activeElement)){
  if(!focusOn(dialogOrigin)&&!focusOn(actionElement(dialogOrigin?.dataset.act)))mainFocus()
 }
 dialogOrigin=null
})
// Walk the displayed list, including its current sort, filters and search.
function stepLesson(direction){
 if(batch){
  const rows=visible(),next=rows[rows.findIndex(l=>l.id===batch.cursor)+direction]
  if(next){batch.cursor=next.id;focusOn(listRow(next.id))}
  return
 }
 if(peek)return stepInspection(direction)
 if(view==='map')return
 const from=document.activeElement
 const field=from.matches('article textarea')?from.id:null
 const rows=visible()
 const i=rows.indexOf(current())
 const target=i<0?(direction>0?rows[0]:rows.at(-1)):rows[i+direction]
 if(!target){
  toast(!rows.length?'No lessons in this view':direction<0?'First lesson in this list':'Last lesson in this list')
  return
 }
 flush()
 leavePage()
 openLesson(target.id)
 if(from===search)focusOn(search)
 else if(field)focusOn(document.getElementById(field))||focusOn($('#title'))
 else mainFocus()
}
function showShortcuts(){
 const sections=[
  ['Navigate',[['Daily lessons / Explore','1 / 2'],['New lesson / diary entry','L / J'],['Search lessons / diary','⇧L / ⇧J'],['Open Lessons / Diary','⌘L / ⌘J'],['Mind map','M'],['Search this view','F or /'],['Commands','K'],['Starred / Categories','5 / G'],['Previous / next lesson or entry','[ / ]'],['Home / Back','0 / esc'],['Settings / Guide',', / T'],['Shortcuts','?']]],
  ['Daily & Explore',[['Refresh selection','R'],['Previous / next','← / →'],['Show or hide notes','N'],['Browse all / By person','B / P'],['Personalize / Adopt','E / A'],['Undo adoption','Z'],['Save personalized lesson','⌘↵'],['Finish or go forward','↵'],['Close or go back','esc']]],
  ['Writing & editing',[['Title to principle','↵'],['New line in title','⇧↵'],['Add heading','⇧⌘H'],['Move section from heading','⌥↑ / ↓'],['New item in this notebook','⌘↵'],['Go to diary date','⇧⌘D'],['Undo / Redo','⌘Z / ⇧⌘Z'],['Move to Trash','⌘⌫'],['Shortcuts / Guide','⌘/ / ⇧⌘T'],['Export backup','⇧⌘E']]],
  ['Search & organize',[['Preview / Open','↑ ↓ / ↵'],['Close search','esc'],['Move / Star lesson','⇧M / D'],['Select one / all','space / A'],['Filter by category','@ or ⌘G'],['Select a range','⇧↑ / ↓'],['New category','⇧⌘N'],['Category 1–9','⌥⌘1–9'],['Previous / next category','⌥⌘↑ / ↓'],['Group with AI on map','⇧⌘G'],['Next pane / control','F6 / tab']]]
 ]
 modal('Keyboard shortcuts','<p>On Home, L and J start new pages. Use ⌘L and ⌘J to switch notebooks, then ⌘Return to start another page. While typing, use ⇧⌘L or ⇧⌘J to search.</p><div class="guide">'+sections.map(([title,rows])=>'<section><div class="eyebrow">'+title+'</div>'+rows.map(([text,key])=>'<div class="shortcut">'+text+'<kbd>'+key+'</kbd></div>').join('')+'</section>').join('')+'</div>'+button('close','Done','','primary'))
}
function palette(onlyCategories=false){
 const l=current()
 const items=[['home','Home','home','⌘0'],['daily','Daily lessons','calendar','⌘1'],['explore','Explore new lessons','compass','⌘2'],['map','Mind map','map','⌘M'],['new','New lesson','plus',view===DIARY||view===HOME||view==='map'?'L':'⌘↵'],['all','Lessons','book','⌘L'],['stars','Starred','star','⌘5'],['categories','Go to category','folder','⌘G'],['searchLessons','Search lessons','search','⇧⌘L'],['searchDiary','Search diary entries','search','⇧⌘J'],['find','Search current view','search','⌘F'],['category','New category','plus','⇧⌘N']]
 items.push(['diary','Diary today','diary','⌘J'],['diaryDate','Go to diary date','calendar','⇧⌘D'],['diaryNew','New diary entry','plus',view===DIARY?'⌘↵':'J'])
 if(view===DIARY&&diaryEntry?.text.trim()&&!diaryEntry.deleted)items.push(['diaryAction:date','Change entry date','calendar'],['diaryAction:remove','Move diary entry to Trash','trash','⌘⌫'])
 if(view===DIARY)items.push(['previousLesson','Previous diary entry','back','⌘['],['nextLesson','Next diary entry','arrow','⌘]'])
 if(!practice)items.push(['tour','Interactive guide','book','⇧⌘T'])
 if(past.length)items.push(['undo','Undo · '+past.at(-1).label,'back','⌘Z'])
 if(future.length)items.push(['redo','Redo · '+future.at(-1).label,'arrow','⇧⌘Z'])
 items.push(['allIdeas','Browse all 250 reflections','book'],['peopleIdeas','Explore by person','people'])
 if(batch)items.unshift(['pickCategory','Move selected lessons','folder','⇧⌘M'])
 if(canSelect()&&visible().length)items.push(['selectRows',batch?'Cancel selection':'Select lessons to move','check','Space'],['selectAll','Select all listed lessons','book','⌘A'])
 if(view==='map'&&!peek&&dimensions)items.push(['moveBranch','Select lessons in this category','check'])
 if(view!=='map'&&l&&!writing)items.push(['previousLesson','Previous lesson','back','⌘['],['nextLesson','Next lesson','arrow','⌘]'])
 if(l&&!l.deleted){
  items.push(['pickCategory','Move to category','folder','⇧⌘M'],['star',l.star?'Unstar lesson':'Star lesson','star','⌘D'],['date','Edit date','calendar'],['addHeading','Add heading','plus','⇧⌘H'],['copy','Copy as text','copy'],['duplicate','Duplicate lesson','copy'],['remove','Move to Trash','trash','⌘⌫'])
 }
 if(l?.deleted)items.push(['restore','Restore lesson','restore'],['delete','Delete forever…','trash'])
 if(lessonPanel)items.push(['sort','Sort lessons','sort'])
 if(view==='map'){
  items.push(['aiGroup','Group with AI','spark','⇧⌘G'],['fit','Fit map','expand'],['maphelp','About the mind map','info'])
  if(placements().length)items.push(['fileIdeas','Review suggestions','spark'])
 }
 items.push(['aiSuggest','Suggest category changes with Luna','spark'],['aiSettings','Smart grouping · OpenAI settings','spark'],['trash','Trash','trash'],['settings','Settings','settings','⌘,'],['shortcuts','Keyboard shortcuts','keys','⌘/'],['export','Export backup','export','⇧⌘E'],['import','Restore backup…','import'],['samples','Manage starter lessons','book'])
 for(let c of db.categories){
  items.push(['view:'+c.id,c.name,c.symbol,'Category'])
  items.push(['edit:'+c.id,'Edit category · '+c.name,'edit'])
 }
 for(let x of active().sort((a,b)=>b.updated-a.updated))items.push(['jump:'+x.id,x.title||'Untitled lesson','book',category(x.category).name,[x.principle,noteText(x)].join(' ')])
 if(onlyCategories){
  items.length=0
  db.categories.forEach((c,i)=>items.push(['view:'+c.id,c.name,c.symbol,i<9?'⌥⌘'+(i+1):'']))
  items.push(['category','New category','plus','⇧⌘N'],['aiSuggest','Suggest category changes with Luna','spark'])
 }
 modal(onlyCategories?'Go to category':'Commands','<input class="input" type="text" id="query" aria-label="Find a command, category or lesson" placeholder="Find a command, category or lesson…" spellcheck="false"><div id="matches"></div>')
 const input=$('#query'),out=$('#matches')
 if(onlyCategories)input.placeholder='Type a category name…'
 function update(){
  const q=input.value.toLowerCase().trim().split(/\s+/)
  const filtered=items.filter(([,name,,,extra])=>q.every(t=>(name+' '+(extra||'')).toLowerCase().includes(t)))
  out.innerHTML=filtered.map(([key,name,ic,hint],i)=>`<button class="option ${i?'':'picked'}" data-run="${key}">${icon(ic,16)}<span class="trim">${esc(name)}</span><kbd>${esc(hint||'')}</kbd></button>`).join('')||'<p>No results</p>'
  out.scrollTop=0
 }
 out.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const key=b.dataset.run
  dialog.close()
  focusOn(dialogOrigin)
  if(onlyCategories&&key.startsWith('view:'))return visitCategory(key.slice(5))
  command(key,key==='sort'?actionElement('sort'):null)
 }
 input.oninput=update;update();focusOn(input)
}
function command(action,anchor){
 finishLanding()
 if(carry)cancelCarry()
 if(tour.open)return tourCommand(action)
 if(action==='tour')return openTour()
 if(practice){
  if(['import','export','folder','copy','readingSource','aiKey','aiSettings','aiSuggest','aiKeyPage','aiTest','source'].includes(action.split(':')[0])){
   toast('This action is available outside practice.');return
  }
  schedulePracticeCheck()
 }
 if(dialog.open&&$('#query')&&['searchLessons','searchDiary','map','all','diary','new','diaryNew'].includes(action))dialog.close()
 if(action==='undo'||action==='redo')return runHistory(action)
 if((action==='allIdeas'||action==='peopleIdeas')&&!dialog.open){
  if(reading?.editing)return
  if(reading?.mode!=='explore')openReading('explore')
  return openCatalog(action==='peopleIdeas'?'people':'all')
 }
 if(view===HOME&&!reading&&['daily','explore','new','diaryNew','searchLessons','searchDiary'].includes(action))homeChoice=action
 if(reading?.catalog?.open&&action==='find'){const t=$('#catalogQuery');t.focus();t.select();return}
 if(action==='selectAll')return selectAll()
 if(reading&&!dialog.open){
  if(reading.editing)return readAction(...action.split(':'))
  if(action==='shortcuts')return showShortcuts()
  if(action==='home')return exitReading(true)
  if(action==='find'){
   exitReading();finishLanding();go('all',db.selected,true)
  }else if(['searchLessons','searchDiary','diary','diaryNew','diaryDate','all','stars','map','new','categories','navCategory','commands','settings'].includes(action.split(':')[0]))exitReading()
  else return readAction(...action.split(':'))
 }
 if(!dialog.open&&db){
  if(view===DIARY&&diaryCommand(action))return
  if((view===HOME||batch||view==='map'&&!peek)&&['star','trashShortcut','addHeading','remove','duplicate','date'].includes(action))return
  if(view===HOME&&['previousLesson','nextLesson','pickCategory'].includes(action))return
  if(view==='map'&&!peek&&action==='pickCategory'){hideMenu();return mapPicker()}
  if(writing&&['previousLesson','nextLesson'].includes(action))return
  if(batch&&['diary','diaryNew','daily','explore','category','edit','settings','aiSuggest','import','order','clear'].includes(action.split(':')[0]))cancelBatch()
  if(action==='pickCategory'&&canSelect()&&!batch&&document.activeElement.matches('.lesson')&&rowID(document.activeElement)!==db.selected)openLesson(rowID(document.activeElement))
 }
 if(peek&&!dialog.open&&['new','map','navCategory','categories','find'].includes(action.split(':')[0]))closeInspection()
 const from=document.activeElement,wasMenu=!menu.hidden,origin=wasMenu?menuAnchor:from
 if(dialog.open&&!anchor)return
 if(action==='trashShortcut'){
  if(!db||!current()||current().deleted||!menu.hidden||from.closest('#map,#lessonCategories,#lessonTabs')||from===search)return
  if(from.matches('.lesson')&&from.dataset.act!=='open:'+current().id)openLesson(from.dataset.act.slice(5))
  action='remove'
 }
 const [act]=action.split(':')
 if(wasMenu)focusOn(menuAnchor)
 dispatchAction(action,anchor)
 if(reading||!db||dialog.open||!menu.hidden||restorePending)return
 if(act==='remove'&&!current()&&focusOn($('#toast button')))return
 if(['all','showAll','none','stars','trash','view','map','order','restore','delete','remove','clean'].includes(act)){mainFocus();return}
 if(act==='leaf'||act==='backMap')return
 if(act==='open'&&!batch){focusOn($('#title'));return}
 if(document.activeElement===document.body||!shown(document.activeElement)){
  if(!focusOn(origin)&&!focusOn(actionElement(origin?.dataset.act)))mainFocus()
 }
}
function cycle(items,from,step){
 if(!items.length)return
 const i=items.indexOf(from)
 focusOn(items[(i<0?(step<0?items.length-1:0):(i+step+items.length)%items.length)])
}
function highlight(container,step){
 let rows=controls(container)
 if(!rows.length)return
 const current=container.querySelector('.picked')
 current?.classList.remove('picked')
 const item=rows[(rows.indexOf(current)+step+rows.length)%rows.length]
 item.classList.add('picked')
 item.scrollIntoView({block:'nearest'})
}
function spatial(items,from,key){
 const center=e=>{let b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}
 const [x,y]=center(from),vertical=['ArrowDown','ArrowUp'].includes(key)
 let best=Infinity,next
 for(let b of items){
  const [u,v]=center(b)
  const advance=(vertical?v-y:u-x)*(['ArrowLeft','ArrowUp'].includes(key)?-1:1)
  if(advance<2)continue
  const side=Math.abs(vertical?u-x:v-y)
  const score=advance+side*2.6
  if(score<best){best=score;next=b}
 }
 focusOn(next)
}
function jumpPane(step){
 if(peek){if(document.activeElement.closest('main'))focusOn(actionElement('leaf:'+peek.id,tree));else focusOn($('#backMap'));return}
 const zones=view==='map'?['#mapHeader','#tree','#mapFooter']:!lessonPanel?['#libraryTop','article']:['#library','main']
 const i=zones.findIndex(s=>document.activeElement.closest(s))
 const next=zones[(i+step+zones.length)%zones.length]
 if(next==='#library'&&batch)return mainFocus()
 const target={'#library':categoryPanel.hidden?'#search':'#categoryQuery','#libraryTop':'#libraryTop button','article':'#title','main':batch?'#bulkChoices input':'#title','#mapHeader':'#filter','#tree':'#tree .branch[aria-expanded=true]','#mapFooter':'#fit'}[next]
 if(!focusOn($(target)))focusOn(controls($(next))[0])
}
// Bare keys are for navigation only. Inputs, dialogs, menus and the
// personalization form own all printable characters.
function plainShortcut(e,t){
 if(e.metaKey||e.altKey||e.ctrlKey||dialog.open||!menu.hidden||reading?.editing||
    t.matches('input,textarea,select')||t.isContentEditable)return false
 const k=e.key.toLowerCase()
 if(!reading&&view===HOME)return false
 let act=navigationAction(e)
 if(k==='0')act='home'
 if(k==='g')act='categories'
 if(reading){
  if(k==='n')return false // Notes
  if(k==='r')act='refreshRead'
  if(k==='z'){
   const edit=(e.shiftKey?future:past).at(-1)
   if(reading.mode!=='explore'||edit?.label!=='Adopt lesson')return false
   act=e.shiftKey?'redo':'undo'
  }
 }else{
  if(k==='z')act=e.shiftKey?'redo':'undo'
  if(k==='['||k===']')act=k==='['?'previousLesson':'nextLesson'
  if(view!==DIARY){
   if(k==='d')act='star'
   if(k==='a'&&(canSelect()||view==='map'&&!peek))act='selectAll'
  }
 }
 if(!act)return false
 e.preventDefault()
 if(!e.repeat)command(act)
 return true
}
function keyboard(e){
 if(e.isComposing||e.keyCode===229||e.defaultPrevented)return
 if(tour.open)return tourKeys(e)
 if(e.metaKey&&e.shiftKey&&e.key.toLowerCase()==='t'){e.preventDefault();command('tour');return}
 if(practice&&practiceKeys(e))return
 finishLanding()
 if(carry?.moved){cancelCarry();if(e.key==='Escape'){e.preventDefault();return}}
 const t=document.activeElement,k=e.key,back=e.shiftKey?-1:1
 const arrow=k.startsWith('Arrow'),vertical=k==='ArrowUp'||k==='ArrowDown',delta=k==='ArrowUp'||k==='ArrowLeft'?-1:1
 const stop=()=>e.preventDefault()
 if(e.metaKey&&!e.ctrlKey&&!e.altKey&&k.toLowerCase()==='z'){
  stop();command(e.shiftKey?'redo':'undo');return
 }
 document.body.classList.add('keyboard')
 if(e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey){
  const act=({0:'home',1:'daily',2:'explore',m:'map',l:'all',5:'stars',j:'diary',n:'new',g:'categories',k:'commands',f:'find','/':'shortcuts',a:'selectAll'})[k.toLowerCase()]
  if(act&&!(act==='selectAll'&&t.matches('input,textarea'))){
   stop();if(!e.repeat)command(act);return
  }
 }
 if(e.metaKey&&e.shiftKey&&!e.ctrlKey&&!e.altKey){
  const act=({l:'searchLessons',j:'searchDiary',m:'pickCategory',d:'diaryDate'})[k.toLowerCase()]
  if(act){stop();if(!e.repeat)command(act);return}
 }
 if(db&&plainShortcut(e,t))return
 if(reading&&!dialog.open)return readingKeys(e)
 if(pickerKeys(e,t))return
 if(!menu.hidden){
  if(k==='Escape'){stop();hideMenu(true);return}
   if(arrow||k==='Tab'){stop();cycle(controls(menu),t,k==='Tab'?back:delta);return}
   if(k==='Enter'||k===' '){stop();t.click();return}
   if(!e.metaKey&&k.length===1){stop();focusOn(controls(menu).find(b=>b.innerText.toLowerCase().startsWith(k.toLowerCase())));return}
 }
 if(k==='Tab'){
  stop()
  const items=controls(dialog.open?dialog:document)
  cycle(items,t,back)
  return
 }
 if(dialog.open){
  if(k==='Escape'){stop();dialog.close();return}
  if(t.id==='query'&&(vertical||k==='Enter')){
   stop();if(vertical)highlight($('#matches'),delta);else $('#matches .picked')?.click()
   return
  }
  if(e.metaKey&&k==='Enter'&&$('dialog [data-act=submit]')){stop();$('dialog [data-act=submit]').click();return}
  if(arrow&&t.closest('.swatches')){stop();spatial(controls(t.closest('.swatches')),t,k);return}
  if(vertical&&!t.matches('input:not([type=checkbox])')){stop();cycle(controls(dialog),t,delta);return}
  if(k==='Enter'&&t.type==='checkbox'){stop();t.click();return}
  if(k==='Enter'&&t.matches('button')){stop();t.click()}
  return
 }
 if(!db)return
 if(t.closest('#libraryTop')&&arrow&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  stop();if(vertical)mainFocus();else cycle(controls($('#libraryTop')),t,delta);return
 }
 if(view===DIARY)return diaryKeys(e,t)
 if(e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&(k==='['||k===']')){
  stop();command(k==='['?'previousLesson':'nextLesson');return
 }
 if(e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&['Delete','Backspace'].includes(k)&&t!==search&&t!==filter){
  stop();if(!e.repeat)command('trashShortcut');return
 }
 if(e.metaKey&&e.altKey&&!e.ctrlKey&&!e.shiftKey&&(vertical||/^Digit[1-9]$/.test(e.code))){
  stop()
  navigateCategory(vertical?(delta<0?-1:0):Number(e.code.slice(5)))
  return
 }
 if(view==='map'&&e.metaKey&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&k.toLowerCase()==='g'){
  stop();if(!e.repeat)command('aiGroup');return
 }
 if(e.metaKey&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&k.toLowerCase()==='h'){
  stop();if(!e.repeat)command('addHeading');return
 }
 if(e.metaKey&&!e.altKey&&!e.ctrlKey&&!e.shiftKey&&k==='Enter'&&view!==HOME&&view!=='map'){stop();if(!e.repeat)command('new');return}
 // Some keyboard layouts require Option to type @.
 if(t===search&&!search.value&&k==='@'&&!e.metaKey&&!e.ctrlKey&&!$('#categoryFilter').hidden){
  stop();command('categories');return
 }
 if(e.metaKey||e.altKey||e.ctrlKey)return
 if(view===HOME)return homeKey(e)
 if(lessonPanel&&filterKeys(e,t))return
 if(mapKeys(e,t)||batchKeys(e,t,k))return
 if(k==='F6'){stop();jumpPane(back);return}
 if(k==='Escape'){
  stop()
  if(peek){closeInspection();return}
  if(writing){returnFromPage();return}
  if(view==='map'&&filter.value){filter.value='';drawMap();focusOn(filter);updateHints();return}
  if(batch){cancelBatch();return}
  if(view==='map'&&mapOrigin){command('backToSearch');return}
  if(lessonPanel){closeLessonSearch();return}
  command('home')
  return
 }
 if(t===search&&(vertical||k==='Enter')){
  stop()
  if(batch){mainFocus();return}
  const rows=visible(),i=rows.indexOf(current())
  if(i<0)return
  if(k==='Enter')command('open:'+rows[i].id)
  else mainFocus()
  return
 }
 if(t===filter&&(vertical||k==='Enter')){
  stop();focusOn($('#tree .mapLesson')||$('#tree .root'));return
 }
 if(t.matches('textarea,input'))return
 if(t.matches('.lesson')&&canSelect()&&!batch&&(k===' '||e.shiftKey&&vertical)){
  stop()
  const rows=visible(),i=rows.findIndex(l=>l.id===rowID(t))
  const id=vertical?(rows[i+delta]||rows[i]).id:rowID(t)
  if(!e.repeat||vertical)beginBatch(id,false,e.shiftKey)
  return
 }
 if(k==='u'&&shown($('#toast button'))){stop();$('#toast button').click();if(view!=='map')mainFocus();return}
 if(k==='Enter'&&t.matches('button')){stop();t.click();return}
 if(t.closest('#tree')&&arrow){
  stop()
  const center=el=>el.matches('.root')?0:el.matches('.branch')?1:2
  const root=$('#tree .root')
  if(!root)return
  const side=Math.sign(center(t)-center(root))
  const nodes=controls(tree)
  if(vertical){
   if(t.matches('.root')){focusOn(actionElement('branch:'+expanded,tree));return}
   const column=nodes.filter(el=>center(el)===center(t))
   if(column.length>1)cycle(column,t,delta)
   else if(t.matches('.mapLesson'))focusOn(actionElement('branch:'+expanded,tree))
  }else if(!side)focusOn(actionElement('branch:'+expanded,tree))
  else if(side!==delta){
   if(t.matches('.branch'))focusOn(root)
   else focusOn(actionElement('branch:'+t.dataset.parent,tree))
  }else if(t.matches('.branch')){
   const children=nodes.filter(el=>el.dataset.parent===t.dataset.act.slice(7))
   if(children.length)focusOn(children[0])
   else t.click()
  }
  return
 }
 if(t.closest('#lessonTabs')&&arrow){
  stop()
  if(vertical)focusOn(categoryPanel.hidden?search:categoryQuery)
  else cycle(controls($('#lessonTabs')),t,delta)
  return
 }
 if(t.matches('.lesson')||t===document.body){
  if(vertical||k==='Home'||k==='End'){
   stop()
   let rows=visible(),i=rows.indexOf(current())
   if(!rows.length)return
   const j=k==='Home'?0:k==='End'?rows.length-1:Math.max(0,Math.min(rows.length-1,i+delta))
   openLesson(rows[j].id);focusOn($('#list .selected'));return
  }
  if(k==='ArrowLeft'){stop();focusOn(search);return}
  if(k==='ArrowRight'||k==='Enter'){stop();command('open:'+db.selected);return}
 }
 if(arrow&&t.matches('button')){stop();cycle(controls(t.closest('main,#library,#mapHeader,#mapFooter')||document),t,delta)}
}
document.addEventListener('keydown',keyboard,true)
document.addEventListener('pointerdown',()=>document.body.classList.remove('keyboard'),true)

// Keep the relevant keys visible without requiring hover or opening Help.
function updateHints(){
 const bar=$('#hints')
 if(!bar)return
 const t=document.activeElement
 const plain=!t.matches('input,textarea,select')&&!dialog.open
 const key=k=>plain?k:'⌘'+k
 const pair=[[key('['),'Previous'],[key(']'),'Next']]
 const moveKey=plain?'⇧M':'⇧⌘M'
 const move=[moveKey,'Move']
 const arrows=['↑ ↓','Navigate']
 const open=['↵','Open']
 let hints
 if(!menu.hidden)hints=[['↑ ↓','Choose'],['↵','Select'],['esc','Dismiss']]
 else if(view===DIARY)hints=diaryHints(t,pair)
 else if(t.matches('.moveQuery'))hints=[['↑ ↓','Choose'],['↵','Move'],['esc','Back']]
 else if(batch||marked)hints=[['space','Toggle'],['⇧↑ ↓','Range'],[key('A'),'Select all'],move,['esc','Cancel']]
 else if(peek)hints=[['esc','Back to map'],...pair,move]
 else if(view==='map'){
  if(t===filter)hints=[['↓','Results'],['esc',filter.value?'Clear':mapOrigin?'Search':'Home']]
  else if(t.matches('.mapLesson'))hints=[arrows,['space','Select'],move,open,['←','Categories']]
  else hints=[arrows,['← →','Follow branch'],open,['F','Filter'],['esc',mapOrigin?'Search':'Home']]
 }else if(t.matches('.subheading'))hints=[['↵','Write'],['⌥↑ ↓','Move section'],['⇧⌘H','Add heading']]
 else if(writing)hints=[['esc','Done'],['⌘↵','Add another'],[moveKey,'Category'],['⇧⌘H','Heading']]
 else if(t===search)hints=[['↓','Results'],open,...($('#categoryFilter').hidden?[]:[[search.value?'⌘G':'@','Category']]),['esc','Close search']]
 else if(t.closest('#lessonCategories'))hints=[['↑ ↓','Choose'],['↵','Filter'],['tab','Controls'],['esc','Back']]
 else if(t.matches('.lesson'))hints=[['↑ ↓','Preview'],open,...(canSelect()?[['space','Select'],move]:[]),['esc','Close']]
 else if(lessonPanel)hints=[['esc','Close search'],...pair,...(canSelect()?[move]:[])]
 else hints=[...pair,[key('F'),'Search'],move,['⌘⌫','Trash']]
 $('#keyBar [data-act="shortcuts"] kbd').textContent=plain?'?':'⌘/'
 if(lessonPanel)$('#libraryMap kbd').textContent=key('M')
 if(view==='map')$('.mapHome kbd').textContent=mapOrigin?'esc':key('0')
 bar.innerHTML=hints.map(([key,label])=>`<span><kbd>${key}</kbd>${label}</span>`).join('')
}
document.addEventListener('focusin',updateHints)
function navigateCategory(number){
 const items=view==='map'?mapCategories:db.categories.map(c=>c.id)
 const i=items.indexOf(view==='map'?expanded:view),delta=number<0?-1:1
 const id=number>0?db.categories[number-1]?.id:items[i<0?(delta>0?0:items.length-1):(i+delta+items.length)%items.length]
 if(id)visitCategory(id)
 else toast('No category at this position')
}
function visitCategory(id){
 if(peek)closeInspection()
 if(view==='map'){
  if(!active().some(l=>l.category===id))return toast('No lessons in this category')
  filter.value=''
  expandCategory(id)
 }else command('view:'+id)
}
