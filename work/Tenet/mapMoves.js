"use strict"
// Map selections never outlive the branch or search that produced them.
let marked=null,carry=null,redrawPending=false
const leaves=()=>$$('#lessonRail .mapLesson')
const leafId=node=>node.dataset.act.slice(5)
const markBar=$('#mapSelect')
function clearMarks(){
 marked=null
 paintMarks()
}
function paintMarks(){
 const buttons=leaves()
 if(marked){
  const visibleIDs=new Set(buttons.map(leafId))
  for(const id of marked.ids)if(!visibleIDs.has(id))marked.ids.delete(id)
  if(!buttons.length||marked.branch!==expanded)marked=null
 }
 markBar.hidden=!marked
 $('#moveBranch').hidden=!!marked
 $('#map').classList.toggle('marking',!!marked)
 for(const node of buttons){
  if(marked)node.setAttribute('aria-pressed',String(marked.ids.has(leafId(node))))
  else node.removeAttribute('aria-pressed')
 }
 if(marked){
  const n=marked.ids.size
  $('#markCount').textContent=n+' selected'
  $('#markAll').textContent=n===buttons.length?'Deselect all':'Select all'
  $('#markMove').disabled=!n
 }
 updateHints()
}
function selectBranch(all=false){
 const buttons=leaves()
 if(!buttons.length||peek)return
 marked={branch:expanded,ids:new Set(all?buttons.map(leafId):[]),anchor:null}
 paintMarks()
 focusOn(buttons.includes(document.activeElement)?document.activeElement:buttons[0])
}
function toggleMark(node,range=false){
 const id=leafId(node),buttons=leaves()
 if(!marked)marked={branch:expanded,ids:new Set(),anchor:null}
 if(range){
  const start=Math.max(0,buttons.findIndex(b=>leafId(b)===marked.anchor))
  const end=buttons.indexOf(node)
  marked.ids=new Set(buttons.slice(Math.min(start,end),Math.max(start,end)+1).map(leafId))
 }else{
  if(!marked.ids.delete(id))marked.ids.add(id)
  marked.anchor=id
 }
 paintMarks()
 focusOn(node)
}
function mapKeys(e,t){
 if(view!=='map'||peek||t.matches('input,textarea'))return false
 if(e.key==='Escape'&&marked){
  clearMarks()
  if(!t.matches('.mapLesson'))mainFocus()
 }else if(t.matches('.mapLesson')&&[' ','Enter'].includes(e.key)&&(marked||e.key===' ')){
  if(!e.repeat)toggleMark(t,e.shiftKey)
 }else if(t.matches('.mapLesson')&&e.shiftKey&&['ArrowUp','ArrowDown'].includes(e.key)){
  const buttons=leaves(),dest=buttons[buttons.indexOf(t)+(e.key==='ArrowDown'?1:-1)]
  if(!marked)toggleMark(t)
  if(!marked.anchor)marked.anchor=leafId(t)
  if(dest)toggleMark(dest,true)
 }else return false
 e.preventDefault()
 return true
}
function mapPicker(){
 const t=document.activeElement
 const ids=marked?.ids||(t.matches('.mapLesson')?new Set([leafId(t)]):null)
 if(!ids)return selectBranch()
 const items=active().filter(l=>ids.has(l.id)&&l.category===expanded)
 if(!items.length){focusOn(leaves()[0]);return}
 showMovePicker(items)
}
tree.addEventListener('click',e=>{
 const node=e.target.closest('.mapLesson')
 if(node&&!peek&&(marked||e.metaKey||e.shiftKey)){
  e.preventDefault();e.stopPropagation()
  toggleMark(node,e.shiftKey)
 }
})

