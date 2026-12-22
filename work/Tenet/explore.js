"use strict"
// The directory is a separate route within Explore. Keep the three quick
// picks untouched while browsing, even when a reflection has been adopted.
const people=Object.entries(collection).map(([id,a])=>({id,name:a.person,count:a.lessons.length})).sort((a,b)=>a.name.localeCompare(b.name))
function exploreLinks(){
 return '<div class="exploreLinks">'+readButton('allIdeas','Browse all '+libraryOfIdeas.length,'B')+readButton('peopleIdeas','By person','P')+'</div>'
}
function openCatalog(mode,person=null){
 if(!reading.catalog){
  const {items,index,notes}=reading
  reading.quick={items,index,notes}
 }
 const parent=person?reading.catalog:null
 reading.catalog={mode,person,parent,query:'',index:0,top:0}
 showCatalog()
}
function showCatalog(){
 const c=reading.catalog
 c.open=true
 const persons=c.mode==='people',author=collection[c.person]
 const tab=(type,label,n)=>`<button data-act="${type}" aria-pressed="${type==='peopleIdeas'?persons||!!author:!persons&&!author}">${label}<small>${n}</small></button>`
 const title=author?author.person:'Explore new lessons'
 const placeholder=persons?'Search people…':author?'Search these reflections…':'Search by lesson or person…'
 reader.setAttribute('aria-label',title)
 reader.innerHTML=`<section class="catalog">
 <div class="catalogBar">${readButton('catalogBack',author?'People':'Back','esc')}${readButton('refreshRead','Random three','⌘R','refreshRead')}</div>
 <div class="catalogBody"><div class="readOver">The collection</div><h2>${esc(title)}</h2>
 <div class="catalogTabs">${tab('allIdeas','All lessons',libraryOfIdeas.length)}${tab('peopleIdeas','By person',people.length)}</div>
 <div class="catalogSearch">${icon('search',17)}<input type="text" spellcheck="false" id="catalogQuery" placeholder="${placeholder}" aria-label="${placeholder}" aria-controls="catalogResults"><span id="catalogCount" aria-live="polite"></span></div>
 <div id="catalogResults" aria-label="Results"></div>
 <div class="catalogHelp"><kbd>↑ ↓</kbd> Choose <kbd>↵</kbd> Open <kbd>tab</kbd> Switch focus</div>
 </div></section>`
 const field=$('#catalogQuery'),box=$('#catalogResults')
 field.value=c.query
 const pool=persons?people:libraryOfIdeas.filter(l=>!author||l.key===c.person)
 const owned=new Set(active().map(l=>l.inspiration))
 function update(){
  const words=c.query.toLowerCase().trim().split(/\s+/)
  c.rows=pool.filter(x=>{
   const text=persons?x.name:[x.title,x.person,x.principle,x.note].join(' ')
   return words.every(w=>text.toLowerCase().includes(w))
  })
  $('#catalogCount').textContent=c.rows.length+' of '+pool.length
  c.index=Math.min(c.index,Math.max(0,c.rows.length-1))
  box.innerHTML=c.rows.map((x,i)=>{
   const right=persons?'<span class="ideaCount">'+x.count+' lessons</span>':owned.has(x.id)?'<span class="ideaOwned">'+icon('check',15)+' Adopted</span>':''
   return `<button id="ideaRow${i}" data-act="ideaRow:${i}" tabindex="-1" class="${i===c.index?'picked':''}"><span>${esc(persons?x.name:x.title)}${!persons&&!author?'<small>'+esc(x.person)+'</small>':''}</span>${right}${icon('arrow',16)}</button>`
  }).join('')||'<p>No matches. Try another name or keyword.</p>'
  box.scrollTop=c.top
  highlightIdea(c.index)
 }
 field.oninput=()=>{c.query=field.value;c.index=c.top=0;update()}
 update();field.focus({preventScroll:true});field.select()
}
function highlightIdea(i){
 const c=reading.catalog,el=document.getElementById('ideaRow'+i)
 if(!el)return
 $('#catalogResults .picked')?.classList.remove('picked')
 c.index=i;el.classList.add('picked')
 $('#catalogQuery').setAttribute('aria-activedescendant',el.id)
 el.scrollIntoView({block:'nearest'})
}
function chooseIdea(i){
 const c=reading.catalog
 if(!c?.open||!c.rows[i])return
 c.index=i;c.top=$('#catalogResults').scrollTop
 if(c.mode==='people')return openCatalog('person',c.rows[i].id)
 c.open=false
 Object.assign(reading,{index:i,items:c.rows,notes:false})
 renderReading()
}
function catalogBack(){
 const c=reading.catalog
 if(!c)return
 if(!c.open){c.index=reading.index;return showCatalog()}
 if(c.parent){reading.catalog=c.parent;return showCatalog()}
 Object.assign(reading,reading.quick)
 delete reading.catalog;delete reading.quick
 renderReading()
}
function catalogKeys(e){
 const k=e.key,t=e.target
 if(e.metaKey||e.altKey||e.ctrlKey){
  if(e.metaKey&&k.toLowerCase()==='r'){e.preventDefault();refreshReading()}
  return
 }
 const c=reading.catalog,field=$('#catalogQuery')
 if(k==='Escape'){e.preventDefault();catalogBack()}
 else if(k==='Tab'){
  e.preventDefault();cycle([...reader.querySelectorAll('.catalogBar button,.catalogTabs button,#catalogQuery')],t,e.shiftKey?-1:1)
 }else if(t.matches('button')&&(k==='Enter'||k===' ')){
  e.preventDefault();if(!e.repeat)t.click()
 }else if(k==='Enter'){
  e.preventDefault();if(!e.repeat)chooseIdea(c.index)
 }else if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(k)){
  e.preventDefault()
  const step=(k.endsWith('Down')?1:-1)*(k.startsWith('Page')?5:1)
  field.focus({preventScroll:true})
  highlightIdea(Math.max(0,Math.min(c.rows.length-1,c.index+step)))
 }else if(t.closest('.catalogTabs')&&['ArrowLeft','ArrowRight'].includes(k)){
  e.preventDefault();cycle([...reader.querySelectorAll('.catalogTabs button')],t,k==='ArrowLeft'?-1:1)
 }
}
