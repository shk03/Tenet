"use strict"
const filter=$('#filter'),tree=$('#tree'),viewport=$('#viewport')
let requestNo=0,analysis=null,scale=1,dimensions,expanded=null,mapCategories=[],drag=null
// A trip from lesson search keeps its filters and scroll position.
let mapOrigin=null
function openMap(){
 if(view==='map'){mainFocus();return}
 mapOrigin=lessonPanel?{view,query:search.value,id:batch?.cursor||db.selected,
  scroll:$('#list').scrollTop,previous:lessonBeforeSearch,fromRow:document.activeElement.matches('.lesson')}:null
 if(mapOrigin&&hasCategory())expanded=view
 go('map')
}
function backToSearch(){
 if(!mapOrigin)return
 const origin=mapOrigin
 mapOrigin=null
 view=['all','stars','trash'].includes(origin.view)||categories().some(c=>c.id===origin.view)?origin.view:'all'
 lessonPanel=true;lessonBeforeSearch=origin.previous
 db.selected=origin.id;search.value=origin.query
 render(false)
 if(origin.fromRow)mainFocus()
 else focusOn(search)
 $('#list').scrollTop=origin.scroll
}
function startMap(){
 const back=$('.mapHome')
 back.dataset.act=mapOrigin?'backToSearch':'home'
 back.querySelector('span').textContent=mapOrigin?'Search':'Home'
 marked=null
 requestNo++;pendingAI=[]
 db.selected=''
 filter.value='';analysis=null;dimensions=null
 tree.innerHTML=''
 drawMap()
 if(connected)loadAI(requestNo)
}
function drawMap(keep=false){
 if(carry?.moved){redrawPending=true;return}
 const saved=keep&&dimensions?{x:viewport.scrollLeft,scale}:null
 const retain=document.activeElement.closest('#tree button')?.dataset.act
 if(view!=='map')return
 const q=filter.value.trim().toLowerCase()
 const suggested=placements()
 $('#fileIdeas').hidden=!suggested.length
 $('#fileIdeas').textContent='Review '+suggested.length+' suggestion'+(suggested.length===1?'':'s')
 let groups=categories().map(c=>({c,items:[]})),n=0
 for(let l of active()){
  const suggestedId=analysis?.get(l.id)?.id
  let group=groups.find(g=>g.c.id===l.category)
  if(!group)continue
  const text=[lessonText(l),group.c.name].join(' ').toLowerCase()
  if(q&&!q.split(/\s+/).every(term=>text.includes(term)))continue
  group.items.push({l,id:suggestedId||l.category});n++
 }
 groups=groups.filter(g=>g.items.length)
 $('#moveBranch').disabled=!n
 $('#legend').textContent='Drag a lesson onto a category to move it.'
 updateAI()
 if(!n){
  mapCategories=[];clearMarks()
  dimensions=null;tree.innerHTML='';$('#bounds').style.cssText=''
  tree.style.cssText='';$('#fit').textContent='Fit'
  tree.innerHTML=`<div class="empty"><h2>${q?'No matching lessons':'Start with one lesson'}</h2>${q?'':button('new','New lesson','plus','primary')}</div>`
  return
 }
 mapCategories=groups.map(g=>g.c.id)
 if(!mapCategories.includes(expanded))expanded=mapCategories[0]
 const opened=groups.find(g=>g.c.id===expanded)
 const prior=dimensions
 const cats=$('#branchRail')?.scrollTop||0
 const lessons=prior?.branch===expanded?$('#lessonRail')?.scrollTop||0:0
 const branches=groups.map(({c,items})=>{
  const open=c.id===expanded
  return `<div class="node"><button data-act="branch:${c.id}" class="branch" aria-expanded="${open}" title="Open ${esc(c.name)}" style="${theme(c)}">${icon(c.symbol)}<span class="trim">${esc(c.name)}</span><small>${items.length}</small>${open?icon('arrow',15):''}</button></div>`
 }).join('')
 const leaves=opened.items.map(({l,id})=>
  `<div class="node"><button class="mapLesson" draggable="false" data-parent="${opened.c.id}" data-act="leaf:${l.id}" style="${theme(opened.c)}" title="${esc(l.title)} · Drag to a category"><i class="grip" aria-hidden="true"></i><strong>${l.category!==id?icon('spark',14):''}${esc(l.title.trim()||'Untitled lesson')}</strong></button></div>`
 ).join('')
 dimensions={W:874,branch:expanded,groups}
 tree.innerHTML=`<svg id="connections" width="100%" height="100%" aria-hidden="true"></svg>
 <div class="node mapRoot"><button class="root" data-act="all">${icon('book',22)}<b>Lessons</b><small>${n} total</small></button></div>
 <div class="mapRail" id="branchRail" role="group" aria-label="Categories">${branches}</div>
 <div class="mapRail" id="lessonRail" role="group" aria-label="${esc(opened.c.name)} lessons">${leaves}</div>`
 zoomMap(saved?.scale)
 $('#branchRail').scrollTop=cats
 $('#lessonRail').scrollTop=lessons
 for(const rail of $$('.mapRail'))rail.onscroll=updateLinks
 if(saved)viewport.scrollLeft=saved.x
 paintMarks()
 if(peek)showMapSelection()
 if(retain)focusOn(actionElement(retain,tree)||actionElement('branch:'+expanded,tree)||$('#tree .root'))
 updateLinks()
}
function updateLinks(){
 const svg=$('#connections')
 if(!dimensions||!svg||view!=='map')return
 const {groups,H}=dimensions
 let paths=''
 function edge(x,y,u,v,color,bold){
  const mid=(x+u)/2
  paths+=`<path d="M${x} ${y} C${mid} ${y} ${mid} ${v} ${u} ${v}" stroke="${color}" stroke-width="${bold?2.3:1.55}" opacity="${bold?.64:.32}" fill="none"/>`
 }
 const center=node=>node.offsetTop+node.offsetHeight/2-node.parentElement.scrollTop
 const root=$('.mapRoot'),start=root.offsetTop+root.offsetHeight/2
 let branchY,color
 $$('#branchRail .node:not(.extraTarget)').forEach((el,i)=>{
  const y=center(el),c=groups[i].c,open=c.id===expanded
  if(open){branchY=Math.min(H-8,Math.max(8,y));color=colors[c.color]}
  if(y>=0&&y<=H)edge(159,start,272,y,colors[c.color],open)
 })
 for(const el of $$('#lessonRail .node')){
  const y=center(el)
  if(y>H)break
  if(y>=0)edge(470,branchY,575,y,color,true)
 }
 svg.innerHTML=paths
}
function fitScale(){
 const heightForBranches=46*Math.min(9,dimensions.groups.length)+44
 return Math.min(1.16,Math.max(.76,Math.min((viewport.clientWidth-8)/dimensions.W,(viewport.clientHeight-2)/heightForBranches)))
}
function zoomMap(amount){
 if(!dimensions)return
 const {W}=dimensions
 scale=amount?Math.min(2,Math.max(.25,amount)):fitScale()
 const H=dimensions.H=Math.max(120,Math.floor((viewport.clientHeight-2)/scale))
 tree.classList.toggle('compactBranches',H<dimensions.groups.length*60+39)
 tree.style.cssText=`width:${W}px;height:${H}px;transform:scale(${scale})`
 $('#bounds').style.cssText=`width:${W*scale}px;height:${H*scale}px`
 $('#fit').textContent=Math.round(100*scale)+'%'
 viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2
 updateLinks()
}
function placements(){
 return active().filter(l=>analysis?.has(l.id)&&analysis.get(l.id).id!==l.category&&analysis.get(l.id).id!=='none')
}
function reviewPlacements(){
 const rows=placements().map(l=>({l,from:l.category,to:analysis.get(l.id).id}))
 if(!rows.length)return
 modal('Review lesson moves','<p>Select the changes to apply. Leave a box unchecked to keep the current category.</p>'+rows.map(({l,from,to})=>{
  const c=category(to)
  return `<label class="proposal"><input type="checkbox"><span>${esc(l.title||'Untitled lesson')}<b style="color:${colors[c.color]}">${esc(category(from).name)} → ${esc(c.name)}</b></span></label>`
 }).join(''),()=>{
  const selected=rows.filter(({l,from,to},i)=>$$('.proposal input')[i].checked&&l.category===from&&category(to)!==general)
  dialog.close()
  if(!selected.length)return
  recordEdit('Apply suggested moves',()=>{
   selected.forEach(({l,to})=>{delete l.autoPending;l.category=to})
   sidebar();drawMap(true);save()
   toast('Moved '+selected.length+' lesson'+(selected.length===1?'':'s'),true)
  },{notice:true})
 },'Move selected')
}
function mapAction(act,id){
 if(act==='fileIdeas'){reviewPlacements();return}
 if(act==='leaf'){inspectLesson(id);return}
 if(act==='branch'){expandCategory(id);return}
 if(act==='maphelp'){modal('About the mind map','<p>Move through categories with ↑ and ↓. Each opens as you reach it. Scroll the right column to see more lessons. Press → to explore lessons, ← to return and Return to open a side panel. Press Esc to return to the same spot. Drag a lesson onto another category. Empty and filtered categories appear below the others during a drag.</p><p>Use Space or ⌘click to select several lessons, Shift for a range or A for the visible branch. Drag the selection together or press ⇧M to choose a destination. Press U to undo a move.</p><p>Category ideas asks Luna for new category names or renames. Open a proposal to edit and save it yourself.</p><p>Press ⇧⌘G to ask Luna where existing lessons fit. A sparkle marks a suggested move. Lessons stay in their saved categories until you choose to move them.</p>'+option('aiSettings','Luna settings','spark'));return}
 zoomMap(act==='fit'?0:scale*(act==='bigger'?1.2:1/1.2))
}
filter.oninput=()=>{updateHints();if(marked)clearMarks();if(peek){closeInspection();filter.focus()}drawMap()}
viewport.onpointerdown=e=>{
 if(e.target.closest('button')||carry||e.button!==0)return
 drag={x:e.clientX+viewport.scrollLeft,y:e.clientY+viewport.scrollTop}
 viewport.setPointerCapture(e.pointerId)
}
viewport.onpointermove=e=>{if(drag){viewport.scrollLeft=drag.x-e.clientX;viewport.scrollTop=drag.y-e.clientY}}
viewport.onlostpointercapture=()=>drag=null
viewport.addEventListener('wheel',e=>{
 if(carry?.moved){e.preventDefault();$('#branchRail').scrollTop+=e.deltaY/scale;aim(carry);return}
 if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||e.target.closest('.mapRail'))return
 const rail=$('#lessonRail')
 if(rail){e.preventDefault();rail.scrollTop+=e.deltaY/scale}
},{passive:false})
let lastWindowWidth=innerWidth
new ResizeObserver(()=>{
 if(view!=='map'||!dimensions)return
 const changed=lastWindowWidth!==innerWidth
 lastWindowWidth=innerWidth
 const x=viewport.scrollLeft
 zoomMap(changed&&!peek?undefined:scale)
 if(!changed||peek)viewport.scrollLeft=x
 if(peek)showMapSelection()
}).observe(viewport)
function expandCategory(id){
 if(peek)closeInspection()
 if(expanded!==id||!actionElement('branch:'+id,tree)){
  expanded=id
  // Do not restore the old branch during the redraw.
  if(tree.contains(document.activeElement))document.activeElement.blur()
  drawMap(true)
 }
 const activeBranch=actionElement('branch:'+id,tree)
 if(activeBranch!==document.activeElement)focusOn(activeBranch)
}
tree.addEventListener('focusin',e=>{
 const branch=e.target.closest('.branch')
 if(branch&&branch.dataset.act.slice(7)!==expanded)expandCategory(branch.dataset.act.slice(7))
})

