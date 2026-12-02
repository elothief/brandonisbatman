'use strict';
// Stage directions are encoded as art, props, timestamps, and action cues.
scene('01');
ink('Every great superhero needs a tragic origin story.');
ink("Naturally, I spent an entire semester trying to find Brandon's.");
ink('I found virtually nothing.');
ink('There was, admittedly, the freshman roommate.');
ink('But that hardly qualified.');

scene('02');
beat('home','He was given security.',{prop:'family'});
beat('track','He was given opportunity.');
beat('track','Even his place on the Hopkins track team, by his own admission, involved a considerable amount of luck.');
beat('university','He made rather good use of it.',{prop:'degrees'});
beat('medstar','He found purpose.',{stamp:'MedStar  /  College years'});

scene('03');
beat('university','Brandon arrived at Hopkins without knowing what he wanted to become.');
beat('medstar','He volunteered. He conducted research. He explored.');
beat('university','Not to fulfill some predetermined checklist, but because he genuinely wanted to.');
ink('Civic engagement: 10/10.');
ink("For once, I couldn't accuse someone of larping.");
beat('admission','Eventually, he discovered what he wanted to become.',{prop:'admission'});
beat('admission','And for a while, he believed that was enough.');

scene('04');
beat('bed','He became very good at saving people.',{stamp:'Gotham City  /  Many years later'});
beat('bed','They became very good at coming back.',{prop:'seasons'});
beat('waiting','Gotham was laughing.');
beat('waiting','None of his patients found it funny.');
say('bed','Patient','Am I going to get better?',{stamp:'November 30  /  Gotham General Hospital'});
say('bed','Brandon','Of course.');
say('bed','Patient','For how long?');
ink('Every individual recovery was a success.');
ink('Together, they formed a pattern of failure.');
ink('He had spent his entire adult life learning how to repair the human body.');
ink('Nobody had taught him how to repair the world that kept breaking it.');

scene('05');
visual('office','clock-before');
beat('office','Happy birthday, Doctor.',{prop:'clock-zero'});
beat('office',"There was no single worst day of Brandon's life.",{prop:'clock-one'});
beat('office','There was only the same day, repeated.');
ink('Bruce Wayne became Batman because the world failed him.');
ink('Brandon becomes Batman because the world has, by his own admission, been unusually kind to him.');
ink('And that leaves him with a debt.');

scene('06');
beat('office','He had learned to find patterns in numbers.',{prop:'map',stamp:'09:00  /  Gotham General Hospital'});
beat('office','He never expected to find one in the faces of his patients.',{prop:'records'});
visual('office','clipping');
visual('office','invite');

scene('07');
say('ballroom','Jack Napier',"Ladies and gentlemen, after years of tireless research, I am delighted to announce that Gotham's suffering may finally come to an end.",{stamp:'17:00  /  Upper Gotham',prop:'donor'});
say('napier','Jack Napier','We have a cure.');
beat('ballroom',"I've watched Brandon interact with enough guest speakers to know that applause has never stopped him from asking a question.");
beat('napier','',{type:'gala'});
beat('ballroom','He answered every question without actually answering one.');

scene('08');
say('intruders','Goon','Wrong room, idiot!',{stamp:'18:30  /  The ballroom'});
say('intruders','Afflicted Goon','Boss! BOSS!');
say('napier','Jack Napier','Security.');
say('napier','Jack Napier','Apparently, someone misunderstood the dress code.');
beat('intruders','Everyone else was watching the man laughing.');
beat('napier',"Brandon was watching the man who wasn't.");

scene('09');
beat('intruders','Examine the three clues.',{type:'clues'});
say('intruders','Goon','What about the cure, boss?');
say('napier','Jack Napier',"Oh, we'll give them something to remember us by.");
say('intruders','Goon','And the people at the gala?');
say('napier','Jack Napier',"They've had their fun.");
say('napier','Jack Napier','Midnight is mine.');
beat('mirror',"The man funding Gotham's hospitals was also filling them.");
visual('mirror','joker-reveal');
visual('leave','');

