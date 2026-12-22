"use strict"
const designs={lines:'Contours',plain:'Plain'}
function pageDesign(){
 const mode=Object.hasOwn(designs,db.design)?db.design:'plain'
 document.body.dataset.design=mode
 const lines=Array.from({length:33},(_,i)=>`<path d="M-20 ${25+i*2.7} C190 ${150-i*3} 270 ${-90+i*7} 477 ${43+i*2.8} S730 ${14+i*4} 850 ${8+i*2}"/>`).join('')
 $('#bookplate').innerHTML=mode==='lines'?`<svg width="100%" height="100%" viewBox="0 0 800 125" preserveAspectRatio="none" stroke="#e5ce99" stroke-width=".8" fill="none">${lines}</svg>`:''
}
function appearance(){
 modal('Page style','<p>Choose a header for your lessons.</p>'+Object.entries(designs).map(([id,name])=>option('design:'+id,name,document.body.dataset.design===id?'check':'')).join(''))
}
