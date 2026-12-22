"use strict"
let connected=false, job=null, pendingAI=[], report=null, aiError=''
const defaultNames=['Personal growth','Work','Relationships','Health','Decisions','Money']
const modelVersion='gpt-6-luna:2'
const categoryNames=()=>db.categories.map(c=>c.name)
function aiText(l){
 // Bound the text before transmitting it. Keep the principle in long entries.
 const cut=(s,n)=>Array.from(s.slice(0,n*2)).slice(0,n).join('')
 return {title:cut(l.title,500),principle:cut(l.principle,900),notes:cut(l.sections?noteText(l):l.notes,1800)}
}
function aiSettings(){
 const action=connected?'Replace API key…':'Add OpenAI API key…'
 const benchmark=report?option('aiReport','View last comparison','book'):''
 const controls=job?option('aiStop','Stop run','x','danger'):
  (connected?option('aiSuggest','Suggest category changes','spark')+option('aiTest','Compare on 150 mock lessons','spark')+benchmark+'<hr>':'')+
  option('aiKey',action,'settings')+option('aiKeys','Open API keys in browser','arrow')+
  (connected?option('aiRemove','Remove API key','trash','danger'):'')
 modal('Smart grouping',`<div id="aiPanel">
  <div class="aiModel">${icon('spark')} GPT-6 Luna <small>${connected?'Key saved':'Manual'}</small></div>
  <p>${connected?'New lessons without a category go to OpenAI automatically when you finish. Use <b>⌘M</b> then <b>⇧⌘G</b> for older lessons.':'You choose the categories. Add an API key to let Luna file new lessons without a category when you finish.'} Your own category choices always win.</p>
  <p>API grouping sends category names, titles, principles and notes. OpenAI bills for usage. Opening the map is free.</p>
  <div class="aiCost">$0.10 input · $0.50 output per million tokens<div id="sessionCost">${usageLabel()}</div></div>
  <div id="aiProgress" role="status"></div>${controls}</div>`)
 updateAI()
}
function cloudAction(act,id){
 if(act==='aiSuggest')return suggestStructure()
 if(act==='aiEdit')return acceptIdea(Number(id))
 if(act==='aiDismiss'){ideas=null;dialog.close();return}
 if(act==='aiSettings')return aiSettings()
 if(act==='aiKeys')return send('cloudKeyPage')
 if(act==='aiKey'&&!job)return send('cloudKey')
 if(act==='aiRemove'&&!job)return confirmAction('Remove API key?', 'Delete the key from Keychain and switch to manual filing. Saved suggestions stay in your library.','Remove key',()=>send('cloudKey',{remove:true}))
 if(act==='aiReport')return showReport()
 if(act==='aiStop'){stopJob();aiSettings();return}
 if(act==='aiTest'&&connected&&!job){
  modal('Compare grouping', '<p>Run GPT-6 Luna on 150 fictional entries. Only the examples and test category names go to OpenAI. Expected answers stay on this Mac.</p><p>This uses paid API tokens. You can close the dialog while it runs.</p>',startBenchmark,'Run comparison')
  return
 }
 if(act==='aiGroup'){
  if(!connected||job)return aiSettings()
  if(view!=='map'||!analysis)return
  const rows=pendingAI.slice()
  if(!rows.length)return toast('All suggestions are up to date')
  if(!db.categories.length)return toast('Create a category first · ⇧⌘N')
  const names=categoryNames()
  modal('Group with AI?',`<p>Send ${rows.length} new or changed lesson${rows.length===1?'':'s'} and your category names to OpenAI? This includes titles, principles and notes across the library, even when filtered. Trash is excluded.</p><p>GPT-6 Luna uses paid API tokens. Tenet saves the suggestions locally. You choose which placements to keep.</p>`,()=>{
   dialog.close()
   if(!job&&connected)beginJob([{names,rows}],false)
  },'Group with AI')
 }
}
function cloudState(enabled,initial){
 connected=enabled;aiError=''
 if(initial)setTimeout(pumpGrouping,0)
 if(view==='map')startMap()
 if(!enabled)ideas=null
 if(!initial)aiSettings()
}
async function fingerprint(names,text){
 const data=new TextEncoder().encode(JSON.stringify([modelVersion,names,text]))
 const hash=await crypto.subtle.digest('SHA-256',data)
 return btoa(String.fromCharCode(...new Uint8Array(hash)))
}
function validResult(r,count){
 return r&&Number.isInteger(r.category)&&r.category>=-1&&r.category<count
}
async function loadAI(ticket){
 const names=categoryNames()
 const entries=await Promise.all(active().filter(l=>lessonText(l).trim()).map(async l=>{
  const text=aiText(l)
  return {l,text,signature:await fingerprint(names,text)}
 }))
 if(ticket!==requestNo||!connected||view!=='map')return
 analysis=new Map();pendingAI=[]
 for(const row of entries){
  const {l,signature}=row,a=l.ai
  if(a?.signature!==signature||!validResult(a,names.length)){pendingAI.push(row);continue}
  const id=db.categories[a.category]?.id||l.category
  analysis.set(l.id,{id})
 }
 drawMap(true)
}
function updateAI(){
 const progress=job?.structure?'Reviewing category names…':job?(job.test?'Benchmark':'Grouping')+' · '+job.done+' / '+job.count:''
 if(dialog.open&&$('#aiProgress')){
  $('#sessionCost').textContent=usageLabel()
  $('#aiProgress').textContent=progress||aiError

 }
 if(view!=='map')return
 const b=$('#aiGroup'),legend=$('#legend')
 b.hidden=false
 if(!connected){b.dataset.act='aiSettings';b.innerHTML=icon('spark',14)+' Set up AI';return}
 const count=pendingAI.length
 legend.textContent=progress|| (aiError?'Check AI settings':!analysis?'Checking suggestions…':count?count+' to review':'GPT-6 Luna · Up to date')
 b.innerHTML=job?'View progress':!analysis||!count?'AI settings':'Group with AI <kbd>⇧⌘G</kbd>'
 b.dataset.act=job||!analysis||!count?'aiSettings':'aiGroup'
}
function startBenchmark(){
 const groups=[mockLessons.slice(0,132),mockLessons.slice(132)].map((items,i)=>{
  // Mix categories and difficulty levels in a fixed order for repeatable runs.
  const rows=items.map((_,j)=>items[j*17%items.length]).map(example=>({example,text:aiText(example)}))
  return {names:i?[...defaultNames,'Travel','Creativity','Home']:defaultNames,rows}
 })
 beginJob(groups,true)
 if(job)aiSettings()
 else if(report)showReport()
}
function beginJob(groups,test,auto=false){
 const queue=[]
 for(const {names,rows} of groups){
  for(let i=0;i<rows.length;i+=12)queue.push({names,rows:rows.slice(i,i+12)})
 }
 aiError=''
 job={queue,test,auto,db:test?null:db,count:groups.reduce((n,g)=>n+g.rows.length,0),done:0,scores:[],cost:0,started:Date.now()}
 nextBatch()
}
function unchanged(row){
 return !row.l.deleted&&db.lessons.includes(row.l)&&JSON.stringify(aiText(row.l))===JSON.stringify(row.text)
}
function nextBatch(){
 updateAI()
 const batch=job.queue.shift()
 if(!batch)return endJob()
 job.batch=batch
 if(!job.test&&(job.db!==db||JSON.stringify(batch.names)!==JSON.stringify(categoryNames())||!batch.rows.every(unchanged))){
  return endJob('The library changed. Run again for remaining lessons.')
 }
 job.token=uid()
 requestAI({token:job.token,categories:batch.names,lessons:batch.rows.map(row=>row.text)})
}
function requestAI(data){send('cloudRun',data)}
function cloudReply(response){
 if(!job||response.token!==job.token)return
 if(response.error)return endJob(response.error)
 const {rows,names}=job.batch
 const usage=response.usage
 if(!Number.isFinite(usage?.input_tokens)||!Number.isFinite(usage?.output_tokens))job.cost=NaN
 else{
  const cost=(usage.input_tokens*.10+usage.output_tokens*.50)/1000000
  job.cost+=cost;sessionCost+=cost;sessionCalls++
 }
 const list=response.results
 if(job.structure)return receiveIdeas(list)
 if(!Array.isArray(list)||list.length!==rows.length||new Set(list.map(r=>r?.index)).size!==rows.length||
  !list.every(r=>validResult(r,names.length)&&Number.isInteger(r.index)&&r.index>=0&&r.index<rows.length)){
  return endJob('Invalid model response. This batch was skipped. Try again.')
 }
 for(const result of list){
  const row=rows[result.index]
  if(job.test)job.scores.push({...row.example,predicted:names[result.category]||'Inbox'})
  else if(db===job.db&&unchanged(row)){
   row.l.ai={signature:row.signature,category:result.category}
   if(job.auto)completeGrouping(row,names,db.categories[result.category]?.id)
  }else if(job.auto&&db===job.db)delete row.l.autoPending
 }
 job.done+=rows.length
 if(!job.test)save()
 nextBatch()
}
function stopJob(){
 if(!job)return
 send('cloudStop')
 endJob('Run stopped. Requests already sent may still be billed.')
}
function endJob(error=''){
 const finished=job
 job=null;aiError=error
 if(error&&finished.auto&&finished.db===db){
  if(finished.batch)delete finished.batch.rows[0].l.autoPending
  save()
 }
 setTimeout(pumpGrouping,0)
 if(!finished.test&&view==='map'&&connected)loadAI(++requestNo)
 const showing=dialog.open&&$('#aiPanel')
 if(!error&&finished.structure){
  if(showing)return displayIdeas()
  toast('Category ideas ready · ⌘G')
 }else if(!error&&finished.test){
  report=finished;report.duration=((Date.now()-finished.started)/1000).toFixed(1)
  if(showing)return showReport()
  toast('Comparison ready in Smart grouping')
 }else{
  if(showing)return aiSettings()
  if(error||!finished.auto)toast(error||'Grouping complete · '+finished.done+' lessons')
 }
 updateAI()
}
function showReport(){
 if(!report)return
 const rows=report.scores
 const pct=(group,k)=>(100*group.filter(r=>r[k]===r.expected).length/group.length).toFixed(1)+'%'
 const result=(label,group)=>`<tr><td>${label} (${group.length})</td><td>${pct(group,'baseline')}</td><td>${pct(group,'predicted')}</td></tr>`
 const main=rows.filter(r=>!['Custom','Abstain'].includes(r.group))
 const cost=Number.isFinite(report.cost)?' · ~$'+report.cost.toFixed(4):''
 const misses=rows.filter(r=>r.predicted!==r.expected)
 modal('Grouping accuracy',`<p>Category matches against the same 150 mock lessons and reference answers.</p>
 <table class="aiScores"><thead><tr><th>Test</th><th>Local</th><th>Luna</th></tr></thead><tbody>
 ${result('Main set',main)}${Object.entries({Direct:'Direct',Implicit:'Indirect',Expanded:'Detailed',Competing:'Competing',Custom:'Custom',Abstain:'Abstentions'}).map(([k,label])=>result(label,rows.filter(r=>r.group===k))).join('')}
 </tbody></table><p>Estimated API cost${cost||' unavailable'} · ${report.duration}s</p>
 ${option('aiSettings','Smart grouping settings','settings')}
 ${misses.length?'<hr><p>Missed by Luna · '+misses.length+'</p>'+misses.map(r=>'<p>'+esc(r.title)+'<br><b>'+esc(r.predicted==='Inbox'?'No category':r.predicted)+'</b> · Expected '+esc(r.expected==='Inbox'?'No category':r.expected)+'</p>').join(''):''}`)
}