// Keep the map mounted while the regular editor occupies the right side.
let peek=null
function inspectLesson(id){
 if(marked)clearMarks()
 const l=active().find(x=>x.id===id)
 if(!l)return
 if(!peek)peek={wasFit:Math.abs(scale-fitScale())<.001,originId:id,left:viewport.scrollLeft,cats:$('#branchRail').scrollTop,lessons:$('#lessonRail').scrollTop,scale}
 peek.id=id;db.selected=id
 document.body.classList.add('inspecting')
 $('main').hidden=false
 $('#backMap').hidden=false
 editor()
 zoomMap(peek.wasFit?undefined:scale)
 showMapSelection()
 focusOn($('#backMap'))
}
function showMapSelection(){
 if(!peek)return
 const target=actionElement('leaf:'+peek.id,tree)
 for(const node of $$('.mapLesson'))node.classList.toggle('inspected',node===target)
 if(target)target.scrollIntoView({block:'nearest',inline:'nearest'})
}
function closeInspection(restore=true){
 if(!peek)return
 const last=peek
 peek=null
 document.body.classList.remove('inspecting')
 $('#backMap').hidden=true
 $('main').hidden=true
 $('article').innerHTML=''
 if(!restore)return
 db.selected=''
 drawMap()
 if(connected)loadAI(++requestNo)
 zoomMap(last.scale)
 viewport.scrollLeft=last.left
 if(dimensions){
  $('#branchRail').scrollTop=last.cats
  $('#lessonRail').scrollTop=last.lessons
  updateLinks()
 }
 const origin=actionElement('leaf:'+last.id,tree)||actionElement('branch:'+expanded,tree)||filter
 origin.focus({preventScroll:true})
 if(last.id!==last.originId)origin.scrollIntoView({block:'nearest',inline:'nearest'})
 status()
}
function stepInspection(direction){
 const items=$$('.mapLesson')
 const i=items.findIndex(b=>b.dataset.act==='leaf:'+peek.id)
 const to=items[i+direction]
 if(to)inspectLesson(to.dataset.act.slice(5))
 else toast(direction<0?'First lesson on this branch':'Last lesson on this branch')
}
