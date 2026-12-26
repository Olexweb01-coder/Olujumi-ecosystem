/* Sample content for the preview. In stage 2 onwards this comes from the database.
   Prices, sessions, the owner's name and the Roundtable date come from settings.ts. */
const DOORS=[
 {id:'tmm',name:'The Milliporter Maker',line:'Your private place to grow',who:'Porter',c:'#f4cf55'},
 {id:'tpc',name:'The Porters Clan',line:'Private creative community',who:'Porter',c:'#ff6a55'},
 {id:'wr',name:'WeRecalibrate',line:'Prayer together, every day',who:'Builder',c:'#ff9d3d'},
 {id:'fsh',name:'Food Should Heal',line:'The truth about our food',who:'Critic',c:'#8fe06a'}];
const NAV={
 tmm:{m:[['home','Home','house'],['courses','Courses','books'],['growth','My growth','plant'],['mentor','Mentorship','chalkboard-teacher'],['book','Book a session','calendar-check'],['badges','Achievements','trophy'],['certs','Certificates','certificate']],a:[['overview','Overview','chart-line-up'],['mentees','Mentees','user-focus'],['sessions','Bookings','clock'],['manage','Manage courses','pencil-simple'],['members','Members','users-three']]},
 tpc:{m:[['home','Home','house'],['messages','Messages','chat-circle'],['chat','Group chat','chats-circle'],['posts','Posts','note-pencil'],['partner','Accountability partner','handshake'],['porters','Porters','users-three'],['groups','Groups','circles-three-plus'],['roundtable','Roundtable','microphone-stage'],['events','Events','calendar-dots']],a:[['approve','Approvals and IDs','shield-check']]},
 wr:{m:[['home','Home','house'],['room','Prayer room','hands-praying'],['streak','My streak','flame'],['requests','Prayer requests','envelope-simple'],['events','Events','calendar-dots']],a:[['settings','Manage prayer','sliders-horizontal']]},
 fsh:{m:[['home','Home','house'],['board','Research board','kanban'],['vote','Vote the next topic','thumbs-up'],['tasks','My tasks','clipboard-text'],['published','Published','newspaper']],a:[['approve','Approvals','shield-check']]}};
const PEOPLE=[['Tomiwa Ade','Brand designer','#2b1a17'],['Kelechi Umeh','Filmmaker','#a85207'],['Zainab Bello','Spoken word poet','#7a1420'],['Seun Alabi','Illustrator','#46561d'],['Ifeoluwa Oni','Fashion maker','#8a3d16'],['Ebube Nwosu','Music producer','#5a2740'],['Boluwatife Ojo','Writer','#a31621'],['Mariam Sule','Photographer','#4b423d']];
/* The Builder's Incubator: its own people and its own content */
const BI={id:'bi',name:'The Builder’s Incubator',line:'Build and launch in 90 days',who:'Builder',c:'#ffcf3f'};
const BPEOPLE=[['Ngozi Eke','','#0f6b5c'],['Musa Bako','','#8a4b08'],['Teni Coker','','#7b2d8e'],['Dapo Ige','','#24406e'],['Halima Garba','','#a5303f'],['Chuka Obi','','#3d5a1a']];
function biSeed(){return{price:60000,days:90,from:'2026-12-20',to:'2027-01-31',porters:'free',pprice:30000,start:'',end:'',len:90,id:'',paid:0,over:0,next:0,auto:0,rounds:0,log:{},sent:[],offers:[],work:[],
 chat:[['Ngozi Eke','Four days to launch. Who can break my sign-up page tonight?','8:40'],['Dapo Ige','Send it. I have an old Android that breaks everything.','8:42'],['Teni Coker','I will read every word on it and tell you what confuses me.','8:47']],
 builds:[{id:1,by:'Ngozi Eke',t:'Stall Ledger',d:'Market women record sales by voice, in their own language.',s:2,day:86,need:['Testers','First customers'],up:[[85,'Voice notes now work in Yoruba and Igbo.'],[71,'Twelve traders used it for a full week.'],[40,'First version works on a small phone.']]},
  {id:2,by:'Musa Bako',t:'Okada Safe',d:'Share a trip with family in two taps before the bike moves.',s:1,day:52,need:['Developer','Partner to integrate'],up:[[50,'Trip sharing works without data for ten minutes.'],[21,'Rode with nine riders to see what they need.']]},
  {id:3,by:'Teni Coker',t:'Second Reader',d:'Writers swap one chapter a week and get real notes back.',s:1,day:29,need:['Designer','Honest feedback'],up:[[27,'Six writers are swapping chapters by email.'],[8,'Wrote the rules for giving notes.']]},
  {id:4,by:'Dapo Ige',t:'Cold Chain',d:'Small fish sellers rent freezer space by the day.',s:0,day:9,need:['Partner to integrate','First customers'],up:[[6,'Found two freezer owners in Makoko.']]},
  {id:5,by:'Halima Garba',t:'Kitchen Class',d:'Learn one northern dish live, every Saturday.',s:2,day:63,need:['Testers','Designer'],up:[[60,'Three free classes done. Forty people came.']]}],
 launches:[{id:11,t:'Rent Receipt',d:'Landlords send proper receipts from their phone.',by:'Chuka Obi',day:81,n:34},{id:12,t:'Choir Room',d:'Choirs practise their parts apart, then sing together.',by:'Halima Garba',day:90,n:51}],
 members:[['Ngozi Eke','Stall Ledger',4,79],['Halima Garba','Kitchen Class',27,51],['Musa Bako','Okada Safe',38,40],['Teni Coker','Second Reader',61,24],['Dapo Ige','Cold Chain',81,8]],
 reviews:[{by:'Ngozi Eke',s:4,t:'I had this idea for three years. I finished it here because someone asked me about it every day.',ok:1},{by:'Musa Bako',s:3,t:'Riding with other builders kept me honest. I want more people who can code.',ok:0},{by:'Dapo Ige',s:2,t:'I like the people, but nobody has replied to my build page yet.',ok:0}]}}
