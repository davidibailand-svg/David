def b1(t):
 rays(640,400,'0b6b45','15a066',t*.12);u=m(120.4,120.8)
 for j in range(18):bill(640+((j%3)-1)*150,600-(j//3)*46*u,1.0,.03*((j*7)%5-2))
 who('james',640,190+4*sin(5*t),104,'ask',.1,'talk');plate(640,664,'$16,000',50,gold,None,pop(120.45))
 for sg in(-1,1):
  k=m(120.7,121.4);go(640+sg*(760-330*k),470+20*sin(8*t+sg),1.7,sg*-.1);tube([(sg*300,0),(sg*20,0)],52,'5a3f9a',EDGE,6);puno(0,0,1.7,sg*1.4,True);end()
CL=[(121.45,'meat','MEAT','c9402f','e8604a',1,.88),(123.02,'tort','TORTILLAS','c98a1f','f0b43a',.88,.82),(123.9,'propane','PROPANE','2b55c9','4f86ff',.82,.76),(124.8,'permit','CITY PERMIT','42277f','6a48b8',.76,.71),(125.8,'shield','INSURANCE','0f7a86','1fb0b0',.71,.65),(126.75,'pump','GAS','a81c44','e04a6f',.65,.6),(127.95,'helper','HIS HELPER','2f8f4a','5fc26a',.6,.45),(128.85,'term','CARD FEES','3a4a9a','6a7fd8',.45,.42),(130.6,'truck','TRUCK PAYMENT','c9621a','ff9d2e',.42,.31)]
def b2(t):
 k=max(j for j,q in enumerate(CL) if q[0]<=max(t,121.45));cost(t,*CL[k])
def b3(t):
 bg(cabin);who('james',380,300+4*sin(4*t),130,'think',.5,'talk');rr(740,440,330,60,10,'8a5028',EDGE,6)
 for j in range(5):bill(905+((j%2)-.5)*30,430-j*26,.95,.05*(j-2))
 if t>134.3:plate(905,220,'PROFIT',72,sea,W,pop(134.42),-.04);accent(1090,150,-.8,1.2)
 else:plate(905,220,"WHAT'S LEFT",52,W,None,pop(133.0),-.03)
def b4(t):
 solid('16264a','2f4a8c');line(120,620,1160,620,W,8);bars(400,616,230,500,gold,'REVENUE',135.4);bars(880,616,230,158,sea,'PROFIT',135.7)
 u=m(136.6,137.5);x=640
 if u>0:
  line(x,130,x,130+318*u,cherry,14);[path([(x-34,130+34),(x,120),(x+34,130+34)],None,cherry,14)];
  if u>.95:path([(x-34,448-34),(x,458),(x+34,448-34)],None,cherry,14)
 if t>137.6:punch(960,250,'ENORMOUS',84,W,-.05,pop(137.7))
def b5(t):
 bg(nightstreet);cam(640,380,1.0+.08*m(138.9,142));go(640,610,1,0,pop(139.0,.4));tower(0,0,.98,'WEWORK',6,'3a3f7a',1);end()
 for sg in(-1,1):
  go(640+sg*420,620,1,sg*-(.5+.12*sin(2*t)));poly([(-12,0),(12,0),(120,-900),(-120,-900)],'fff6c82a');end()
 end();cast('star');boy(210,470,62,'point',.6,'shock',.04*sin(5*t))
def b6(t):
 bg(office2)
 for i,(w,x,p) in enumerate([('acct2',170,'hip'),('star',420,'think'),('acct',660,'ask'),('james',900,'hip'),('acct2',1130,'think')]):who(w,x,300+6*sin(5*t+i),76,p,.3,['win','smug'][i%2],.05*sin(4*t+i),flip=i%2)
 desk(500)
 for x in(230,640,1050):rr(x-90,430,180,110,8,'33395f',EDGE,5);rr(x-76,442,152,82,5,'cfeaff')
 plate(640,650,'SHARED OFFICES',50,W,None,pop(143.8))
def b7(t):
 solid('0b1440','23318a');[dot((i*211)%1280,(i*97)%720,2,'ffffffaa') for i in range(50)];globe(640,370,240)
 for i,(x,y) in enumerate([(520,280),(700,230),(780,370),(610,420),(500,460),(720,510),(650,320)]):
  tt=144.45+i*.14
  if t>tt:go(x,y,.55*pop(tt));path([(0,60),(-46,0,-46,-16),(-46,-66,46,-66,46,-16),(46,0,0,60)],cherry,EDGE,8);dot(0,-16,17,W);end()
def b8(t):
 bg(nightstreet);n=int(30*m(145.8,146.6))
 for q,x in enumerate((330,950)):
  rr(x-190,70,380,540,8,'3a4684',EDGE,7)
  for i in range(30):box(x-160+(i%5)*66,96+(i//5)*80,48,52,'ffe08a' if i<n else '252d5c',EDGE,3)
 plate(640,650,'FULL BUILDINGS',50,W,None,pop(145.9))
def b9(t):
 solid('1a0f4a','5a2aa8');[line((i*173)%1280,((i*97)+t*900)%900-90,(i*173)%1280,((i*97)+t*900)%900,'ffffff66',4) for i in range(24)]
 pts=[(80+i*20,640-520*(max(0,min(1,(i/50)))**2.2)*m(147.0,148.6)) for i in range(51)];path(pts,None,EDGE,26);path(pts,None,sea,15)
 x,y=pts[-1];go(x-30,y+10+5*sin(20*t),1.0,.62);flame(0,150,.9,0) if False else None;path([(-46,60),(-50,-60,0,-140),(50,-60,46,60),(-46,60)],W,EDGE,8);dot(0,-30,22,'39bafb',EDGE,6);path([(-46,20),(-90,80),(-40,62)],cherry,EDGE,6);path([(46,20),(90,80),(40,62)],cherry,EDGE,6);path([(-26,64),(-30,110,0,150+20*sin(30*t)),(30,110,26,64)],gold,EDGE,5);end()
def b10(t):
 rays(640,360,'0b6b45','15a066',t*.16)
 for i in range(26):bill((i*497)%1280,((i*117+t*600)%1000)-140,.8+.3*sin(i),i+t*2)
 punch(640,300,'BILLIONS',170,gold,-.04,pop(149.7));plate(640,480,'IN SALES, EVERY YEAR',50,W,None,pop(150.4))
def b11(t):
 rays(640,380,'2877db','469dff',-.11*t);cal(640,380,2.0*pop(151.9),'YEAR','2019')
def b12(t):
 bg(office2,5)
 for i,(w,x) in enumerate([('acct',180),('acct2',430),('acct',850),('acct2',1100)]):
  who(w,x,330-16*abs(sin(6*t+i)),92,'ask',.3,'win',.05*sin(6*t+i),flip=i>1);go(x+(90 if i<2 else -90),240-16*abs(sin(6*t+i)),.8,.1);path([(-26,-70),(26,-70),(20,0),(-20,0),(-26,-70)],'ffe9a0',EDGE,5);line(0,0,0,50,EDGE,6);line(-22,50,22,50,EDGE,6);end()
 desk(560)
 if t>154.2:punch(640,634,'$47 BILLION',120,gold,-.02,pop(154.75));plate(640,64,'VALUATION, 2019',44,W,None,pop(154.3))
def b13(t):
 q=560*m(157.6,158.6);go(0,-q);box(0,0,1280,470,grad(0,0,0,470,'8fd8ff','dff6ff'));box(0,470,1280,900,grad(0,470,0,1300,'1f7fd0','0a2a5e'))
 path([(430,470),(500,300),(600,240),(690,170),(780,300),(850,470),(430,470)],'f4fbff',EDGE,8);tower(640,300,.2,'WEWORK',5)
 path([(320,480),(960,480),(1010,760),(860,1090),(640,1220),(400,1080),(280,740),(320,480)],'9fd4f5',EDGE,8);path([(360,500),(600,500),(480,900),(380,760),(360,500)],'c8eafc',None)
 for i in range(14):path([(i*100,470),(i*100+50,456 +8*sin(3*t+i),i*100+100,470)],None,W,7)
 if t>158.0:punch(640,820,'– $',210,cherry,-.05,pop(158.2)+.04*sin(6*t))
 for i in range(8):dot(200+(i*137)%900,1200-((t*120+i*90)%680),10,'ffffff55')
 end()
def b14(t):
 solid('7a1a2a','c9402f');punch(640,86,'EVERY SINGLE YEAR',64,W,0,pop(160.4))
 for i in range(12):
  x=190+(i%6)*180;y=270+(i//6)*220;go(x,y,.86);rr(-80,-80,160,170,10,W,EDGE,6);rr(-80,-80,160,40,8,'44507f',EDGE,5);end()
  tt=160.7+i*.14
  if t>tt:
   k=2-min(1,(t-tt)/.12);go(x,y+20,k,-.15);label(0,0,'LOSS',46,cherry,W,8);end()
def b15(t):
 solid('1b1030','5a1c2a');glow(640,560,420,'ff7a1f88')
 for i in range(9):bill(420+(i%5)*110,560-(i//5)*50,1.1,.2*((i*3)%5-2))
 for i in range(7):flame(380+i*88,600,1.5+.3*sin(i*2),i)
 for i in range(14):
  u=(t*.6+i/14)%1;dot(380+(i*83)%560+30*sin(t*3+i),520-480*u,6*(1-u)+1,'ffce32')
 punch(640,140,'LOSING MONEY',92,W,-.03,pop(163.4))
def b16(t):
 rays(640,330,'33407f','4a5ab0',.05*t);ti=-.2*m(166.1,167.0)-.02*sin(3*t)
 def L():rr(-84,-120,168,120,10,cherry,EDGE,7);label(0,-60,'COSTS',40,W);[rr(-60+j*44,-160,40,38,5,'c98a4a',EDGE,5) for j in range(3)]
 def Rr():bill(0,-34,.9,.05)
 scale2(640,640,1.12,ti,L,Rr);plate(300,110,'LEASE + FIX UP',42,cherry,W,pop(166.4));plate(980,110,'WHAT IT CHARGED',42,W,None,pop(168.0))
def b17(t):
 rays(640,380,'2a2440','443a66',-.08*t);cal(640,380,2.0*pop(169.8),'NOVEMBER','2023')
def b18(t):
 bg(nightstreet);n=int(30*(1-m(171.6,172.3)))
 rr(420,70,440,540,8,'2f376a',EDGE,7)
 for i in range(30):box(456+(i%5)*76,150+(i//5)*70,54,46,'ffe08a' if (i*7)%30<n else '161b3c',EDGE,3)
 rr(400,60,480,72,8,W,EDGE,6);label(640,96,'WEWORK',54,nav);stampx(640,380,'BANKRUPT',130,172.35)
def b19(t):
 skyday();box(0,500,1280,220,'7ac75a');line(0,500,1280,500,EDGE,5);[rr(i*90,410,70,110,6,'e8c79a',EDGE,5) for i in range(15)]
 who('acct',420,300-10*abs(sin(6*t)),132,'ask',.3,'win',.06*sin(6*t));cast('star');boy(1120,400,92,'think',.6,'talk',0,flip=True)
 go(790,170,pop(174.9),-.03);path([(-90,60),(-190,130),(-40,76),(-90,60)],W,EDGE,7);rr(-210,-90,420,170,30,W,EDGE,7);label(0,-34,'“MY BUSINESS DOES”',28,purple);label(0,28,'$$$ A MONTH!',46,'0b8a5a');end()
def b20(t):
 rays(860,340,'5034a4','7951d0',.08*t);cast('star');boy(380,320,150,'point',.45,'smug',-.05);punch(900,330,'?',330,gold,.08*sin(4*t),pop(178.4))
def b21(t):
 solid('0f7a66','0a4f46');punch(640,190,'HOW MUCH OF IT',72,W,-.02,pop(180.35));punch(640,320,'DO YOU KEEP?',126,gold,-.03,pop(181.1));
 for j in range(3):bill(420+j*220,560+10*sin(4*t+j),1.3*pop(181.2+j*.1),.1*(j-1))
def b22(t):
 bg(cabin);cam(640-20*m(182.3,185),370,1+.05*m(182.3,185));who('james',430,300+3*sin(3*t),134,'think',.5,'talk');rr(700,500,330,40,8,'fffdf2',EDGE,6);go(1100,505,1,-.35);rr(-60,-9,120,18,4,gold,EDGE,4);end();glow(865,260,240,'fff0a066');end()
 [label(700+j*70,300-j*50-8*sin(4*t+j),q,54,W,EDGE,8) for j,q in enumerate(['$','÷','?','=']) if t>183+j*.25]
def b23(t):
 skyday();box(0,540,1280,180,'d8d3e6');line(0,540,1280,540,EDGE,6)
 for i in range(3):
  shop(230+i*410,580,1.1,[0,3,1][i]);tt=185.1+i*.25
  if t>tt:go(230+i*410,230+8*sin(5*t+i),pop(tt));dot(0,0,54,W,EDGE,6);label(0,0,'?',70,cherry);end()
 if t>186.1:stampx(640,470,'NEVER DO IT',88,186.15)
def b24(t):
 solid('140c30','2c1b63');poly([(560,-10),(720,-10),(1000,640),(280,640)],'fff6c833');ell(640,610,330,46,'fff6c844');taco(640,500+8*sin(5*t),1.9*pop(187.1),0);punch(640,140,'JUST ONE TACO',84,W,-.02,pop(188.1))
IN=[(189.45,'meat','meat'),(190.35,'tort','tortilla'),(191.15,'onion','onion'),(191.95,'cilantro','cilantro'),(193.0,'salsa','salsa'),(194.0,'plate','plate'),(195.1,'napkin','napkin'),(196.1,'term','card fee')]
def b25(t):
 rays(640,360,'ef8a24','ffb23d',.08*t);dot(640,360,150,'fff6dcaa',EDGE,5);taco(640,366,1.0+.12*hit(t if False else 0),0)
 for j,(tt,n,w) in enumerate(IN):
  if t>tt:
   q=-pi/2-pi/8*3+j*pi/4;x=640+430*cos(q);y=360+235*sin(q);k=pop(tt);line(640+165*cos(q),360+150*sin(q),x-90*cos(q),y-70*sin(q),EDGE,5);ic(n,x,y-14,.62*k*(1+.25*hit(tt+.15,.2)));plate(x,y+86,w.upper(),26,W,None,k)
def b26(t):
 desk(-10);desk(470);taco(420,400,1.8,-.04);n=1.30*m(196.9,198.4);tag(900,300,1.5*pop(196.95),'$%.2f'%n,-.05,'ff9aa8');plate(900,480,'COST TO MAKE',46,W,None,pop(197.1))
def b27(t):
 bg(lot,7);truck(860,650,1.2,0,'james','win');cast('star');boy(300,330+4*sin(5*t),126,'point',.6,'win',-.04);tag(860,150,1.2*pop(200.7),'$4.00',-.04)
def b28(t):
 bg(cabin,8);pad(640,370,860,470,'ONE TACO',-.02,pop(201.35));pl(860,470,1,'Price','$4.00',201.5,size=48);pl(860,470,2,'Cost to make','– $1.30',201.9,cherry,48)
 if t>202.2:line(-330,42,400,42,EDGE,7)
 pl(860,470,4,"WHAT'S LEFT",'$2.70',202.25,'0b8a5a',56);end()
 if t>203.6:mark(1120,560,1.4,True,203.7)
def b29(t):
 solid('2b55c9','173a8a');u=m(205.1,205.7);rr(160,250,960*u+1,190,12,gold,EDGE,8);label(640,200,'WHAT YOU CHARGE',46,W,EDGE,8) if u>.5 else None
 v=m(207.1,207.8)
 if v>0:rr(160,250,312*v+1,190,12,cherry,EDGE,8);label(316,500,'WHAT IT COSTS',36,W,EDGE,8)
 if t>208.6:
  k=pop(208.7);path([(490,470),(490,510),(1110,510),(1110,470)],None,W,9);line(800,510,800,545,W,9);punch(800,345,'$2.70',96,W,0,k);punch(800,612,'THE MARGIN',84,gold,-.02,pop(209.2))
def b30(t):
 rays(640,330,'c98a12','ffc33d',.12*t);path([(430,640),(850,640),(810,420),(470,420),(430,640)],W,EDGE,8);label(640,530,'#1',120,cherry);punch(640,320,'MARGIN',150,W,-.02,pop(210.6));go(640,170-6*abs(sin(5*t)),1.1*pop(211.2));path([(-70,40),(-86,-36),(-40,-2),(0,-60),(40,-2),(86,-36),(70,40),(-70,40)],gold,EDGE,6);end();[shine(640+(-1)**j*(330+40*(j%3)),160+j*80,24+12*sin(6*t+j)) for j in range(6)]
def b31(t):
 solid('33407f','222a5e');go(400,400,1.7*pop(213.2),.03*sin(9*t));path([(-34,-150),(34,-150),(22,-112),(118,-60,92,20),(80,64,0,64),(-80,64,-92,20),(-118,-60,-22,-112),(-34,-150)],gold,EDGE,8)
 for sg in(-1,1):dot(sg*30,-40,10,UV)
 path([(-34,6),(0,2,34,6)],None,UV,7);[line(-24+j*16,-6,-24+j*16,16,UV,6) for j in range(4)];end();plate(400,570,'SALES',64,W,None,pop(213.4))
 cast('star');boy(920,330,140,'ask',.5,'talk',.05*sin(4*t),flip=True);label(660,240,'…',120,W,EDGE,8)
def b32(t):
 bg(city,5);truck(300,650,1.05,0,'james','win')
 u=m(215.3,217.2)
 for i,(w,d) in enumerate([('star',0),('acct2',190),('acct',380)]):
  x=1300+d-520*u;q=sin(10*t+i)*(1-m(217.0,217.4));who(w,x,470+5*abs(q),62,'walk',.7,'win',step=q,flip=True)
  if t>216.6+i*.25:plate(x,340,'+$2.70',28,'9ff0c8',None,pop(216.6+i*.25))
def b33(t):
 low=t>223.0;bg(raincity);shop(400,610,1.75,3 if low else 0,'5¢ KEPT' if low else '70¢ KEPT')
 for i in range(100):
  x=760+(i%10)*44;y=180+(i//10)*42;dot(x,y,17,(cherry if low else sea) if (99-i)<(5 if low else 70)*m(223.2 if low else 219.4,224 if low else 220.6) else '3a4055',EDGE,3)
 rain();
 if not low:mark(630,250,1.4,True,221.7);plate(960,650,'SURVIVES',50,sea,W,pop(221.7))
 else:mark(630,250,1.4,False,224.0);plate(960,650,'PAYCHECK TO PAYCHECK',38,cherry,W,pop(224.4))
def b34(t):
 grocery();coin(640,360,230*pop(226.2,.4),'$',gold)
 if t>227.9:
  q=.17;c.move_to(640,360);c.arc(640,360,236,-pi/2,-pi/2+q);c.close_path();finish(sea,EDGE,7);line(700,130,860,120,W,8);punch(990,130,'2–3¢',110,'9ff0c8',-.03,pop(228.2))
 if t>230.6:plate(640,650,"THAT'S ITS MARGIN",48,W,None,pop(230.75))
def b35(t):
 grocery(0);cam(640,380,1.0+.06*m(231.9,236))
 R=[(0,q) for q in range(7)]+[(1,q) for q in range(5)]  # back row first; nobody's face behind a cart
 for r,q in R:
  i=q+r*2;sp,y,k=((262,415,.5),(400,650,.74))[r];n=(7,5)[r];x=((q*sp+t*(150,230)[r])%(n*sp))-200;go(x,y,k);path([(-190,-160),(-150,-160),(-120,-20),(110,-20),(140,-130),(-140,-130)],None,EDGE,16);path([(-138,-128),(138,-128),(108,-24),(-118,-24),(-138,-128)],'dfe6f588',EDGE,6)
  for j in range(5):rr(-120+j*50,-190-(j*31+i*17)%60,46,70+(j*31+i*17)%60,5,[cherry,gold,sea,'4f86ff','a06bd0'][(i+j)%5],EDGE,5)
  dot(-90,10,20,EDGE);dot(90,10,20,EDGE);end();who(['star','acct','acct2','james'][i%4],x-262*k,y-215*k,46*k*1.6,'walk',.4,'win',step=sin(9*t+i))
 end();punch(640,150,'GIGANTIC VOLUMES',92,W,-.02,pop(234.0))
def b36(t):
 solid('0b1440','23318a');rr(390,230,500,310,16,'33395f',EDGE,8);rr(412,252,456,266,8,'0f2a4a',EDGE,4);[line(440,290+j*40,440+(80+(j*71)%240)*min(1,m(236.8,237.4)+.2),290+j*40,['5dff9b','39bafb','ffce32'][j%3],12) for j in range(6)];path([(330,540),(950,540),(990,590),(290,590),(330,540)],'9aa4b8',EDGE,8)
 if t>238.0:
  for i in range(14):
   u=(t*.7+i/14)%1;coin(640+(i%7-3)*170*u,330-420*u+500*u*u,44*min(1,4*u),'$',sea)
 plate(640,120,'SOFTWARE',60,W,None,pop(237.0));
 if t>238.4:plate(640,660,'KEEPS FAR MORE',50,sea,W,pop(238.6))
def b37(t):
 if t<241.15:solid('0b1440','23318a');globe(640,360,230);[(lambda q:(path([(640,360),(640+260*cos(q),200+180*sin(q),640+(330+60*sin(3*t+j))*cos(q),360+300*sin(q))],None,'5dff9b',6),dot(640+(330+60*sin(3*t+j))*cos(q),360+300*sin(q),16,'5dff9b',EDGE,5)))(j*pi/5+t*.3) for j in range(10)]
 elif t<242.1:
  skyday();box(0,560,1280,160,'53506f');[shop(170+i*315,600,1.15,i) for i in range(4)];stampx(640,330,'NO STORES',110,241.3)
 else:
  grocery();[who(['acct','acct2'][i%2],170+i*235,330,80,'hip',.1,'talk') for i in range(5)];desk(540);stampx(640,330,'NO CASHIERS',104,242.8)
SC+=[(121.45,b1),(132.3,b2),(135.35,b3),(138.75,b4),(142.5,b5),(144.3,b6),(145.7,b7),(146.95,b8),(148.95,b9),(151.75,b10),(152.95,b11),(156.7,b12),(160.2,b13),(163.2,b14),(165.75,b15),(169.65,b16),(171.55,b17),(173.6,b18),(177.8,b19),(180.2,b20),(182.2,b21),(184.95,b22),(186.95,b23),(189.2,b24),(196.75,b25),(199.55,b26),(201.25,b27),(205.0,b28),(210.25,b29),(213.0,b30),(215.4,b31),(219.0,b32),(225.95,b33),(231.75,b34),(236.6,b35),(239.75,b36),(244.15,b37)]
seq('''
120.45 money_rustle .18
120.7 whoosh .12
121.6 paper_slap .12
123.05 paper_flip .16
123.95 clunk .16
124.9 stamp .18
125.9 pop_soft .2
126.85 soda_pour .1 0 .7
128.0 pop_soft .2
128.95 beep_print .12 0 .3
130.7 clunk .2
133.0 pop_soft .2
134.42 chime .14
135.45 thud .12
135.75 pop_soft .2
137.7 hit .7
139.0 riser .08 0 .9
142.6 office_tone .05 0 1.6
143.8 pop_soft .2
144.45 pop_soft .14 -.3
144.73 pop_soft .14 .1
145.0 pop_soft .14 .3
145.28 pop_soft .14
145.9 click .2
146.2 click .2 .2
147.0 riser .13
149.7 hit .6
149.8 money_rustle .16
151.9 paper_flip .2
153.2 curtain .08 0 1.0
154.75 hit .7
154.85 chime .16
157.6 whoosh .14
158.2 boom_soft .3
160.7 stamp .16 -.4
161.12 stamp .16 -.1
161.54 stamp .16 .2
161.96 stamp .16 .4
163.4 hiss .12 0 1.3
166.2 creak .16
168.0 pop_soft .18
169.8 paper_flip .2
171.7 whir .1
172.35 stamp .4
172.4 boom_soft .3
174.9 pop_soft .22
178.4 boing .1
180.35 pop_soft .2
181.1 hit .5
183.0 pen_click .2
185.1 pop_soft .16 -.4
185.35 pop_soft .16
185.6 pop_soft .16 .4
186.15 stamp .3
187.1 pop_soft .2
187.2 chime .1
189.5 pop_soft .18 -.3
190.4 pop_soft .18 .1
191.2 pop_soft .18 .3
192.0 pop_soft .18 .3
193.05 pop_soft .18 .2
194.05 pop_soft .18
195.15 pop_soft .18 -.3
196.15 beep_print .1 -.3 .3
197.0 bill_count .1 0 1.2
200.7 pop_soft .2
201.4 paper_slap .16
201.6 marker .1 0 .5
202.0 marker .1 0 .5
202.3 marker .1 0 .6
203.7 chime .16
205.15 whoosh .1
207.1 thud .1
209.2 hit .5
210.6 hit .5
211.2 chime .14
213.2 pop_soft .2
214.9 womp .08 0 .9
216.6 coin_drop .12 -.2 .8
216.85 coin_drop .12 .1 .8
217.1 coin_drop .12 .3 .8
219.05 thunder .12 0 2.4
219.5 bill_count .1 0 1.0
221.7 chime .13
223.0 thunder .16 0 2.4
224.0 error .11
226.2 coin_drop .18
228.2 pop_soft .2
230.75 pop_soft .2
232.0 footsteps .1 0 2.4
234.0 hit .5
236.8 typewriter .1 0 .8
238.0 coin_drop .13 -.2
238.6 coin_drop .13 .2
239.8 sparkle .08 0 1.2
241.3 stamp .28
242.8 stamp .28
''')