// Only newly completed, unassigned entries go through this queue. Grouping
// runs outside the editor, so the next lesson can be written right away.
let preparing=false,sessionCost=0,sessionCalls=0
function queueGrouping(l){
 if(!connected||!db.categories.length||!lessonText(l).trim())return
 l.autoPending='api'
 save()
 setTimeout(pumpGrouping,0)
}
async function pumpGrouping(){
 if(!db||!connected||job||preparing||restorePending)return
 const l=active().find(x=>x.autoPending==='api'&&x.category==='none')
 if(!l)return
 const names=categoryNames(),text=aiText(l)
 if(l.autoPending==='api'&&connected){
  preparing=true
  const signature=await fingerprint(names,text)
  preparing=false
  if(job)return
  if(connected&&l.autoPending==='api'&&unchanged({l,text})&&l.category==='none'&&JSON.stringify(names)===JSON.stringify(categoryNames())){
   beginJob([{names,rows:[{l,text,signature}]}],false,true)
  }else setTimeout(pumpGrouping,0)
 }
}
function completeGrouping(row,names,id){
 const {l}=row
 if(!db.lessons.includes(l)||!l.autoPending)return
 if(l.deleted||l.category!=='none'){delete l.autoPending;save();return}
 if(!unchanged(row)||JSON.stringify(names)!==JSON.stringify(categoryNames())){delete l.autoPending;save();return}
 delete l.autoPending
 if(id&&id!=='none'&&category(id)!==general){
  recordEdit('Automatic filing',()=>{l.category=id},{only:l})
  const prior=document.activeElement,act=prior.dataset.act
  if(view!=='map'&&current()===l)meta()
  sidebar()
  if(view!=='map')list()
  if(!prior.isConnected&&act)focusOn(actionElement(act))
  if(!dialog.open)toast('Grouped in '+category(id).name+(current()===l?' · ⇧⌘M to change':''))
 }
 save()
}
function usageLabel(){
 return sessionCalls?'Estimated this session · $'+sessionCost.toFixed(5)+' · '+sessionCalls+' API request'+(sessionCalls===1?'':'s'):''
}

