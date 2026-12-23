def d1(t):
 rays(640,340,'92184c','d92e58',.12*t);cast('star');boy(420,310,150,'ask',.3,'shock',.07*sin(8*t));punch(890,280,'WHAT',120,W,-.05,pop(378.8));punch(890,430,'HAPPENED?',96,gold,-.05,pop(379.0))
def bankb(x,y,s,col='dfe3ee'):
 go(x,y,max(.001,s));path([(-250,-250),(0,-380),(250,-250),(-250,-250)],W,EDGE,8);rr(-230,-250,460,40,4,col,EDGE,7);[rr(-200+j*100,-210,50,180,4,W,EDGE,6) for j in range(4)];rr(-240,-30,480,40,4,col,EDGE,7);label(0,-290,'BANK',46,purple);end()
def d2(t):
 box(0,0,640,720,grad(0,0,0,720,'0fa37f','0a7a66'));box(640,0,640,720,grad(0,0,0,720,'d92e58','8f1838'));line(640,0,640,720,EDGE,8);pad(320,340,440,420,'ON PAPER',-.03,pop(379.7));pl(440,420,2,'Profit','+$',380.2,'0b8a5a',50);end()
 bankb(960,560,.95*pop(381.5));mark(320,600,1.5,True,381.0);mark(960,630,1.5,False,382.3)
def d3(t):
 bg(office2);[who(['acct','acct2'][i%2],130+i*170,330-6*abs(sin(6*t+i)),72,'hip',.2,'win',.04*sin(5*t+i)) for i in range(4)];desk(480)
 for i in range(4):ell(130+i*170,560,70,20,W,EDGE,5);taco(130+i*170,540,.42)
 who('james',1010,300,112,'ask',.3,'win',.05*sin(5*t),flip=True);desk(690)
 if t>385.4:plate(1010,640,'ONCE A WEEK',44,gold,None,pop(385.5));plate(420,90,'NEW CONTRACT',56,W,None,pop(384.0))
def d4(t):
 solid('8a4a2c','6b3420');go(640,370,pop(388.05),-.03);rr(-300,-300,600,620,8,'fffbe8',EDGE,8);label(0,-230,'CONTRACT',64,purple);[line(-230,-150+j*44,230-(j%3)*60,-150+j*44,'b9b4cc',12) for j in range(5)];path([(-200,240),(-160,190,-140,280,-100,230),(-70,200,-50,260,-10,236)],None,'26386b',7);end()
 if t>389.4:go(640,400,1+.05*sin(5*t),-.03);rr(-270,-60,540,130,10,'ffe34d',EDGE,6);label(0,4,'PAYS IN 60 DAYS',48,cherry);end()
def d5(t):
 rays(640,340,'c9621a','ff9d2e',.12*t);L=[(390.85,'meat','MEAT'),(392.2,'helper','HELPER'),(393.4,'pump','GAS TANK')]
 for j,(tt,n,w) in enumerate(L):
  if t>tt:ic(n,250+j*390,320,1.15*pop(tt));plate(250+j*390,520,w,46,W,None,pop(tt));mm=clamp((t-tt)/.6);bill(250+j*390,(70 if n=='helper' else 240)-260*mm,.9*(1-mm)+.001,3*mm)
 punch(640,640,'PAY TODAY',84,W,-.02,pop(390.95))
def d6(t):
 solid('16264a','2b4a8c');line(120,470,1160,470,W,12);u=m(394.9,397.6)
 for i in range(61):
  if i%5==0:line(120+i*17.3,450,120+i*17.3,490,W,6)
 label(280,530,'TODAY',38,W);label(1140,530,'DAY 60',38,gold);x=1120-0*u;bag(1120,380,.75,'38b86a');who('james',130,300,58,'think',.7,'talk')
 n=int(60*u);go(120+1000*u,430-14*abs(sin(16*t)),.8);dot(0,0,30,cherry,EDGE,6);end();punch(640,190,f'{n} DAYS',120,W,-.03);plate(640,640,'THE MONEY IS STILL FAR AWAY',44,W,None,pop(396.3))