scene('10');
beat('study','Medicine was a fulfilling profession.',{stamp:"20:00  /  Brandon's residence"});
beat('study','It was not, however, a particularly unpredictable one.');
beat('study','Some doctors played golf.',{prop:'passage'});
beat('cave','Brandon had other hobbies.',{action:'descent'});
beat('cave','In retrospect, perhaps a man this disciplined was always going to need an unusual hobby.',{prop:'equipment'});
beat('cave','He had spent years building things he never needed.');
beat('armoring','Tonight, he needed everything he had built.');
beat('cave','',{format:'title',actors:'debut'});
visual('street','drive',{action:'drive'});
firstHunt();

scene('TV');
beat('cave','',{type:'tv'});

scene('12');
beat('lab',"He had left research because he didn't want to spend his life in a laboratory.",{stamp:'22:00  /  Former Napier Foundation Research Facility'});
beat('lab','Apparently, life had other plans.');
beat('lab','The cure had existed for years.',{prop:'ledger'});
beat('lab','The shortage had not.',{prop:'ledger2'});
visual('lab','punchline-file');
visual('lab','sent');
say('lab','Joker','Who the hell are you?',{prop:'monitor'});
visual('lab','monitor');
say('lab','Joker',"Oh. You're doing the silent thing.",{prop:'monitor'});
say('lab','Joker','I like it.',{prop:'monitor'});
say('lab','Joker','Come to the carnival. I could use some company.',{prop:'monitor'});
beat('lab','Gotham had spent years waiting for a cure.');
beat('lab','The Joker had spent years waiting for an audience.');

scene('13');
visual('carnival','pink',{stamp:'23:00  /  Gotham Amusement Park'});
visual('carnival','monkey');
visual('carnival','caged');
visual('carnival','free',{action:'freed',actors:'free'});
say('rig','Goon',"The boss designed this himself. It's scientifically impossible to defeat.");
say('rig','Brandon',"That's not how that works.");
visual('wreck','');
beat('wreck','He had spent his life mastering order.');
beat('wreck','But perhaps a man who had mastered order could appreciate something that refused to be ordered.');
beat('carnival','For once, Brandon had no idea what the next hour would look like.');
beat('carnival','He found that he rather liked it.');

scene('14');
say('signal','Joker','Where have you been all my life?',{stamp:'23:40  /  The Main Stage'});
say('stage','Brandon','Working.',{actors:'standOff'});
say('stage','Joker','And on your night off, you decided to do this?',{actors:'throne'});
say('stage','Brandon','Something like that.',{actors:'standOff'});
visual('stage','showtime',{actors:'throne'});
visual('stage','',{actors:'chase',action:'chase'});
visual('stage','flying-cards',{actors:'shelter',action:'shelter'});
visual('stage','eclipse',{actors:'standOff',action:'stop'});
visual('dark-stage','off');
beat('dark-stage','Choose your priority.',{type:'priority'});
visual('responders','secured');
say('dark-stage','Joker','Same time next year?',{actors:'exit',action:'exit'});
ink('');

scene('15');
visual('sky','headline');
visual('responders','access');
visual('unmasked','',{stamp:'23:53'});
scene('16');
say('return','Patient',"You're still here?",{stamp:'23:55  /  Gotham General Hospital'});
say('return','Brandon','Apparently.');
say('return','Patient','They said they finally found something that works.');
say('return','Brandon',"That's the idea.");
say('return','Patient','So I might not have to come back?');
visual('return','');
scene('17');
say('cards','Brandon','Pick a card.');
beat('cards','For once, somebody in Gotham was laughing for the right reason.');
beat('sky','The city would remember the vigilante.',{prop:'watch'});
beat('cards','The patient would remember the card trick.');
ink('Neither needed to know they were the same man.');
scene('18');
visual('phone','calendar',{stamp:'23:59'});
visual('phone','patrol');
visual('phone','alert');
ink('I imagine Brandon will still be a very good doctor.');
ink('I suspect his evenings will be considerably less predictable.');
beat('','Happy birthday, Brandon.',{format:'end'});

