"use strict"
const plainSection=()=>({heading:null,text:''})
const noteText=l=>l.sections.map(s=>[s.heading,s.text].filter(Boolean).join('\n')).join('\n\n')
const lessonText=l=>[l.title,l.principle,noteText(l)].join('\n')

// Convert older libraries in memory. The native writer snapshots the original
// file before the first save, including when restoring an older backup.
function readLibrary(d){
 if(d?.version===1&&Array.isArray(d.lessons)){
  for(const l of d.lessons){
   if(typeof l?.story!=='string'||typeof l?.next!=='string'||l.sections!==undefined)throw Error('Invalid legacy lesson')
   l.sections=[]
   if(l.story)l.sections.push({heading:'What happened',text:l.story})
   if(l.next)l.sections.push({heading:'Next time',text:l.next})
   if(!l.sections.length)l.sections.push(plainSection())
   delete l.story;delete l.next
  }
  d.version=2
 }
 if(d?.version===2&&Array.isArray(d.lessons)){
  for(const l of d.lessons){
   delete l.tags;delete l.ai
   if(l.autoPending!=='api')delete l.autoPending
  }
  delete d.smart
  d.version=3
 }
 if(!valid(d))throw Error('Invalid library')
 if(d.diary===undefined)d.diary=[]
 return d
}
function drawSections(l){
 const host=$('#sections')
 const locked=!!l.deleted
 host.innerHTML=l.sections.map((s,i)=>{
  const heading=s.heading!==null
  return `<section class="noteBlock ${heading?'headed':''}">
   ${heading?`<textarea class="subheading" id="heading-${i}" aria-label="Heading ${i+1}" rows="1" placeholder="Heading" ${locked?'readonly':''}></textarea>`:''}
   <textarea class="noteBody entryText" id="note-${i}" aria-label="Notes ${i+1}" rows="1" placeholder="${locked?'':heading?'Write here…':'Write notes…'}" ${locked?'readonly':''}></textarea>
   ${locked?'':iconBtn('section:'+i,'more','Section options','sectionMenu')}
  </section>`
 }).join('')
 l.sections.forEach((s,i)=>{
  const h=$('#heading-'+i),b=$('#note-'+i)
  b.value=s.text
  b.oninput=e=>textEdit(l,b,e,()=>{s.text=b.value;fit(b);touch(l)})
  b.onkeydown=e=>{
   if(locked||e.defaultPrevented||e.isComposing||e.key!=='Enter'||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey||b.selectionStart!==b.selectionEnd)return
   const left=b.value.slice(0,b.selectionStart),start=left.lastIndexOf('\n')+1
   const m=/^##[ \t]+(.*)$/.exec(left.slice(start))
   if(!m)return
   e.preventDefault()
   recordEdit('Add heading',()=>{
   s.text=left.slice(0,Math.max(0,start-1))
   const text=b.value.slice(b.selectionEnd).replace(/^\n/,'')
   insertHeading(l,i,m[1].trim(),text)
   },{only:l})
  }
  if(h){
   h.value=s.heading
   h.oninput=e=>textEdit(l,h,e,()=>{s.heading=h.value;fit(h);touch(l)})
   h.onkeydown=e=>{
    if(locked||e.defaultPrevented||e.isComposing)return
    if(e.key==='Enter'){e.preventDefault();focusOn(b)}
    else if(e.key==='Backspace'&&!h.value){e.preventDefault();changeSection(l,i,'unhead')}
    else if(e.altKey&&['ArrowUp','ArrowDown'].includes(e.key)){
     e.preventDefault();changeSection(l,i,e.key==='ArrowUp'?'up':'down')
    }
   }
  }
 })
}
function redrawSections(l,i,body=false){
 drawSections(l);resize()
 const destination=(!body&&$('#heading-'+i))||$('#note-'+i)
 focusOn(destination)
 destination.setSelectionRange(destination.value.length,destination.value.length)
}
function insertHeading(l,i,heading='',text=''){
 return recordEdit('Add heading',()=>{
 let section=l.sections[i]
 if(section.heading===null&&!section.text){
  section.heading=heading;section.text=text
 }else{
  i++;l.sections.splice(i,0,{heading,text})
 }
 touch(l)
 redrawSections(l,i,!!heading)
 },{only:l})
}
function sectionOptions(l,i,anchor){
 const s=l.sections[i]
 let options=option(s.heading===null?'head:'+i:'rename:'+i,s.heading===null?'Add heading here':'Rename heading','edit')
 if(s.heading!==null)options+=option('unhead:'+i,'Remove heading only','lines')
 if(i>0)options+=option('up:'+i,'Move section up','up')
 if(i<l.sections.length-1)options+=option('down:'+i,'Move section down','down')
 options+=option('insert:'+i,'New heading below','plus')
 if(s.text||s.heading||l.sections.length>1)options+='<hr>'+option('drop:'+i,'Delete section…','trash','danger')
 pop(anchor,options)
}
function changeSection(l,i,action){
 if(!l||l.deleted||!l.sections[i])return
 const label=({insert:'Add heading',head:'Add heading',unhead:'Remove heading',drop:'Delete section',up:'Move section',down:'Move section'})[action]||'Rename heading'
 return recordEdit(label,()=>{
 const s=l.sections[i]
 if(action==='insert'){insertHeading(l,i);return}
 if(action==='rename'||action==='head'){
  if(s.heading===null){s.heading='';touch(l);redrawSections(l,i)}
  const h=$('#heading-'+i);focusOn(h);h.select();return
 }
 if(action==='drop'){
  const remove=()=>recordEdit('Delete section',()=>{
   l.sections.splice(i,1)
   if(!l.sections.length)l.sections.push(plainSection())
   touch(l);redrawSections(l,Math.min(i,l.sections.length-1),true)
  },{only:l})
  if(!s.text&&!s.heading)remove()
  else confirmAction('Delete section?', 'This removes the section and its text from this lesson.','Delete section',remove)
  return
 }
 if(action==='unhead'){
  s.heading=null
  if(!s.text&&l.sections.length>1){l.sections.splice(i,1);i=Math.max(0,i-1)}
 }else{
  const target=i+(action==='up'?-1:1)
  if(!l.sections[target])return
  l.sections.splice(i,1);l.sections.splice(target,0,s);i=target
 }
 touch(l);redrawSections(l,i,action==='unhead')
 },{only:l})
}
