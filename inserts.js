'use strict';
function panel(obj,cls=''){const p=el('div','document '+cls);obj.append(p);return p}
function label(p,t){p.append(el('small','',t))}
function title(p,t){p.append(el('strong','',t))}
function detail(p,t){p.append(el('div','detail',t))}
function stripe(obj,t){const p=el('div','strap',t);obj.append(p);return p}
function card(obj,ace=false){
 const p=el('div','playing-card');p.append(el('b','corner',ace?'A':'J'),el('div','suit-mark',ace?'♠':'♦'),el('b','reverse',ace?'A':'J'));obj.append(p);return p
}
function mapPaper(obj,records){
 const p=panel(obj,'map-paper');label(p,'Gotham General  /  Records');title(p,records?'Follow-up register':'Returning cases');
 if(records){p.append(el('div','record-row','District  /  Outcome'));for(const v of ['The Narrows  ·  Recurring','East End  ·  Recurring','Upper Gotham  ·  Permanent recovery'])p.append(el('div','record-row',v));return}
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 500 190');svg.setAttribute('class','map');
 // Anonymous district outlines, streets and case markers. No patient identifiers.
 svg.innerHTML='<defs><pattern id="blocks" width="27" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)"><rect width="22" height="18" rx="2" fill="#798d8b"/></pattern></defs><rect width="500" height="190" fill="#223d48"/><path d="M-10 0H261L210 66 230 110 134 190H-10z M304 0H510V190H210l52-74-12-56z" fill="url(#blocks)"/><path d="M25 140L421 21M114 -6l185 211" stroke="#cdbfa4" stroke-width="4"/>';
 for(const [x,y] of [[47,106],[60,128],[87,114],[101,135],[121,123],[130,94],[148,138],[154,109],[174,86],[175,108],[187,72],[350,43],[391,58]]){
 const c=document.createElementNS(svg.namespaceURI,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','5.8');c.setAttribute('fill','#f7a35c');c.setAttribute('stroke','#392c27');svg.append(c)}
 p.append(svg,el('div','map-key','●  Recurring cases  /  The Narrows & East End'));
}
function tv(obj,c){
 const tv=el('div','television');const face=el('div','screen');tv.append(face);
 const img=c===2?plate('signal'):c===0?plate('sky'):null;if(img)face.append(img);
 if(c===0){const clip=el('div','news-cut');clip.append(meme('news'));face.append(clip)}
 if(c===1){face.append(el('div','station','Late-night food stream'));const food=meme('food','food-cut');face.append(food)}
 if(c===2){const inset=el('div','captured');inset.append(meme('cat'),el('i','bars'));face.append(inset)}
 face.append(el('div','screen-tag',c===0?'Gotham Evening News':c===1?'Late-night food stream':'Unauthorized signal'));
 tv.append(el('div','tv-rail','CH '+String(c+1).padStart(2,'0')));obj.append(tv);
}
function storyProp(name,obj,art){
 if(name.startsWith('tv')){tv(obj,Number(name.slice(2)));return}
 if(name.startsWith('clock-')){const p=panel(obj,'clock');label(p,name==='clock-before'?'November 30':'December 1');title(p,{'clock-before':'23:59','clock-zero':'00:00','clock-one':'00:01'}[name]);return}
 if(name==='map'||name==='records'){mapPaper(obj,name==='records');return}
 if(name==='family'){stripe(obj,'His parents immigrated in the 1990s and built a financially stable life.');return}
 if(name==='degrees'){const p=stripe(obj,'Biomedical Engineering · Computer Science · Mathematics');p.append(el('small','','Double major  /  Mathematics minor'));return}
 if(name==='watch'){obj.append(picture(A+'watch.webp','memory-portrait'));return}
 if(name==='admission'){stripe(obj,'Medical school  /  Admission accepted');return}
 if(name==='seasons'){const p=el('div','seasons');['Winter','Spring','Autumn','Winter'].forEach(t=>p.append(el('span','',t)));obj.append(p);return}
 if(name==='clipping'){
  const p=panel(obj,'newsprint');label(p,'Gotham City  /  December 1');title(p,'The Gotham Gazette');p.append(el('hr'));
  const row=el('div','news-row');const photo=meme('clipping');photo.alt='Small unidentified photograph in the newspaper';row.append(photo);
  const article=el('div','');article.append(el('h2','','Witness declines to elaborate.'),el('div','press-lines'));row.append(article);p.append(row);return
 }
 if(name==='invite'){const p=panel(obj,'invitation');label(p,'The Napier Foundation');title(p,'The Gotham Charity Gala');detail(p,'The unveiling of a historic medical breakthrough.');p.append(el('b','', 'December 1  ·  17:00'));return}
 if(name==='donor'){stripe(obj,'Jack Napier  /  Gotham General’s largest private donor');return}
 if(name==='photo-mount'){stripe(obj,'Napier Foundation  /  Archive photograph');return}
 if(name==='joker-card'||name==='ace'){card(obj,name==='ace');return}
 if(name==='joker-reveal'){const p=el('div','name-reveal','The Joker');obj.append(p);return}
 if(name==='departure'){stripe(obj,'Upper Gotham  /  Gala exit');return}
 if(name==='passage'){art.append(el('div','hidden-door'));const door=plate('study');door.className='plate sliding-shelf';art.append(door);return}
 if(name==='equipment'){const p=el('div','equipment');['gauntlet','cave','armoring'].forEach((key,i)=>{const f=el('div','detail-crop crop-'+i);f.append(plate(key));p.append(f)});obj.append(p);return}
 if(name==='ledger'||name==='ledger2'){
  const p=panel(obj,'file');label(p,'Napier Foundation  /  Sealed archive');title(p,name==='ledger'?'Origin of the condition':'Distribution ledger');
  if(name==='ledger'){detail(p,'Creator  /  The Joker');detail(p,'Genuine cure  /  Confirmed years ago')}
  else{detail(p,'Exclusive recipients  /  Wealthy associates');detail(p,'Public distribution  /  Withheld')}return
 }
 if(name==='punchline-file'||name==='sent'){const p=panel(obj,'file');label(p,name==='sent'?'Gotham emergency services':'Napier Foundation  /  Final performance');title(p,name==='sent'?'Transmission received.':'The Punchline');detail(p,name==='sent'?'Evidence and location forwarded.':'Citywide laughing nightmare  /  Midnight');detail(p,'Gotham Amusement Park');return}
 if(name==='monitor'){const p=panel(obj,'monitor');p.append(plate('signal'));return}
 if(name==='caged'||name==='free'){const p=el('div','cat-cage');p.append(meme('cat',name==='free'?'cat-free':''),el('div','cage-bars'));art.append(p);return}
 if(name==='drive'){art.append(actor('motor','vehicle'));return}
 if(name==='flying-cards'||name==='eclipse'){
  const p=el('div',name==='eclipse'?'last-card':'flying-deck');
  for(const mark of (name==='eclipse'?['♦']:['♠','♦','♣']))p.append(el('i','',mark));
  art.append(p);return
 }
 if(name==='case-handoff'){
  const p=el('div','transfer');p.append(picture(A+'gauntlet.webp','glove-detail'));
  const caseBox=el('div','cure-case');caseBox.append(el('span','','Genuine cure'));p.append(caseBox);obj.append(p);
  stripe(obj,'Emergency responders  /  Case received from the vigilante');return
 }
 if(name==='showtime'){stripe(obj,'The final performance  /  23:48');return}
 if(name==='off'){const p=panel(obj,'power');label(p,'The Punchline');title(p,'Deactivated');return}
 if(name==='secured'){stripe(obj,'Emergency dispatch  /  Civilians clear · Genuine cure recovered');return}
 if(name==='headline'){const p=panel(obj,'newsprint');label(p,'Gotham City  /  Late edition');title(p,'The Gotham Gazette');p.append(el('hr'));p.append(el('h2','','Napier operation exposed'));detail(p,'Unidentified vigilante seen at Gotham Amusement Park.');return}
 if(name==='access'){stripe(obj,'Gotham General  /  Emergency treatment available without financial restrictions.');return}
 if(name==='calendar'||name==='patrol'){
  const p=panel(obj,'calendar');label(p,'Calendar');title(p,'December 2');
  const rows=[['06:00','Morning exercise'],['08:00','Hospital rounds'],['10:30','Patient appointments'],['13:00','Department meeting'],['17:00','Return home']];
  if(name==='patrol')rows.push(['21:00','Patrol']);
  for(const [time,what] of rows){const row=el('div','appointment'+(what==='Patrol'?' added':''));row.append(el('b','',time),el('span','',what));p.append(row)}return
 }
 if(name==='alert'){const p=panel(obj,'alert');label(p,'Gotham evening bulletin');detail(p,'Giant playing card obstructs elevated railway.');return}
}