function mapPosition(){
 return {branch:expanded,q:filter.value,scale,x:viewport.scrollLeft,
  branches:$('#branchRail')?.scrollTop||0,lessons:$('#lessonRail')?.scrollTop||0,
  index:leaves().indexOf(document.activeElement)}
}
function refreshAfterMove(pos,changed,id,undo=false){
 clearMarks()
 if(tree.contains(document.activeElement))document.activeElement.blur()
 const follow=peek&&changed.some(l=>l.id===peek.id)
 if(follow&&!undo)filter.value=''
 else filter.value=pos.q
 expanded=follow?id:pos.branch
 if(!active().some(l=>l.category===expanded))expanded=id
 for(const l of changed)analysis?.delete(l.id)
 if(peek)meta()
 drawMap(true)
 if(dimensions){
  zoomMap(pos.scale)
  viewport.scrollLeft=pos.x
  $('#branchRail').scrollTop=pos.branches
  if(expanded===pos.branch)$('#lessonRail').scrollTop=pos.lessons
  updateLinks()
  if(peek){showMapSelection();focusOn($('#backMap'))}
  else{
   const buttons=leaves()
   const next=expanded===pos.branch&&pos.index>=0?buttons[Math.min(pos.index,buttons.length-1)]:null
   const target=next||actionElement('branch:'+expanded,tree)
   target?.focus({preventScroll:true})
   if(expanded!==pos.branch)target?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
 }else focusOn($('#moveBranch').disabled?$('.mapHome'):$('#moveBranch'))
 if(connected)loadAI(++requestNo)
}

// Pointer capture allows a small movement on a click and avoids WebKit's
// default text/image drag. A move commits only on an explicit target.
tree.addEventListener('pointerdown',e=>{
 const node=e.target.closest('.mapLesson')
 if(!node||carry||e.button!==0||e.ctrlKey||!e.isPrimary)return
 const id=leafId(node)
 carry={node,id,pointer:e.pointerId,x:e.clientX,y:e.clientY,origin:mapPosition(),moved:false}
})
function startCarry(e){
 const s=carry
 const ids=marked?.ids.has(s.id)?marked.ids:new Set([s.id])
 s.items=active().filter(l=>ids.has(l.id)&&l.category===expanded)
 if(!s.items.length){cancelCarry();return}
 s.moved=true
 try{viewport.setPointerCapture(e.pointerId)}
 catch(error){if(error.name!=='NotFoundError')throw error}
 s.ghost=document.createElement('div')
 s.ghost.id='mapGhost'
 s.ghost.setAttribute('aria-hidden','true')
 s.ghost.innerHTML=icon('folder',17)+'<b class="trim"></b>'
 s.label=s.items.length>1?s.items.length+' lessons':s.items[0].title.trim()||'Untitled lesson'
 s.ghost.lastChild.textContent=s.label
 document.body.append(s.ghost)
 document.body.classList.add('carrying')
 for(const b of leaves())if(ids.has(leafId(b)))b.classList.add('inHand')
 // Keep existing targets at their original coordinates, including while filtered.
 const rail=$('#branchRail')
 for(const c of categories()){
  if(mapCategories.includes(c.id))continue
  const extra=document.createElement('div')
  extra.className='node extraTarget'
  extra.innerHTML=`<div class="branch" data-drop="${c.id}" style="${theme(c)}">${icon(c.symbol)}<span class="trim">${esc(c.name)}</span></div>`
  rail.append(extra)
 }
 s.frame=requestAnimationFrame(scrollCarry)
}
function aim(s){
 const hit=document.elementFromPoint(s.x,s.y)?.closest('#branchRail .branch')
 const id=hit?.dataset.drop||hit?.dataset.act?.slice(7)
 const target=id&&id!==expanded?hit:null
 if(target!==s.target){
  s.target?.classList.remove('dropHere')
  s.target=target;s.destination=target?id:null
  target?.classList.add('dropHere')
  s.ghost.lastChild.textContent=target?'Move to '+category(id).name:s.label
  s.ghost.classList.toggle('hasTarget',!!target)
 }
 const dx=s.x+s.ghost.offsetWidth+20>innerWidth?-s.ghost.offsetWidth-14:15
 s.ghost.style.transform='translate3d('+Math.max(4,s.x+dx)+'px,'+Math.min(innerHeight-48,s.y+15)+'px,0)'
}
function scrollCarry(){
 const s=carry
 if(!s?.moved)return
 const rail=$('#branchRail'),r=rail.getBoundingClientRect(),v=viewport.getBoundingClientRect()
 const speed=(x,a,b)=>x<a+36?-Math.min(11,Math.ceil((a+36-x)/3)):x>b-36?Math.min(11,Math.ceil((x-b+36)/3)):0
 if(s.y>=v.top-5&&s.y<=v.bottom+5){
  const x=viewport.scrollLeft,y=rail.scrollTop
  if(s.x>=r.left-10&&s.x<=r.right+10)rail.scrollTop+=speed(s.y,r.top,r.bottom)
  if(s.x>=v.left-6&&s.x<=v.right+6)viewport.scrollLeft+=speed(s.x,v.left,v.right)
  if(x!==viewport.scrollLeft||y!==rail.scrollTop)aim(s)
 }
 s.frame=requestAnimationFrame(scrollCarry)
}
function cancelCarry(commit=false){
 const s=carry
 if(!s)return
 carry=null
 if(!s.moved)return
 cancelAnimationFrame(s.frame)
 document.body.classList.remove('carrying')
 s.ghost.remove();s.target?.classList.remove('dropHere')
 $$('.extraTarget').forEach(el=>el.remove())
 $$('.inHand').forEach(el=>el.classList.remove('inHand'))
 if(viewport.hasPointerCapture(s.pointer))viewport.releasePointerCapture(s.pointer)
 // A pointer release after a drag must never open the side editor.
 const release=()=>{
  document.removeEventListener('click',swallow,true)
  document.removeEventListener('pointerdown',release,true)
 }
 const swallow=e=>{
  release()
  if(e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
 }
 document.addEventListener('click',swallow,true)
 document.addEventListener('pointerdown',release,true)
 const pending=redrawPending
 redrawPending=false
 if(view!=='map'||!dimensions)return
 $('#branchRail').scrollTop=s.origin.branches
 viewport.scrollLeft=s.origin.x
 if(commit&&s.destination&&s.items.every(l=>l.category===s.origin.branch&&!l.deleted)){
  moveLessons(s.items,s.destination,s.origin)
 }else if(pending)drawMap(true)
 else updateLinks()
}
document.addEventListener('pointermove',e=>{
 const s=carry
 if(!s||s.pointer!==e.pointerId)return
 if(!s.moved){
  if(Math.hypot(s.x-e.clientX,s.y-e.clientY)<5)return
  startCarry(e)
  if(!carry)return
 }
 e.preventDefault()
 s.x=e.clientX;s.y=e.clientY;aim(s)
},{capture:true,passive:false})
document.addEventListener('pointerup',e=>{
 if(e.pointerId!==carry?.pointer)return
 if(carry.moved){carry.x=e.clientX;carry.y=e.clientY;aim(carry)}
 cancelCarry(true)
},true)
document.addEventListener('pointercancel',e=>{if(e.pointerId===carry?.pointer)cancelCarry()},true)
viewport.addEventListener('lostpointercapture',e=>{if(e.target===viewport&&e.pointerId===carry?.pointer)cancelCarry()})
window.addEventListener('blur',()=>cancelCarry())
window.addEventListener('resize',()=>cancelCarry())
