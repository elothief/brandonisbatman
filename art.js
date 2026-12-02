'use strict';
const A='assets/art/', M='assets/memes/';
const motionSetting=matchMedia('(prefers-reduced-motion: reduce)');
function el(tag,cls,txt){const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node}
function picture(src,cls,alt=''){const node=el('img',cls);node.src=src;node.alt=alt;node.draggable=false;return node}
function meme(key,cls=''){return picture(M+key+(motionSetting.matches && key!=='clipping'?'-still.webp':'.gif'),cls)}
function plate(key){return picture(A+key+'.webp','plate')}
function actor(key,cls){return picture(A+key+'.webp','actor '+cls)}
const ensembles={
 waiting:[['goon-left','lead'],['goon-right','rear']],
 entry:[['goon-left','lead'],['land','crouch'],['goon-right','rear']],
 fight:[['goon-left','lead'],['recoil','brace'],['goon-right','rear']],
 save:[['goon-left','lead'],['recoil','brace'],['goon-right','rear']],
 chase:[['joker-run','runner'],['run','pursuer']],track:[['goon-right','rear'],['run','pursuer']],
 throne:[['joker-stand','stand']],standOff:[['land','crouch'],['joker-stand','stand']],shield:[['land','crouch']],
 free:[['land','crouch']],debut:[['land','debut']],shelter:[['civilians','civilians'],['land','shelter']],evacuation:[['civilians','evacuees'],['run','guide']],exit:[['joker-run','fugitive']]
};
function drawArt(b){
 const art=document.querySelector('#art'),obj=document.querySelector('#objects');
 art.replaceChildren();obj.replaceChildren();art.className=b.action?'action-'+b.action:'';
 if(b.art)art.append(plate(b.art));
 for(const [key,cls] of ensembles[b.actors]||[])art.append(actor(key,cls));
 if(b.action==='save')art.append(meme('cat','cat-hero'));
 if(b.prop)props(b.prop,obj,art);
}
function props(name,obj,art){
 if(name==='banana'||name==='reaction'||name==='pink'||name==='monkey'){
   const box=el('div','cameo cameo-'+name);box.append(meme(name));obj.append(box);return
 }
 if(name==='address'){const p=el('div','document small-card');p.append(el('small','','JOKER'),el('strong','','Former Napier Foundation Laboratory'),el('span','','19 Arkham Row · Gotham'));obj.append(p);return}
 if(typeof storyProp==='function')storyProp(name,obj,art);
}