const fileDemo=n=>[['Tomiwa Ade','Case study film.mp4','Mon 14 Dec',0,{size:'186 MB',st:'gone'}],[n,'Portfolio drafts.zip','Tue 15 Dec',0,{size:'94 MB',st:'want'}]];
function clanSeed(){return{price:25000,from:'2026-12-01',to:'2026-12-31',allow:[['08030000417',''],['08030000122','TPC-3108-TOM']]}}
const CATS=[['Self development','plant'],['Sales','storefront'],['Marketing','megaphone'],['Personal branding','identification-badge'],['Business','briefcase']];
/* The owner of Olújùmí. Shown only where she is personally involved: mentorship, sessions and certificates. */
const OWNER=SETTINGS.owner;
const SESS=SETTINGS.sessions.map(s=>[s.name,s.minutes,s.price,s.about]),TIMES=SETTINGS.sessionTimes;
const seed=()=>({v:SETTINGS.dataVersion,name:'',keys:{tmm:0,tpc:0,wr:0,fsh:0,bi:0},owner:0,bi:biSeed(),clan:clanSeed(),
 tmm:{own:[],from:'',last:'c1',work:{},cat:'',cats:[],feed:['Halima bought Find your target market','Chisom finished a module','Bisi booked a clarity call'],
  members:[['Halima Yusuf','Instagram',78],['Chisom Eze','LinkedIn',44],['Bisi Lawal','Instagram',11],['Teni Ojo','LinkedIn',100]],
  goals:[['Wake up before 6 all week',1],['Post twice about my work',0],['Read 20 pages',0]],journal:[],
  mentor:{on:'',focus:'',tasks:[['Write your story in four honest lines',0],['Name three people you can help this month',0]],chat:[[OWNER,'Welcome. Tell me what you want to be true about you by June.','']]},mreq:[{who:'Halima Yusuf',note:'Wants to grow in Sales'}],
  book:[],days:[2,4,6],others:[['Teni Ojo','Brand review','Thu, 12:00'],['Halima Yusuf','Clarity call','Sat, 10:00']],
  courses:[
   {id:'c1',c:'Self development',t:'Start where you are',d:'Stop waiting to be ready. Begin with what you already have.',p:SETTINGS.coursePrices.c1,legs:[['See yourself',['Where you really are today','What you already carry']],['Build the habit',['One small thing, every day','What to do when you slip']],['Keep going',['Say no without guilt','Plan your next 90 days']]]},
   {id:'c2',c:'Marketing',t:'Find your target market',d:'Stop posting to everybody. Find the few people ready to pay.',p:SETTINGS.coursePrices.c2,legs:[['Look',['Who has bought before','Name one real customer']],['Listen',['Go where she already is','Ask five honest questions']],['Speak',['Write the offer she wants','Test it for seven days']]]},
   {id:'c3',c:'Sales',t:'Sell without begging',d:'Simple, calm selling for people who hate selling.',p:SETTINGS.coursePrices.c3,legs:[['Prepare',['Know what you are worth','Set a price and hold it']],['Talk',['Close the sale in chat','Answer "it is too costly"']],['Follow up',['Turn buyers into regulars']]]},
   {id:'c4',c:'Personal branding',t:'Be known for one thing',d:'Build a name people remember and trust.',p:SETTINGS.coursePrices.c4,legs:[['Choose',['Pick your one thing','Your story in four lines']],['Show',['Photos with only a phone','A profile that sells you']],['Stay',['Thirty days of posting']]]},
   {id:'c5',c:'Business',t:'Money that makes sense',d:'Keep simple records and know your real profit.',p:SETTINGS.coursePrices.c5,legs:[['Records',['Write down every naira']],['Profit',['What you truly made','Pay yourself first']]]},
   {id:'c6',c:'Marketing',t:'Content people save',d:'Posts that teach, get saved and bring people back.',p:SETTINGS.coursePrices.c6,legs:[['Ideas',['Thirty ideas in one hour']],['Make',['Hooks that hold','Film it in one take']]]}],
  done:{}},
 tpc:{un:{'Zainab Bello':1},myId:'',conn:['Tomiwa Ade','Zainab Bello'],sent:[],incoming:['Ebube Nwosu'],partner:'',asked:'',
  goals:[['Finish the portfolio case study',1],['Send two pitches',0],['Rest on Sunday',0]],
  chat:[['Tomiwa Ade','Morning, Porters. What is everyone building today?','8:02'],['Zainab Bello','I finally finished the poem I have been avoiding since October.','8:05'],['Kelechi Umeh','Read it at the Roundtable please.','8:06']],
  dm:{'Zainab Bello':[['Zainab Bello','The poem is done. Will you read it first, before the others?','8:11']],'Tomiwa Ade':[['Tomiwa Ade','You owe me an update on that case study.','Yesterday']]},
  posts:[{id:1,by:'Kelechi Umeh',q:'My client wants the full film before paying the balance. How do you hold your ground without losing them?',up:6,mine:0,at:'2h',c:[['Boluwatife Ojo','Send a watermarked cut. The clean file goes out when the money lands.'],['Seun Alabi','Put it in the agreement next time. It stops being awkward.']]},
   {id:2,by:'Seun Alabi',q:'I was about to quit illustration in August. This community talked me out of it. My first book cover is out.',up:19,mine:0,at:'5h',c:[['Zainab Bello','I have been waiting to read this post.']]},
   {id:3,by:'Mariam Sule',q:'I need a small, quiet space in Surulere for a two hour shoot this month.',up:3,mine:0,at:'1d',c:[['Ifeoluwa Oni','Use my studio on a weekday morning. Send me a message.']]}],
  groups:[{t:'Film',d:'Scripts, shoots and honest feedback on cuts.',n:14,s:'no'},{t:'Writers',d:'Poems, essays and one shared prompt each week.',n:22,s:'in'},{t:'Makers',d:'Fashion, craft and anything built by hand.',n:11,s:'no'}],
  seats:{0:'Tomiwa Ade',2:'Kelechi Umeh',3:'Zainab Bello',6:'Boluwatife Ojo',8:'Mariam Sule'},seat:-1,
  events:[{t:'Porters picnic',k:'Physical',w:'Sat 16 Jan, 2pm',p:'Venue shared with members',go:0,n:18},{t:'Portfolio night',k:'Virtual',w:'Thu 21 Jan, 7pm',p:'Inside the app',go:0,n:9}],
  req:[{k:'id',who:'Damilola Peters',note:'Tomiwa Ade knows them'},{k:'group',who:'Seun Alabi',note:'Film'}],issued:[]},
 wr:{tonight:0,stay:20,points:['Thanksgiving for the day','For the ones building with little','For families across the country','Silence. We wait and listen.'],
  pets:[{id:1,by:'Ngozi',t:'For my brother, who has an interview tomorrow morning.',n:23,me:0,ok:0},{id:2,by:'Anonymous',t:'For strength to begin again.',n:41,me:0,ok:0},{id:3,by:'Femi',t:'My mother is home from hospital. Thank you for standing with us.',n:67,me:0,ok:1}],
  events:[{t:'The Builders Watch, all night',k:'Physical',w:'Fri 29 Jan, 10pm',p:'Lagos, venue to be announced',go:0,n:52},{t:'Welcome session for new people',k:'Virtual',w:'Sun 3 Jan, 5pm',p:'Inside the app',go:0,n:17}],
  week:[['Wed',88],['Thu',94],['Fri',71],['Sat',63],['Sun',102],['Mon',97],['Tue',109]],slip:['Femi','Grace','Tolu']},
 fsh:{ask:0,role:'Fact finder',req:[{who:'Amara Obi',role:'Fact checker',note:'Food science student'}],
  items:[{id:1,q:'Does natural always mean safe?',s:3,img:'natural.jpg',owner:'Amina',ev:[['for','Food safety guidance on storage','Fresh food still spoils and can still carry germs.','Amina',0],['for','Market visit notes','Produce sat uncovered beside open drainage.','Chidi',0],['un','Seller interviews','Most sellers use the word with no test behind it.','Amina',0]]},
   {id:2,q:'What is really inside packaged fruit juice?',s:2,owner:'Chidi',ev:[['for','Labels from six brands','Two list sugar before fruit.','Chidi',0],['un','Producer websites','Fruit content is not stated.','Chidi',1]]},
   {id:3,q:'Does salt water remove pesticide from vegetables?',s:1,owner:'Amina',ev:[['un','Two studies found so far','They tested different washing times, so they do not agree.','Amina',0]]},
   {id:4,q:'How long can cooked rice stay on the counter?',s:1,owner:'',ev:[]},{id:5,q:'Which ripening methods are used in our markets?',s:0,owner:'',ev:[]},{id:6,q:'What does a balanced plate cost in Lagos today?',s:0,owner:'',ev:[]}],
  votes:{5:14,6:21},mine:0}});
const STAGES=[['Suggested','Waiting for votes','thumbs-up'],['Researching','Critics are gathering evidence','test-tube'],['In review','Other critics are checking it','eye'],['Published','Approved and public','seal-check']];
