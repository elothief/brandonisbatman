'use strict';
// The reader stores only the beat index and choices. Script order is presentation order.
const chapters = [
 ['01','The Absence of Tragedy','I','The Origin'],['02','The Fortunate Man','I','The Origin'],
 ['03','The Genuine Article','I','The Origin'],['04','The Physician','I','The Origin'],['05','The Debt','I','The Origin'],
 ['06','The Pattern','II','The Discovery'],['07','The Gala','II','The Discovery'],['08','The Uninvited Guest','II','The Discovery'],['09','The Investigation','II','The Discovery'],
 ['10','Other Hobbies','III','The Adventure'],['11','The First Hunt','III','The Adventure'],['TV','Channel Surfing','III','The Adventure'],
 ['12','The Laboratory','III','The Adventure'],['13','The Carnival','III','The Adventure'],['14','The Last Laugh','III','The Adventure'],
 ['15','The Aftermath','IV',''],['16','The Patient','IV',''],['17','Pick a Card','IV',''],['18','Tomorrow','IV','']
];
const beats=[];let currentChapter;
function scene(id){currentChapter=id}
function beat(art,text='',props={}){beats.push({chapter:currentChapter,art,text,...props})}
function say(art,speaker,text,props={}){beat(art,text,{speaker,...props})}
function ink(text,props={}){beat('',text,{format:'ink',...props})}
function visual(art,prop,props={}){beat(art,'',{prop,...props})}

function firstHunt(){
 scene('11');
 visual('shop','banana',{stamp:'21:00  /  The Narrows'});
 visual('street','',{action:'entry',actors:'entry'});
 say('street','Goon','What the hell are you supposed to be?',{actors:'entry'});
 visual('street','',{actors:'entry'});
 say('street','Goon','Is there a convention or something?',{actors:'entry'});
 beat('street','Choose your approach.',{type:'hunt',actors:'entry'});
 visual('street','address');
 visual('street','',{action:'fight',actors:'fight'});
 visual('street','',{action:'save',actors:'save'});
}

const questions=[
 ['Why have some patients already recovered?','Every breakthrough requires a few fortunate participants.'],
 ['Will everyone have access to the cure?','Naturally. Although innovation is, regrettably, an expensive business.'],
 ['How long have you actually had it?','Long enough to know that tonight will be unforgettable.']
];
const evidence=[
 ['Afflicted man',"His symptoms match Brandon’s patients.",'intruders'],
 ['Foundation photograph','Napier appears alongside the intruders.','foundation-photo'],
 ['Discarded Joker card','THE FINAL PERFORMANCE — MIDNIGHT.','intruders']
];
const approaches=['The Engineer','The Athlete','The Magician'];
const priorities=['Pursue the Joker','Secure the cure','Rescue the civilians'];