// Taxonomy requests are separate from filing. Only a user saving the normal
// category editor can add or rename a category.
let ideas=null
function suggestStructure(){
 if(!connected||job)return aiSettings()
 if(ideas?.db===db&&ideas.items.length)return displayIdeas()
 const names=categoryNames()
 const lessons=active().filter(l=>l.title.trim()&&!l.sample).sort((a,b)=>b.updated-a.updated).slice(0,200).map(l=>({
  title:Array.from(l.title).slice(0,160).join(''),category:db.categories.findIndex(c=>c.id===l.category)
 }))
 if(!lessons.length)return notice('Category ideas','Give a lesson a title first. Starter lessons are skipped.')
 modal('Category ideas',`<p>Ask Luna for up to three new categories or clearer names for the ones you have.</p><p>This sends your category names and the titles and category assignments of ${lessons.length} recent lessons to OpenAI. It excludes starter lessons, Trash, principles and notes. API charges apply.</p><p>You can edit each proposal before saving.</p>`,()=>{
  if(job||!connected)return aiSettings()
  aiError=''
  job={structure:true,db,token:uid(),batch:{names,rows:[]},ids:db.categories.map(c=>c.id),cost:0,done:0,count:1}
  aiSettings()
  requestAI({mode:'structure',token:job.token,categories:names,lessons})
 },'Ask Luna')
}
function receiveIdeas(list){
 const {names}=job.batch
 if(db!==job.db||JSON.stringify(categoryNames())!==JSON.stringify(names))return endJob('Categories changed. Please ask again.')
 if(!Array.isArray(list)||list.length>3||!list.every(r=>validResult(r,names.length)&&typeof r.proposal==='string'&&r.proposal.trim()&&r.proposal.length<=60&&typeof r.reason==='string'&&r.reason.length<=500)){
  return endJob('Luna returned invalid suggestions. Please try again.')
 }
 const seen=new Set(categories().map(c=>c.name.toLowerCase()))
 const items=[]
 for(const r of list){
  const name=r.proposal.trim().replace(/^#+\s*/,'').trim()
  if(!name||seen.has(name.toLowerCase()))continue
  seen.add(name.toLowerCase())
  items.push({name,reason:r.reason,id:job.ids[r.category],before:names[r.category]})
 }
 ideas={db,items}
 endJob()
}
function displayIdeas(){
 if(ideas?.db!==db)return suggestStructure()
 const items=ideas.items
 modal('Category ideas', '<p>'+(items.length?'Choose a proposal to edit. Only Save or Create changes your library.':'Luna found no category changes to suggest.')+'</p>'+
 items.map((item,i)=>`<button class="idea" data-act="aiEdit:${i}"><strong>${item.id?esc(item.before)+' → ':'New · '}${esc(item.name)}</strong><span>${esc(item.reason)}</span></button>`).join('')+
 (items.length?option('aiDismiss','Dismiss remaining ideas','x'):button('close','Done','','primary')))
}
function acceptIdea(i){
 const item=ideas?.items[i]
 if(!item||ideas.db!==db)return
 const c=item.id?db.categories.find(c=>c.id===item.id):null
 if(item.id&&c?.name!==item.before){ideas=null;return notice('Category changed','This proposal is out of date. Ask for new ideas.')}
 editCategory(c,item.name,()=>{ideas.items=ideas.items.filter(v=>v!==item)})
}