def d7(t):
 bg(lot,3);sh=8*sin(50*t) if t<400.6 else 0;truck(620+sh,650,1.35,0)
 for i in range(9):
  u=(t*.8+i/9)%1;dot(1010+60*u+30*sin(i+t),470-300*u,28+60*u,'%s%02x'%('e8ecf4',int(220*(1-u))))
 who('james',150,420,80,'ask',.7,'shock',.08*sin(9*t));punch(560,150,'– $4,000',130,cherry,-.04,pop(400.45))
 if t>401.6:plate(560,270,'ENGINE REPAIR',44,W,None,pop(401.65))
def d8(t):
 bg(cabin,8);pad(470,370,640,440,'NOTEBOOK',-.02,pop(402.9));pl(640,440,2,'Making money','✓',403.3,'0b8a5a',44);end();who('james',1030,330,130,'point',.4,'win',.04*sin(5*t),flip=True)
def d9(t):
 bg(nightstreet,3);go(840,390,1);rr(-210,-300,420,600,20,'2f6bff',EDGE,9);label(0,-250,'BANK',56,W);rr(-160,-200,320,210,10,'10251c',EDGE,7);label(0,-140,'BALANCE',34,'5dff9b');label(0,-60,'$212' if t>406.0 else '...',84,cherry if t>406 else '5dff9b');rr(-110,60,220,26,6,'1b2440',EDGE,5);[rr(-90+(j%3)*66,120+(j//3)*50,48,36,6,W,EDGE,4) for j in range(9)];end()
 who('james',300,350,130,'ask' if t>406 else 'point',.5,'shock' if t>406 else 'talk',.05*sin(6*t))
 if t>407.6:plate(840,44,'KITCHEN RENT DUE',42,cherry,W,pop(407.7))
def d10(t):
 box(0,0,640,720,grad(0,0,640,720,'0fa37f','0a7a66'));box(640,0,640,720,grad(640,0,1280,720,'2f6bff','173a8a'));line(640,0,640,720,EDGE,8);punch(320,330,'PROFIT',120,gold,-.03,pop(410.0));punch(960,280,'CASH',120,W,-.03,pop(410.55));punch(960,420,'FLOW',120,W,-.03,pop(410.8));go(640,360,pop(409.2));dot(0,0,82,W,EDGE,8);label(0,0,'≠',110,purple);end()
def d11(t):
 rays(640,340,'0f7a66','18a084',.07*t);pad(470,360,620,430,'PROFIT',-.03,1);pl(620,430,2,'Jan – Dec','',412.4,size=44);pl(620,430,3,'Earned','+ $$$',413.0,'0b8a5a',50);end()
 go(980,350,1.3);[dot(0,0,120,W,EDGE,10)];[(go(0,0,1,j*pi/6),line(0,-104,0,-88,EDGE,7),end()) for j in range(12)];go(0,0,1,t*2.2);line(0,10,0,-78,cherry,9);end();go(0,0,1,t*.2);line(0,8,0,-52,EDGE,11);end();end();plate(640,650,'IN THEORY',56,W,None,pop(413.2))
def d12(t):
 rays(640,340,'173a8a','2b5ad0',.07*t);rr(420,220,440,300,24,'3a4684',EDGE,10);label(640,370,'BANK',70,W,EDGE,10)
 for sg,y,k in((-1,310,sea),(1,430,cherry)):
  rr(-20 if sg<0 else 860,y-44,440,88,6,'8d9ac0',EDGE,8)
  for i in range(4):u=(t*.7+i/4)%1;coin((-40+460*u) if sg<0 else (860+460*u),y,30,'$',k)
 plate(200,560,'COMES IN',46,sea,W,pop(416.3));plate(1080,560,'GOES OUT',46,cherry,W,pop(417.0))
def d13(t):
 solid('2b1a55','43307a');punch(640,110,'WHEN?',120,gold,-.03,pop(417.9))
 for j,(x,tt,w,k) in enumerate([(360,418.5,'IN',sea),(920,419.6,'OUT',cherry)]):
  if t>tt:
   go(x,370,1.5*pop(tt));dot(0,0,110,W,EDGE,10);[(go(0,0,1,i*pi/6),line(0,-94,0,-78,EDGE,6),end()) for i in range(12)];go(0,0,1,t*3+j);line(0,10,0,-72,k,9);end();dot(0,0,9,EDGE);end();plate(x,610,w,64,k,W,pop(tt))
def d14(t):
 bg(study,6);cam(640,360,1+.05*m(421,424));dtalk(400,300,150,'ask',.35);end();
 if t>421.8:plate(920,270,'ONE COMPANY',54,gold,None,pop(421.9),-.04);plate(920,390,'UNDERSTOOD IT',50,W,None,pop(422.6),-.04)
def garage():
 solid('c98a5a','8f5a34');[line(0,i*80,1280,i*80,'7a4a2a66',4) for i in range(9)];rr(90,60,520,330,6,'e6e9f4',EDGE,8);[line(90,60+j*66,610,60+j*66,'aab2c8',6) for j in range(1,5)];box(0,500,1280,220,'8a8494');line(0,500,1280,500,EDGE,7)
def d15(t):
 bg(garage)
 for i in range(8):x=900+(i%3)*120-(i//3)*0;y=600-(i//3)*100;rr(x-56,y-96,112,96,4,'d9a066',EDGE,6);line(x,y-96,x,y,'f2d6a8',14)
 rr(250,470,480,24,4,'c98a4a',EDGE,7);line(290,494,290,660,EDGE,14);line(690,494,690,660,EDGE,14);rr(380,300,220,170,12,'d9d3c4',EDGE,8);rr(402,320,176,116,6,'123a4a',EDGE,5);label(490,378,'>_',50,'5dff9b');cal(1020,200,.9*pop(425.0),'FOUNDED','1994',92);plate(400,130,'AMAZON',60,W,None,pop(424.3))
def d16(t):
 solid('16264a','2b4a8c');u=m(426.3,428.4);line(140,430,1140,430,'ffffff44',14);line(140,430,140+1000*u,430,gold,18)
 for i in range(10):
  x=140+i*111.1
  if x<=141+1000*u:
   dot(x,430,26,sea if i==9 else (sky if i==0 else cherry),EDGE,7);label(x,490,str(1994+i),28,W)
   if 0<i<9:label(x,370,'✗',42,'ff8a9d')
 plate(640,120,'YEARS WITHOUT A FULL-YEAR PROFIT',42,W,None,pop(426.6))
 if t>428.3:punch(960,270,'2003',120,gold,-.03,pop(428.4));plate(830,610,'FIRST FULL-YEAR PROFIT',42,sea,W,pop(428.8))
def d17(t):
 solid('8a4a2c','6b3420');u=pop(429.9);go(640,390,u,-.02);rr(-380,-330,760,680,8,'fffdf2',EDGE,8);label(0,-260,'2004',84,cherry);label(0,-180,'LETTER TO SHAREHOLDERS',44,purple);n=int(7*m(431.8,433.7))
 [line(-310,-110+j*56,310-(j%3)*90,-110+j*56,'b9b4cc',13) for j in range(n)]
 if n<7 and t>431.8:go(-310+(t*900)%600,-110+n*56,1,.5);path([(0,0),(14,-30),(120,-150),(150,-126),(36,-12),(0,0)],'2f6bff',EDGE,6);end()
 end()
def d18(t):
 rays(640,340,'0a7f86','10b3a0',.1*t);plate(640,190,'PROFIT',84,W,None,1)
 if t>435.9:line(440,196,440+400*m(435.95,436.2),180,cherry,20)
 punch(640,400,'FREE CASH FLOW',112,gold,-.02,pop(436.8));
 if t>437.2:plate(640,560,'THE NUMBER THAT MATTERED MOST',40,W,None,pop(437.3))
def d19(t):
 rays(400,340,'c98a12','ffc33d',.1*t);go(400,380,1.15,-.04);phone(0,0,1);rr(-80,-170,160,150,8,W,EDGE,5);rr(-50,-140,100,90,4,'d9a066',EDGE,5);rr(-80,40+(8 if 439.6<t<440 else 0),160,70,14,cherry,EDGE,6);label(0,76+(8 if 439.6<t<440 else 0),'BUY',40,W);end();end()
 if t>439.7:[coin(440+560*((t-439.7)*1.3-i*.14),380-160*sin(pi*clamp((t-439.7)*1.3-i*.14)),44,'$',gold) for i in range(5) if 0<(t-439.7)*1.3-i*.14<1]
 rr(940,240,240,260,12,'33395f',EDGE,8);label(1060,310,'AMAZON',42,W);bill(1060,420,1.0,.05);plate(1060,580,'PAID INSTANTLY',34,sea,W,pop(440.2))
def d20(t):
 bg(garage,5);who('acct2',360,320,134,'think',.5,'talk',.03*sin(3*t));k=int((t-441.1)*9);cal(860,330,1.7,'SUPPLIER',str(min(30,max(1,k*2))));plate(860,610,'PAID WEEKS LATER',50,W,None,pop(442.4))
def d21(t):
 if t<446.4:
  rays(640,420,'0b6b45','15a066',.12*t);[bill(640+((j%3)-1)*120,430-(j//3)*50-6*sin(5*t),1.2,.06*((j*5)%5-2)) for j in range(9)];[(tube([(640+sg*430,780),(640+sg*262,520)],84,'2f4a8c',EDGE,7),puno(640+sg*236,476,2.3,sg*-.35,True)) for sg in(-1,1)];punch(640,150,"IN AMAZON'S HANDS",82,W,-.02,pop(444.7))
 else:
  skyday();box(0,560,1280,160,'7ac75a');n=1+int(5*m(446.5,448.2))
  for i in range(n):h=110+i*70;x=170+i*190;rr(x-80,560-h,160,h,6,['d9a066','c98a4a'][i%2],EDGE,7);line(x,560-h,x,560,'f2d6a8',20)
  plate(420,120,'KEEP GROWING',60,gold,None,pop(446.9))
def d22(t):
 bg(cafe);who('acct2',900,270,104,'hip',.1,'win',.04*sin(4*t),flip=True);desk(530);cup(420,440,1.5*pop(448.8));[path([(390+j*34,250-10*sin(4*t+j)),(370+j*34,220,420+j*34,196,396+j*34,160)],None,'ffffffbb',10) for j in range(3)];plate(420,650,'STARBUCKS',50,W,None,pop(448.8))
def d23(t):
 bg(cafe,7);k=t>453.2
 if not k:
  go(420,380,1.2,-.05);phone(0,0,1);label(0,-130,'ADD MONEY',28,purple);label(0,-60,f'${int(25*m(451.6,452.6))}',84,'0b8a5a');rr(-76,40,152,64,14,sea,EDGE,5);label(0,72,'LOAD',34,W);end();end()
 else:go(430,370,1.25*pop(453.3),-.08);rr(-190,-120,380,240,20,'0fa37f',EDGE,9);shine(-110,-40,46,W);label(50,-40,'GIFT',46,W);label(50,20,'CARD',46,W);rr(-150,70,300,18,4,'ffffff88');end()
 fly(5,560,360,900,360,1.0,110,.8);bag(980,440,1.2,'38b86a');
 if t>454.7:cup(1160,520,.8);stampx(1080,600,'0 SERVED',44,455.9)
def d24(t):
 rays(640,380,'14523c','1f7a5a',.08*t);go(540,410,1);n=int(46*m(457.8,461.5));c.save();rr(-190,-230,380,460,50,None,None)
 c.restore()
 for i in range(n):x=-138+(i%7)*46;y=190-(i//7)*52;dot(x+(i//7%2)*10,y,28,gold,EDGE,5);label(x+(i//7%2)*10,y,'$',30,purple)
 rr(-190,-230,380,460,50,'dff4ff44',EDGE,10);rr(-210,-270,420,54,14,'5a3a24',EDGE,8);line(-150,-160,-150,120,'ffffffaa',14);end();plate(990,130,'LOADED',42,W,None,pop(460.5));plate(990,560,'NOT SPENT YET',44,W,None,pop(461.7))
 if t>462.7:punch(990,340,'$1B+',170,gold,-.04,pop(463.0))
def d25(t):
 bg(study);cam(640-20*m(465,470),350,1+.1*m(464.9,470));dtalk(520,310,176,'hip' if t<467.3 else 'ask',.2,'talk' if t<467.4 else 'smug');end()
 if t>465.7:plate(1020,180,'UNDERRATED',50,gold,None,pop(465.8),-.04)
def d26(t):
 bg(nightstreet);shop(640,600,1.8,3,'CLOSED',0);[line(500+j*60,420,560+j*60,330,'ffffff22',6) for j in range(3)];cast('star');boy(230,440,66,'think',.6,'talk');plate(640,80,'“THEY DIED BECAUSE THEY DON’T SELL”',38,W,None,pop(471.6))
 if t>472.9:go(1130,300,pop(473.0));dot(0,0,60,cherry,EDGE,7);label(0,0,'?',80,W);end()
def d27(t):
 if t<476.0:
  solid('0f7a66','0a4f46');[bars(260+i*190,600,120,80+i*80,sea,'',474.0+i*.16) for i in range(5)];u=m(474.2,475.4);q=[(200+i*18,540-i*8.6) for i in range(int(48*u)+1)];path(q,None,EDGE,28) if len(q)>1 else None;path(q,None,gold,17) if len(q)>1 else None;punch(420,150,'SALES UP',100,W,-.03,pop(475.0))
 else:
  rays(640,300,'d6336c','ff6f91',-.1*t);[who(['star','acct','acct2','acct'][i],210+i*285,340-26*abs(sin(8*t+i)),94,'ask',.1,'win',.06*sin(7*t+i),flip=i>1) for i in range(4)];plate(640,650,'HAPPY CUSTOMERS',54,W,None,pop(476.3))
def d28(t):
 bg(cabin,8);pad(640,360,760,440,'NOTEBOOK',-.02,1);pl(760,440,2,'Everything is fine','✓',478.6,'0b8a5a',50);end()
def d29(t):
 skyday();box(0,360,1280,360,'53506f');line(0,360,1280,360,EDGE,6);line(0,540,1280,540,'fff3c1',7)
 u=m(481.9,482.7);x=-120+1160*u;envl(x,450,1.1,.08*sin(20*t),'BILL','ff9aa8');[line(x-150-j*50,430+j*24,x-190-j*70,430+j*24,W,7) for j in range(3)]
 y=-60+330*m(480.2,483.5);go(y,630,1);path([(-90,30),(100,30),(120,10,90,-40),(80,-10),(-60,-10),(-90,30)],'e8c06a',EDGE,6);dot(-10,-30,58,'38b86a',EDGE,7);label(-10,-30,'$',60,W);dot(90,-52,8,EDGE);end()
 plate(1000,130,'BILLS: EARLY',46,cherry,W,pop(482.2));plate(360,130,'MONEY: LATE',46,sea,W,pop(481.0));[box(1150+(i%2)*26,364+(i//2)*30,26,30,[W,EDGE][(i//2+i)%2]) for i in range(24)]
def d30(t):
 if t<486.0:
  bg(city);house(640,640,1.5);[house(220+i*840,640,.9) for i in range(2)]
 elif t<488.1:
  bg(home);who('acct',420,280,100,'hip',.3,'win',.04*sin(4*t));who('acct2',760,290,96,'ask',.2,'win',.04*sin(4*t+1),flip=True);desk(500);bag(600,600,.8);plate(640,90,'GOOD INCOME',56,sea,W,pop(486.9))
 else:
  bg(home);who('acct',420,280,100,'think',.3,'shock',.06*sin(8*t));who('acct2',780,290,96,'ask',.2,'shock',.06*sin(9*t),flip=True);desk(500);[envl(250+i*150,580+(i%2)*30,.66,.12*(i%3-1)) for i in range(6)];plate(640,90,'STRESSED EVERY PAYDAY',50,cherry,W,pop(489.1))
def d31(t):
 solid('2877db','164a9a')
 for j in range(2):
  y=210+j*270;rr(60,y-110,1160,230,14,W,EDGE,8);label(160,y,'WEEK %d'%(j+1),40,purple);[rr(280+i*130,y-80,116,170,8,'e9edf8','8d94b0',4) for i in range(7)]
 for tt,i,w in[(490.4,1,'RENT'),(491.6,3,'CARD'),(493.0,5,'CAR')]:
  if t>tt:v=1-(1-min(1,(t-tt)/.25))**2;go(338+i*130,-80+290*v,1.0,.05*(i-3));rr(-62,-52,124,104,10,cherry,EDGE,7);label(0,0,w,36,W);end()
 if t>494.2:line(290,320,1190,320,cherry,12);
 if t>495.3:go(338+130*2,480,pop(495.4));rr(-70,-52,140,104,10,sea,EDGE,7);label(0,-14,'PAY',34,W);label(0,24,'CHECK',30,W);end()
def deep():
 box(0,0,1280,720,grad(0,0,0,720,'1f7fd0','0d3f86','06183f'));[poly([(i*260,0),(i*260+90,0),(i*260-120,720),(i*260-300,720)],'ffffff10') for i in range(8)];[ell(i*200,720,170,60+(i%3)*30,'081c40') for i in range(8)]
def d32(t):
 bg(deep);lv=1-.97*m(499.2,503.6);low=lv<.3;y=350+10*sin(2*t);go(470,y,1,.05*sin(2*t));rr(-190,40,70,190,30,gold,EDGE,8);rr(-176,16,42,30,6,'8d94a8',EDGE,6);end();who('james',470,y-40,124,'ask' if low else 'hip',.3,'shock' if low else 'smug',.05*sin((9 if low else 2)*t));dot(494,y-44,186,'bfe9ff33',EDGE,10);path([(372,y-150),(404,y-190,450,y-204)],None,'ffffffcc',12)
 for i in range(10):
  u=(t*.5+i/10)%1
  if lv>.05 or i<2:dot(590+30*sin(4*t+i)+i*4,y-100-420*u,6+8*u,None,'ffffffaa',4)
 rr(960,130,140,470,18,'0a1c44',EDGE,9);rr(976,584-438*lv,108,max(3,438*lv),8,cherry if low else sea,EDGE,5);label(1030,90,'CASH',50,W,EDGE,8);label(1030,650,f'{int(100*lv)}%',50,cherry if low else W,EDGE,8)
 if t>497.3 and t<499.2:plate(560,640,'CASH = OXYGEN',58,W,None,pop(497.5))
 if low and int(t*5)%2:rr(6,6,1268,708,4,None,'ff304fcc',22)
def d33(t):
 bg(study,6);dtalk(330,300,146,'point',.5);go(900,360,pop(505.5),-.04);rr(-270,-210,540,420,10,'fffbe8',EDGE,8);label(0,-130,"“I'LL PAY YOU",50,purple);label(0,-60,'NEXT MONTH”',50,purple);[line(-200,20+j*46,200-(j%2)*80,20+j*46,'b9b4cc',11) for j in range(2)];path([(-180,150),(-140,110,-110,180,-70,140),(-30,120,0,160,40,140)],None,'26386b',7);end()
 if t>506.7:
  x=900+130*sin(.9*(t-506.7)*2);dot(x,330,110,'ffffff22',EDGE,24);dot(x,330,110,None,'dfe3f2',14);tube([(x+80,410),(x+160,490)],30,'8a4a2c',EDGE,6)
 if t>508.6:plate(900,630,'WHEN, EXACTLY?',50,gold,None,pop(508.7))
SC+=[(379.6,d1),(383.15,d2),(387.95,d3),(390.75,d4),(394.7,d5),(398.25,d6),(402.8,d7),(405.25,d8),(408.75,d9),(411.65,d10),(414.95,d11),(417.65,d12),(420.95,d13),(424.05,d14),(426.0,d15),(429.75,d16),(433.8,d17),(438.15,d18),(441.0,d19),(443.35,d20),(448.55,d21),(451.1,d22),(457.55,d23),(464.75,d24),(469.85,d25),(473.75,d26),(477.45,d27),(480.0,d28),(483.65,d29),(490.25,d30),(497.2,d31),(505.25,d32),(999,d33)]
seq('''
378.8 boing .14
379.8 paper_slap .14
381.0 chime .1
381.5 clunk .2
382.3 error .13
384.0 pop_soft .2
385.5 pop_soft .2
388.05 paper_slap .2
389.45 marker .16
390.9 cashless .0
390.95 pop_soft .2
391.0 money_rustle .12 -.3 .7
392.25 money_rustle .12 0 .7
393.45 soda_pour .12 .3 .9
394.9 tick .12 -.3 .2
395.2 tick .12 -.2 .2
395.5 tick .12 -.1 .2
395.8 tick .12 0 .2
396.1 tick .12 .1 .2
396.4 tick .12 .2 .2
396.7 tick .12 .3 .2
398.9 clunk .22 .2
399.2 hiss .16 .3
399.9 clunk .18 .2
400.45 hit .6
401.65 pop_soft .2
403.0 paper_slap .14
403.4 marker .1 0 .6
405.5 beep_print .12 .2 .4
406.0 error .14
407.7 stamp .2
409.2 pop_soft .2
410.0 hit .4
410.55 hit .4
412.4 marker .08 0 .5
413.0 marker .08 0 .5
413.6 tick .1 .3 .2
414.0 tick .1 .3 .2
414.4 tick .1 .3 .2
415.3 coin_drop .13 -.3 .9
416.3 coin_drop .13 -.3 .9
417.0 coin_drop .13 .3 .9
417.9 hit .4
418.5 pop_soft .2 -.3
419.6 pop_soft .2 .3
421.9 pop_soft .2
422.6 pop_soft .2
424.3 clunk .16
425.0 paper_flip .18
426.4 click .14 -.4
426.7 click .14 -.2
427.0 click .14 -.1
427.3 click .14 .1
427.6 click .14 .2
427.9 click .14 .3
428.4 hit .5
428.8 chime .16
429.9 paper_slap .2
431.9 marker .12
432.8 marker .12
436.0 marker .16
436.8 hit .55
439.6 click .3 -.2
439.8 coin_drop .16
440.2 kaching .1
441.3 paper_flip .12 .3
441.8 paper_flip .12 .3
442.3 paper_flip .12 .3
443.5 money_rustle .16
444.7 pop_soft .2
446.6 clunk .16 -.3
446.95 clunk .16 -.1
447.3 clunk .16 .1
447.65 clunk .16 .3
448.7 hiss .1 -.2 1.2
448.8 clunk .16 -.2
451.6 click .2
452.2 beep_print .1 0 .3
453.3 pop_soft .2
453.8 coin_drop .13 .2
455.9 stamp .24 .3
457.8 coin_drop .13 -.1
458.5 coin_drop .13 .1
459.2 coin_drop .13
460.0 coin_drop .13 -.1
460.7 coin_drop .13 .1
463.0 hit .6
463.1 chime .12
465.8 pop_soft .2
470.0 city_night .06 0 3.0
471.6 pop_soft .18
473.0 pop_soft .2
474.0 pop_soft .16 -.3
474.16 pop_soft .16 -.1
474.32 pop_soft .16
474.48 pop_soft .16 .1
474.64 pop_soft .16 .3
475.0 powerup .08 0 1.0
476.3 pop_soft .2
478.6 marker .1 0 .6
479.4 chime .12
481.0 pop_soft .16 -.3
481.9 whoosh .18
482.2 paper_slap .18 .3
486.1 pop_soft .16
486.9 coin_drop .12
488.15 womp .1 0 .9
489.1 pop_soft .2
490.6 stamp .22 -.2
491.8 stamp .22
493.2 stamp .22 .2
495.4 pop_soft .22
495.5 womp .08 0 .9
497.3 hiss .12 0 1.2
498.4 hiss .08 0 1.0
500.5 tick .12 .3 .2
501.0 tick .12 .3 .2
501.5 tick .13 .3 .2
502.0 error .07 .3 .3
502.5 error .08 .3 .3
503.0 error .09 .3 .3
503.6 womp .13
505.5 paper_slap .18
506.8 whoosh .08
508.7 pop_soft .22
'''.replace('390.9 cashless .0\n',''))
