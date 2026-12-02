'use strict';
const $=id=>document.getElementById(id);
const book=$('book'),modal=$('modal'),caption=$('caption'),choicePanel=$('choices');
const initial=()=>({i:-1,phase:'',picked:-1,seen:[],channel:0});
let state=initial(),historyStack=[];
function commit(newState){historyStack.push({...state,seen:[...state.seen]});state=newState;render()}
function set(fields){commit({...state,...fields})}
function go(i){commit({...initial(),i})}
function back(){if(modal.open||!historyStack.length||state.i===beats.length-1&&beats[state.i]?.format==='end')return;state=historyStack.pop();render()}
function allowed(b){
 if(!b)return true;
 if(b.type==='gala')return state.phase==='reply'||state.seen.length>0;
 if(b.type==='clues')return state.seen.length===3;
 if(b.type==='tv')return state.channel===2;
 if(b.type==='hunt'||b.type==='priority')return state.picked>=0;
 return b.format!=='end';
}
function advance(){
 if(modal.open)return;
 if(state.i<0){go(0);return}
 const b=beats[state.i];if(!allowed(b))return;
 if(b.type==='gala'&&state.phase==='reply'){if(state.seen.length<3){set({phase:'',picked:-1});return}}
 if(b.type==='tv'&&state.phase!=='invitation'){set({phase:'invitation'});return}
 if(b.type==='hunt'&&state.picked===2&&state.phase!=='what'){set({phase:'what'});return}
 if(state.i<beats.length-1)go(state.i+1);
}
function options(labels,select,{seen=[],active=-1,disableSeen=false}={}){
 labels.forEach((label,j)=>{
  const btn=el('button','choice'+(active===j?' active':''));btn.disabled=disableSeen&&seen.includes(j);
  btn.append(el('span','num',seen.includes(j)?'✓':String(j+1).padStart(2,'0')),el('span','',label));
  btn.onclick=()=>select(j);choicePanel.append(btn);
 });
}
function resolved(original){
 const b={...original};const j=state.picked;
 if(b.type==='gala'){
  if(state.phase==='reply'){Object.assign(b,{speaker:'Jack Napier',text:questions[j][1],art:'napier',prop:state.seen.length===1?'reaction':''})}
  else{b.text='Any questions, Doctor?';b.speaker='Jack Napier';options(questions.map(q=>q[0]),k=>set({phase:'reply',picked:k,seen:[...state.seen,k]}),{seen:state.seen,disableSeen:true})}
 }else if(b.type==='clues'){
  options(evidence.map(q=>q[0]),k=>set({picked:k,seen:[...new Set([...state.seen,k])]}),{seen:state.seen,active:j});
  if(j>=0){b.text=evidence[j][1];b.label=evidence[j][0];b.art=evidence[j][2];b.prop=j===2?'joker-card':j===1?'photo-mount':''}
 }else if(b.type==='hunt'||b.type==='priority'){
  const hunt=b.type==='hunt';const list=hunt?approaches:priorities;
  if(j<0)options(list,k=>set({picked:k,phase:'outcome'}));
  else if(hunt){
   delete b.actors;b.label=list[j];b.text='';
   if(j===0)b.art='gadget';
   if(j===1)Object.assign(b,{art:'roof',actors:'track',action:'track',text:'His years on the Hopkins track team had finally found another extracurricular application.',label:'Narrator'});
   if(j===2)Object.assign(b,{art:'street',actors:'entry',prop:'ace',speaker:state.phase==='what'?'Goon':'Brandon',text:state.phase==='what'?'What?':'Pick a card.'});
  }else{
   b.art=['stage','responders','dark-stage'][j];b.label=list[j];b.text='';
   if(j===0)Object.assign(b,{actors:'chase',action:'escape'});
   if(j===1)b.prop='case-handoff';
   if(j===2)Object.assign(b,{actors:'evacuation',action:'evacuation'});
  }
 }else if(b.type==='tv'){
  const c=state.channel;b.prop='tv'+c;b.label=['Gotham Evening News','Late-night food stream','Unauthorized signal'][c];
  b.text=c===2?(state.phase==='invitation'?'Come collect him.':'Found your little friend.'):'';
  if(c===2)b.speaker='Joker';
  if(c<2){const btn=el('button','choice channel-change','Channel +  →');btn.onclick=()=>set({channel:c+1,phase:''});choicePanel.append(btn)}
 }
 return b;
}
function render(){
 choicePanel.replaceChildren();caption.replaceChildren();caption.className='';$('folio').replaceChildren();$('location').replaceChildren();
 const cover=state.i<0;const b=cover?{art:'sky',format:'cover'}:resolved(beats[state.i]);
 const chapter=chapters.find(c=>c[0]===b.chapter);book.dataset.format=b.format||'panel';book.dataset.scene=b.chapter||'cover';
 const reveal=beats.findIndex(x=>x.format==='title');document.title=reveal>=0&&state.i>=reveal?'ABSOLUTE BRANDON: THE DEBT':'December 1';
 book.classList.toggle('no-caption',!cover&&!b.text&&!b.label&&!b.type&&!b.format);
 drawArt(b);
 if(cover){
  caption.append(el('span','kicker','Gotham City'),el('h1','cover-date','December 1'));
  const btn=el('button','','Begin');btn.id='begin';btn.append(el('span','','→'));btn.onclick=advance;caption.append(btn);
 }else{
  if(b.stamp)$('folio').textContent=b.stamp;
  if(b.format==='title'){const h=el('h1','reveal-title');h.append(el('small','','Absolute'),document.createTextNode('Brandon'),el('strong','','The Debt'));caption.append(h)}
  else if(b.format==='end')caption.append(el('div','candle'),el('h1','line',b.text));
  else if(b.text){
   const label=b.speaker||b.label||(b.type?'':'Narrator');
   if(label&&b.format!=='ink')caption.append(el('span','kicker',label));
   caption.append(el('p','line',b.text));if(b.speaker)caption.className='said';
  }
  if(chapter)$('location').append(el('em','','Act '+chapter[2]),el('span','',chapter[1]));
 }
 $('back').hidden=cover;$('back').disabled=!historyStack.length;
 $('next').hidden=cover;$('next').disabled=!allowed(cover?null:beats[state.i]);$('restart').hidden=cover;
 if(!cover&&b.format!=='end'&&!caption.children.length&&b.label)caption.append(el('span','kicker',b.label));
}
function closeDialog(){modal.close();book.classList.remove('dialog-open')}
function dialog(title,actions){
 modal.querySelector('h2').textContent=title;const area=$('modal-body');area.replaceChildren();
 for(const [label,fn] of actions){const btn=el('button','',label);btn.onclick=()=>{closeDialog();fn()};area.append(btn)}
 book.classList.add('dialog-open');modal.showModal();
}
function restart(){dialog('Restart from the beginning?',[['Keep reading',()=>{}],['Restart',()=>{historyStack=[];state=initial();render()}]])}
function chaptersDialog(){dialog('Chapters',[['Close',()=>{}],...chapters.filter(c=>beats.some(b=>b.chapter===c[0])).map(c=>[c[0]+' · '+c[1],()=>go(beats.findIndex(b=>b.chapter===c[0]))])])}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{dialog('Use your browser’s full-screen control.',[['Close',()=>{}]])}}
$('back').onclick=back;$('next').onclick=advance;$('restart').onclick=restart;$('full').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>{$('full').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')});
modal.addEventListener('close',()=>book.classList.remove('dialog-open'));
book.addEventListener('click',e=>{if(!modal.open&&state.i>=0&&!e.target.closest('button,footer,dialog')&&!choicePanel.children.length)advance()});
document.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(e.code==='KeyP'&&e.shiftKey){e.preventDefault();chaptersDialog();return}
 if(e.code==='KeyF'){e.preventDefault();fullscreen();return}
 if(e.code==='ArrowLeft'){e.preventDefault();back();return}
 const opts=Array.from(choicePanel.querySelectorAll('button:not(:disabled)'));
 if((e.code==='ArrowUp'||e.code==='ArrowDown')&&opts.length){e.preventDefault();const i=opts.indexOf(document.activeElement);opts[(i<0?0:(i+(e.code==='ArrowUp'?-1:1)+opts.length)%opts.length)].focus();return}
 if(/^[1-3]$/.test(e.key)){const btn=choicePanel.children[Number(e.key)-1];if(btn&&!btn.disabled){e.preventDefault();btn.click()}return}
 if(['Space','Enter','ArrowRight'].includes(e.code)){
  if(e.code!=='ArrowRight'&&document.activeElement?.matches('button')&&document.activeElement?.id!=='next')return;
  e.preventDefault();advance();
 }
});
motionSetting.addEventListener('change',render);render();

