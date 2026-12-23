def e1(t):
 u=m(510.0,511.6);bg(raincity);c.push_group();rays(640,560,'ff9f1a','ffd45c',.1*t);g=c.pop_group();c.set_source(g);c.paint_with_alpha(u);rain(int(60*(1-u)));truck(800,650,1.05,0);who('james',330,320,130,'ask' if t>511.2 else 'hip',.3,'win' if t>511 else 'talk',.05*sin(5*t))
 if t>511.3:plate(800,140,'SURVIVED MONTH 3',54,sea,W,pop(511.4))
def e2(t):
 bg(city,5);X=lambda j:610+j*200-(t-512.6)*22
 def ppl():[wk(n,X(j),390,60,8,.4,'win',True) for j,n in enumerate(['worker','mia','acct','ana'])]
 ppl();who('james',190,330,120,'point',.6,'smug');k=min(3,int((t-512.6)/.9));u=ease(((t-512.6)/.9-k)*2) if k<3 else 1;q=max(0,k-1+min(1,u)) if k else 0;lx=X(q)+0;ly=386
 c.save();c.arc(lx,ly,126,0,2*pi);c.clip();c.translate(lx,ly);c.scale(1.7,1.7);c.translate(-lx,-ly);bg(city,5);ppl();c.restore()
 tube([(lx+92,ly+92),(lx+176,ly+176)],36,'8a4a2c',EDGE,6);dot(lx,ly,130,None,EDGE,28);dot(lx,ly,130,None,'dfe3f2',17);plate(760,90,"WHO'S BUYING?",62,W,None,pop(514.3))
def e3(t):
 rays(640,360,'2b55c9','4f86ff',.08*t);u=m(516.6,517.6);dot(420,360,230,'16264a',EDGE,9);c.move_to(420,360);c.arc(420,360,222,-pi/2,-pi/2+pi*max(.01,u));c.close_path();finish(gold,EDGE,6);dot(420,360,92,'2b55c9',EDGE,7);label(420,360,'≈ ½',70,W);plate(920,220,'HALF HIS SALES',52,gold,None,pop(517.4))
 [who(n,790+j*130,450-12*abs(sin(6*t+j)),50,'ask',.1,'win') for j,n in enumerate(['worker','mia','ana']) if t>518.2+j*.15]
def e4(t):
 solid('2877db','164a9a');[(rr(180+j*134,100+r_*130,122,116,8,W if j!=5 else 'ffe9a0',EDGE,5)) for j in range(7) for r_ in range(4)];[label(241+j*134,70,q,34,W) for j,q in enumerate('SMTWTFS')]
 for r_ in range(4):
  tt=519.95+r_*.35
  if t>tt:who('worker',180+5*134+61,138+r_*130,20*pop(tt),'ask',.2,'win')
 plate(640,665,'EVERY WEEK, SAME DAY',46,W,None,pop(521.7))
def e5(t):
 bg(city,5);truck(860,650,1.2,0,'james','win');who('worker',330,310+4*sin(5*t),132,'point',.6,'win',.04*sin(4*t));plate(330,60,'THE FRIDAY GUY',44,gold,None,pop(523.3))
def e6(t):
 rays(640,400,'ef8a24','ffb23d',.08*t);rr(180,470,920,40,12,'8a5028',EDGE,8);[taco(330+j*190,410,.8*pop(524.5+j*.14)) for j in range(3)];agua(930,350,1.0*pop(525.3))
 if t>527.2:punch(640,150,'$15 A WEEK',120,gold,-.03,pop(527.35));plate(640,610,'EVERY FRIDAY',50,W,None,pop(526.2))
def e7(t):
 solid('16264a','2b4a8c');n=int(52*m(529.3,531.3))
 for i in range(52):rr(120+(i%13)*81,330+(i//13)*78,68,64,7,'ffe9a0' if i<n else '33406e',EDGE,4);label(154+(i%13)*81,362+(i//13)*78,'$15',22,purple) if i<n else None
 punch(640,150,f'${15*n}',150,gold,-.03) if n<50 else punch(640,150,'$700+',170,gold,-.03,pop(531.2));plate(640,270,'IN SALES, FROM ONE PERSON',36,W,None,pop(531.5))
def e8(t):
 rays(640,360,'0b6b45','15a066',.12*t);who('worker',360,310,140,'ask',.3,'win',.06*sin(6*t));bag(880,520,1.9*pop(533.0),'38b86a');punch(880,160,'$500+',150,gold,-.03,pop(533.2));plate(880,280,'OF MARGIN',48,W,None,pop(534.0))
def e9(t):
 solid('5a2aa8','d0468f');go(400,370,1.3,-.06);phone(0,0,1);rr(-92,-170,184,200,10,gold,EDGE,5);taco(0,-60,.6);label(0,60,'BEST TACOS!',24,purple);rr(-70,90,140,46,10,'2f6bff',EDGE,4);label(0,114,'ORDER',26,W);end();end()
 for i in range(9):
  u=(t*.5+i/9)%1;x=640+(i%3)*50+40*sin(3*t+i);y=620-560*u;go(x,y,.8*(1-.4*u));path([(0,26),(-50,-10,-34,-44,0,-18),(34,-44,50,-10,0,26)],'ff304f',EDGE,5);end()
 who('james',1000,330,130,'think',.4,'talk',0,flip=True);plate(1000,80,'SOCIAL ADS',54,W,None,pop(539.0))
def e10(t):
 bg(city,5);u=m(540.4,542.2);wk('mia',-60+520*u,360,104,8*(1-m(542,542.3)));go(980,360,1.0);phone(0,0,1.1,.05);taco(0,-40,.6);end();end();tag(460,140,1.1*pop(543.6),'– $8',-.05,'ff9aa8');plate(660,650,'COST OF EACH NEW CUSTOMER',44,W,None,pop(541.6))
def e11(t):
 bg(cabin,8);bars(420,560,210,340,cherry,'THE AD',545.3);bars(860,560,210,340 if t<547.9 else 340,gold,'2 TACOS',546.6);punch(420,390,'$8',90,W,0,pop(545.6));punch(860,390,'$8',90,W,0,pop(546.9));go(640,390,pop(547.4));dot(0,0,60,W,EDGE,7);label(0,0,'=',80,purple);end();plate(640,90,'BARELY PAID FOR ITSELF',52,W,None,pop(547.95))
def e12(t):
 if t<551.8:
  rays(640,360,'0f7a86','1fb0b0',.1*t);rr(250,120,780,470,24,'fffdf2',EDGE,9);label(640,180,'TACO CARD',56,purple)
  for i in range(10):x=350+(i%5)*145;y=310+(i//5)*150;dot(x,y,56,'e9edf8','8d94b0',5);tt=550.0+i*.14;(taco(x,y+12,.42*pop(tt)) if t>tt else None)
  plate(640,650,'WEEKLY REGULAR',50,sea,W,pop(550.3))
 else:
  rays(640,330,'c98a12','ffc33d',.12*t);go(640,330,1.3*pop(551.6));path([(-90,-130),(90,-130),(80,20,0,40,0,40),(0,40,-80,20,-90,-130)],gold,EDGE,9);path([(-90,-100),(-160,-110,-150,-10,-70,-10)],None,EDGE,20);path([(90,-100),(160,-110,150,-10,70,-10)],None,EDGE,20);rr(-18,36,36,60,2,gold,EDGE,7);rr(-80,92,160,44,8,'7a4526',EDGE,8);label(0,-60,'$8',70,purple);end();plate(640,620,'BEST INVESTMENT OF THE YEAR',46,W,None,pop(553.1))
def e13(t):
 bg(study,6);dtalk(300,304,140,'point',.5)
 for j,k in enumerate((cherry,sea)):go(880,220+j*250,pop(555.2+j*.9),-.03+.05*j);rr(-240,-90,480,180,20,W,EDGE,8);rr(-240,-90,480,56,20,k,EDGE,8);label(0,-62,'HELLO, MY NAME IS',26,W);label(0,26,'?',90,purple);end()
def e14(t):
 skyday();box(0,540,1280,180,'7ac75a');u=m(558.2,559.6);x=1020-340*u;wk('ana',x,380,78,9*(1-u),.4,'shock',True);who('james',220,360,100,'point',.6,'win');magnet(420,430,.55,pi/2);[path([(520+j*50,390-20*j),(545+j*50,430,520+j*50,470+20*j)],None,'ffffffcc',9) for j in range(3) if (t*3-j)%3<1.6 and u<.7]
 plate(640,110,'CUSTOMER ACQUISITION COST',50,cherry,W,pop(559.2));tag(1080,240,.8*pop(560.1),'$8',.05,'ff9aa8')
def e15(t):
 solid('0f7a66','0a4f46');line(80,560,1200,560,'ffffff55',14);u=m(561,564.6);x=140+960*u;n=int(11*u)
 [coin(170+j*92,560-44-0*j,20+4.2*j,'$',gold) for j in range(n) if 170+j*92<x-50];wk('worker',x+20,390,70,9);plate(640,120,'LIFETIME VALUE',66,sea,W,pop(564.0));[label(170+j*230,630,q,30,W) for j,q in enumerate(['WEEK 1','MONTH 1','YEAR 1','YEAR 3','YEAR 5'])]
def e16(t):
 if t<568.7:
  bg(city,3);[(go(190+j*225,600,.55*pop(565.6+j*.15)),tower(0,0,1,['TACOS','BOOKS','SHOES','APPS','COFFEE'][j],5,['4f7fd0','c9583f','2f8f5a','8d6bff','c98a2a'][j]),end()) for j in range(5)];plate(640,90,'ONE STRATEGY',62,gold,None,pop(567.3))
 else:
  rays(640,360,'42277f','6a48b8',.1*t);u=1+1.6*m(569.4,570.6);plate(300,370,'COST',44,cherry,W);punch(560,370,'<',140,W,0,pop(569.6));plate(910,370,'VALUE',44*u,sea,W);plate(640,640,'MUCH BIGGER',50,W,None,pop(570.4))
def e17(t):
 store();desk(500);roast(640,440,1.5*pop(571.9,.4));tag(960,560,.9*pop(572.6));cast('star');boy(200,340,110,'point',.6,'win')
def e18(t):
 store();mcard(400,340,1.45*pop(574.8),-.06+.02*sin(3*t));cal(960,350,1.35*pop(575.9),'YEAR',str(2022+int(min(3,(t-575.9)*2.2))) if t>575.9 else '2022');plate(640,640,'PAID EVERY YEAR',52,W,None,pop(576.4))
def report(t,x,y,s,a,b_):
 go(x,y,max(.001,s),-.04);rr(-230,-290,470,600,8,'1a103c44');rr(-240,-300,470,600,8,'fffdf2',EDGE,9);box(-236,-296,462,130,'2458d0');label(-4,-230,a,50,W);label(-4,-110,'ANNUAL REPORT',40,purple);label(-4,-40,b_,64,cherry);[rr(-180+j*80,200-h,56,h,4,k,EDGE,5) for j,(h,k) in enumerate([(70,sea),(110,gold),(90,'4f86ff'),(150,cherry),(180,sea)])];end()
def e19(t):
 solid('8a4a2c','6b3420');report(t,640,380,1.05*pop(577.7),'COSTCO','2024')
def e20(t):
 rays(640,360,'2458d0','4f86ff',.1*t);mcard(640,190,.9,.04*sin(3*t));n=4.8*m(582.0,583.4);punch(640,430,f'${n:.1f} BILLION',130,gold,-.03,1+.06*hit(583.4));plate(640,590,'IN MEMBERSHIP FEES',52,W,None,pop(581.7))
def e21(t):
 solid('16264a','2b4a8c');line(180,620,1100,620,W,8);bars(430,616,240,315,gold,'MEMBERSHIPS',585.0);k=m(586.6,588.0);rr(730,616-480*k,240,480*k+1,8,sea,EDGE,7);label(850,654,'NET INCOME',30,W,EDGE,6);punch(430,240,'$4.8B',84,gold,0);
 if t>587.6:punch(850,90,'$7.3B',84,'9ff0c8',0,pop(587.7))
def e22(t):
 rays(480,360,'8a2436','c23a55',.08*t);dot(440,370,250,sea,EDGE,10);u=.655*m(590.2,592.2);c.move_to(440,370);c.arc(440,370,246,-pi/2,-pi/2+2*pi*max(.003,u));c.close_path();finish(gold,EDGE,7);label(520,330,'FEES',46,purple) if t>591.4 else None;punch(970,280,'≈ 2/3',170,gold,-.03,pop(592.1));plate(960,440,'OF THE ENTIRE PROFIT',35,W,None,pop(592.9))
def e23(t):
 grocery(0);items=[('tv',220,300),('cookies',640,280),('clothes',1060,300)];[(prod(n,x,y,.95*pop(594.6+j*.2)),plate(x,470,'MARGIN: TINY',30,'9ff0c8',None,pop(596.2+j*.15))) for j,(n,x,y) in enumerate(items)];plate(640,620,"THAT'S NOT WHERE THE MONEY IS",42,W,None,pop(597.6))
def e24(t):
 store();[(lambda x:(wk(n,x,300+(j%2)*50,72,9,.4,'win'),mcard(x+62,300+(j%2)*50+205,.3,-.15+.12*sin(6*t+j))))((j*220+t*170)%1540-130) for j,n in enumerate(['star','mia','acct','ana','worker','acct2','james'])];plate(640,640,'MILLIONS RENEW',62,gold,None,pop(600.7))
def e25(t):
 rays(640,380,'0a7f86','10b3a0',.1*t);roast(640,470,1.5);bulb(640,170,1.1*pop(604.6),t>604.8);tag(1010,470,.9,'$4.99',.05)
def e26(t):
 solid('e9edf8','cdd5e8');rr(130,60,1020,600,14,'fffdf6',EDGE,10);[rr(210+(j%6)*150,190+(j//6)*170,96,120,6,['ffb03a','4f86ff','8d6bff','2fc98f','ff7a5c','f06aa8'][(j*5)%6],EDGE,5) for j in range(18) if j//6<2 or True];rr(570,630,140,40,4,'9be4ff',EDGE,5);label(640,694,'ENTRANCE',28,purple);go(1010,116,.42);roast(0,0,1,0,True);end()
 u=m(606.6,608.7);P=[(640,630),(640,520),(480,520),(480,340),(780,340),(780,160),(960,130)];L=[0]
 for a_,b_ in zip(P,P[1:]):L.append(L[-1]+hypot(b_[0]-a_[0],b_[1]-a_[1]))
 d=L[-1]*u;q=[P[0]]
 for k in range(len(P)-1):
  if d>=L[k+1]:q.append(P[k+1])
  elif d>L[k]:f_=(d-L[k])/(L[k+1]-L[k]);q.append((P[k][0]+(P[k+1][0]-P[k][0])*f_,P[k][1]+(P[k+1][1]-P[k][1])*f_))
 if len(q)>1:c.save();c.set_dash([20,16]);path(q,None,cherry,10);c.restore()
 dot(*q[-1],20,cherry,EDGE,6);plate(400,112,'AT THE BACK',44,cherry,W,pop(608.2))
AI=[(610.2,'tv','TVs'),(612.3,'clothes','CLOTHES'),(613.3,'wine','WINE'),(614.2,'cookies','COOKIES'),(615.2,'paper','TOILET PAPER')]
def e27(t):
 grocery(0);shadow(330,664,90);wk('mia',330,360,68,10);cart(500,655,.75,max(0,sum(t>q[0]+.5 for q in AI)*3));k=max([j for j,q in enumerate(AI) if q[0]<=t] or [-1])
 if k>=0:
  tt,n,w=AI[k];x=1500-640*min(1,(t-tt)/.35);prod(n,x,330,1.55);plate(x,560,w,56,W,None)
def e28(t):
 bg(city,4);rr(640,40,560,560,8,'e9edf8',EDGE,9);rr(720,60,400,80,8,W,EDGE,6);label(920,100,'COSTCO',56,nav);rr(780,250,280,350,6,'9be4ff',EDGE,8);line(920,250,920,600,EDGE,6)
 if t<618.7:u=m(617.1,618.6);wk('acct',300+440*u,390,76,9);plate(330,110,'JUST THE CHICKEN…',42,W,None,pop(617.4))
 else:u=m(618.8,620.4);cart(560-330*u,650,1.0,13);wk('acct',850-330*u,390,76,9,.4,'win',True);plate(330,110,'FULL CART',56,cherry,W,pop(619.4))
def e29(t):
 if t<622.8:
  store();desk(500);roast(560,440,1.5);coin(1000,320,150,'$',gold);mark(1100,430,1.7,False,621.9);plate(640,650,'NOT HERE TO MAKE MONEY',46,W,None,pop(621.4))
 else:
  rays(640,360,'5034a4','7951d0',.1*t);roast(640,410,1.2);u=m(622.9,624.2);c.save();c.translate(640,370);c.scale(1.5,1);c.arc(0,0,270,-pi*.4,-pi*.4+1.75*pi*max(.01,u));c.restore();ink(EDGE);c.set_line_width(40);c.stroke_preserve();ink(gold);c.set_line_width(24);c.stroke();q=-pi*.4+1.75*pi*u;go(640+405*cos(q),370+270*sin(q),1.2,q+pi/2);path([(-10,-46),(56,0),(-10,46),(-10,-46)],gold,EDGE,8);end();plate(640,652,'TO MAKE YOU COME BACK',48,W,None,pop(623.8))
def e30(t):
 rays(640,360,'c9402f','e8604a',.1*t);roast(380,420,1.15);magnet(660,300,.7,pi/2);[prod(n,930+(j%2)*210-40*m(627.2,628.5)*(1+j%2),210+(j//2)*250+8*sin(4*t+j),.62) for j,n in enumerate(['tv','cookies','clothes','paper']) if t>627.0+j*.2];plate(380,610,'SOLD AT A LOSS',42,W,None,pop(626.8))
 if t>630.2:punch(640,110,'LOSS LEADER',120,gold,-.03,pop(630.4))
def e31(t):
 bg(study,5);cam(640,360,1+.05*m(631.5,635.8));dtalk(420,300,150,'ask',.3);end();plate(930,240,'ONE WAY',62,W,None,pop(632.1),-.04);plate(930,390,'ANOTHER, OLDER ONE',36,gold,None,pop(634.8),-.04)
def e32(t):
 solid('17304a','2b5a80');prod('razor',400,360,1.7);prod('blades',880,360,1.9*pop(636.8));punch(400,650,'RAZORS',64,W,0,pop(636.0));punch(880,650,'& BLADES',64,gold,0,pop(636.6))
def e33(t):
 rays(640,360,'0f7a86','1fb0b0',.08*t);prod('razor',270,340,1.2);plate(270,600,'CHEAP',56,sea,W,pop(639.7))
 for i in range(12):
  tt=640.8+i*.17
  if t>tt:x=560+(i%4)*180;y=170+(i//4)*170;prod('blades',x,y,.8*pop(tt));coin(x+66,y+44,30,'$',gold)
 plate(840,650,'AGAIN AND AGAIN',50,cherry,W,pop(642.2))
def dv(t,t0,a_,b_,na,nb,c1,c2):
 rays(640,340,c1,c2,.1*t);prod(a_,360,320,1.6*pop(t0));prod(b_,900,330,1.6*pop(t0+.5));plate(360,570,na,46,sea,W,pop(t0+.1));plate(900,570,nb,46,cherry,W,pop(t0+.6));go(640,330,pop(t0+.4));path([(-50,-20),(10,-20),(10,-50),(60,0),(10,50),(10,20),(-50,20),(-50,-20)],W,EDGE,7);end()
def e34(t):dv(t,644.9,'printer','ink','CHEAP PRINTER','PRICEY INK','2b55c9','4f86ff') if t<647 else (dv(t,647.0,'console','games','CONSOLE','GAMES','42277f','6a48b8') if t<648.7 else dv(t,648.75,'coffee','pods','COFFEE MACHINE','PODS','7a4526','b9783f'))
def e35(t):
 bg(cabin);who('james',420,300,130,'hip',.4,'win',.05*sin(6*t));[label(640+j*50,240-30*j-10*sin(5*t+j),'♪',54+j*10,W,EDGE,8) for j in range(3)];go(960,370,1.0,.06);rr(-150,-190,300,380,10,'8d6bff',EDGE,9);label(0,-90,'BUSINESS',40,W);label(0,-40,'THEORY',44,W);end();mark(1090,520,1.7,False,652.7);plate(960,640,'NEVER READ IT',42,W,None,pop(653.0))
def e36(t):
 rays(640,340,'d0468f','ff8ab8',.1*t);agua(640,420,1.72,'ff5f9a');tag(260,330,1.05*pop(656.6),'$0.30',-.06,'ff9aa8');plate(260,490,'COSTS HIM',44,W,None,pop(656.7));tag(1020,330,1.25*pop(658.4),'$3.00',.05);plate(1020,500,'SELLS FOR',44,W,None,pop(658.0))
def e37(t):
 skyday();box(0,560,1280,160,'7ac75a');taco(200,420,1.25);magnet(430,380,.55,pi/2);u=m(660.0,661.4);wk('ana',980-300*u,400,78,9*(1-u),.4,'win',True);[path([(520+j*30,330+10*j),(536+j*30,380,520+j*30,430-10*j)],None,W,8) for j in range(3) if (t*4-j)%3<1.6];plate(300,640,'BRINGS THEM IN',40,W,None,pop(660.6))
 if t>661.7:agua(1050,400,1.4*pop(661.9),'ffb03a');[coin(940+j*110,130-20*abs(sin(5*t+j)),46*pop(662.3+j*.12),'$',gold) for j in range(3)];plate(1030,640,'HIGHEST MARGIN',40,sea,W,pop(662.4))
def e38(t):
 rays(640,360,'2f8f4a','5fc26a',.09*t);taco(420,400,1.6);tag(840,370,1.5,'$4.00',-.04);go(1090,230,1.1*pop(665.0));path([(-46,-6),(-46,-70,-46,-110,0,-110),(46,-110,46,-70,46,-6)],None,EDGE,26);path([(-46,-6),(-46,-70,-46,-110,0,-110),(46,-110,46,-70,46,-6)],None,'c9cde0',14);rr(-70,-10,140,110,14,gold,EDGE,8);dot(0,34,14,EDGE);end();plate(640,620,'NOBODY FEELS IT’S EXPENSIVE',42,W,None,pop(666.4))
def e39(t):
 bg(lot,7);box(0,470,1280,250,'f4d9a8',EDGE,8);rr(-20,460,1320,36,6,W,EDGE,7);[jar(300+j*230,470,1.35*pop(668.1+j*.18),k) for j,k in enumerate(['ff5f9a','ffb03a','6cd06a'])];who('mia',1080,330,104,'point',.6,'shock',0,flip=True);plate(530,620,'RIGHT WHERE YOU PAY',46,W,None,pop(669.6))
def e40(t):
 solid('2b1a55','43307a')
 if t<673.45:tag(640,330,2.0*pop(671.5),'$4.00',-.04);plate(640,560,'WHAT IS A PRICE?',56,W,None,pop(671.8));return
 plate(260,300,'COST',54,cherry,W,pop(673.6));punch(480,300,'+',110,W,0,pop(674.4));plate(720,300,'A LITTLE EXTRA',44,gold,None,pop(674.7));line(110,300,110+920*m(675.3,675.7),300,W,20) if t>675.3 else None;punch(640,520,'≠ PRICE',130,gold,-.03,pop(675.4))
def e41(t):
 if t<678.3:rays(640,360,'c9402f','e8604a',.12*t);magnet(640,400,1.3);[coin(400+j*120,120+30*sin(4*t+j)+(40 if j in(1,3) else 0),40,'$',gold) for j in range(5)];punch(640,650,'A MAGNET',92,W,-.02,pop(677.5))
 else:skyday();box(0,560,1280,160,'d8d3e6');u=m(678.5,679.2);rr(480,120,320,450,8,'ffe45c',EDGE,10);glow(640,340,300,'ffffffaa');path([(480,120),(480+320*(1-u)+60*u,120+40*u),(480+320*(1-u)+60*u,570+20*u),(480,570),(480,120)],'c23a4a',EDGE,10);punch(640,656,'A FRONT DOOR',84,W,-.02,pop(678.6))
def e42(t):
 box(0,0,640,720,grad(0,0,0,720,'ff9d2e','d9651a'));box(640,0,640,720,grad(0,0,0,720,'33205f','160c33'));line(640,0,640,720,EDGE,9);shop(320,560,1.3,2,'CHEAP');tag(320,120,1.1*pop(680.9),'99¢',-.05);shop(960,560,1.3,3,'FINEST');[shine(800+j*110,120+30*(j%2),24+10*sin(6*t+j),gold) for j in range(4)] if t>682 else None;plate(320,640,'“THE CHEAP ONES”',36,W,None,pop(681.0));plate(960,640,'“THE BEST ONES”',36,gold,None,pop(682.3))
def e43(t):
 rays(640,360,'0f7a66','18a084',.08*t);k=.24*m(687.0,688.0) if t>687 else 0;scale2(640,640,1.15,k,lambda:roast(0,-36,.42,0,False),lambda:[prod(n,-70+j*70,-50-(j%2)*30,.34) for j,n in enumerate(['tv','wine','cookies'])]);plate(300,110,'LESS HERE',48,cherry,W,pop(686.9));plate(980,110,'MORE ON ALL THIS',40,sea,W,pop(688.7));cast('star');boy(110,560,46,'point',.6,'smug')
SC+=[(512.7,e1),(516.2,e2),(519.85,e3),(523.0,e4),(524.35,e5),(529.15,e6),(532.7,e7),(536.6,e8),(540.15,e9),(544.95,e10),(549.85,e11),(554.95,e12),(557.55,e13),(560.8,e14),(565.45,e15),(571.6,e16),(573.75,e17),(577.45,e18),(581.35,e19),(584.8,e20),(589.15,e21),(594.35,e22),(598.9,e23),(602.6,e24),(606.4,e25),(609.7,e26),(616.95,e27),(620.7,e28),(624.75,e29),(631.45,e30),(635.8,e31),(639.1,e32),(643.5,e33),(650.85,e34),(654.0,e35),(659.75,e36),(663.5,e37),(667.8,e38),(671.4,e39),(676.4,e40),(679.8,e41),(683.3,e42),(690.45,e43)]
seq('''
510.1 thunder .1 0 1.6
511.4 chime .14
513.0 footsteps .07 .3 2.4
514.3 pop_soft .2
517.4 pop_soft .2
518.2 pop_soft .14 .1
518.35 pop_soft .14 .2
518.5 pop_soft .14 .3
520.0 stamp .14 .2
520.35 stamp .14 .2
520.7 stamp .14 .2
521.05 stamp .14 .2
523.3 pop_soft .2
524.5 pop_soft .16 -.3
524.64 pop_soft .16
524.78 pop_soft .16 .1
525.3 soda_pour .14 .2 1.0
527.35 hit .45
529.4 bill_count .1 0 1.1
531.2 hit .5
533.0 coin_drop .16
533.2 hit .5
536.8 click .2 -.3
537.8 pop_soft .12
538.3 pop_soft .12 .2
539.0 pop_soft .18
540.4 footsteps .1 -.2 1.6
543.6 coin_drop .14
545.3 thud .12 -.2
546.6 thud .12 .2
547.95 boing .1
550.0 stamp .1 -.2
550.28 stamp .1
550.56 stamp .1 .2
550.84 stamp .1
551.12 stamp .1 -.1
551.9 chime .2
555.2 pop_soft .2
556.1 pop_soft .2
558.2 beam .08 0 1.3
559.2 pop_soft .2
560.1 pop_soft .16
561.3 coin_drop .1 -.4 .6
562.1 coin_drop .1 -.2 .6
562.9 coin_drop .1 0 .6
563.7 coin_drop .1 .2 .6
564.0 pop_soft .2
565.6 pop_soft .14 -.4
565.75 pop_soft .14 -.2
565.9 pop_soft .14
566.05 pop_soft .14 .2
566.2 pop_soft .14 .4
569.6 pop_soft .2
569.6 riser .09 0 1.0
570.6 hit .5
571.9 hiss .1 0 1.0
574.8 beep_print .12 0 .4
575.9 paper_flip .14
576.36 paper_flip .14
576.8 paper_flip .14
577.7 paper_slap .22
582.0 bill_count .11 0 1.1
583.4 hit .5
585.0 thud .12
586.7 riser .09 0 1.2
587.7 hit .4
590.3 whir .09 0 1.5
592.1 hit .55
594.6 pop_soft .16 -.3
594.8 pop_soft .16
595.0 pop_soft .16 .3
597.6 pop_soft .18
599.0 footsteps .1 0 2.6
600.7 chime .14
604.6 click .24
604.75 chime .16
606.7 marker .08 0 .8
607.5 marker .08 0 .8
608.2 pop_soft .2
609.8 footsteps .09 -.2 2.6
610.25 clunk .16 .2
612.35 pop_soft .2 .2
613.35 clunk .12 .2
614.25 pop_soft .2 .2
615.25 pop_soft .2 .2
617.2 footsteps .09 -.2 1.3
619.4 clunk .2
621.9 error .12
623.8 pop_soft .2
627.0 pop_soft .14 .1
627.2 pop_soft .14 .3
627.4 pop_soft .14 .1
627.6 pop_soft .14 .3
630.4 hit .6
632.1 pop_soft .18
634.8 pop_soft .18
636.0 clunk .16 -.3
636.7 clunk .16 .3
639.7 pop_soft .2
640.8 click .16
641.14 click .16
641.48 click .16
641.82 click .16
642.2 kaching .1
644.9 printer .1 -.2 1.2
645.5 pop_soft .18 .2
647.0 blip .1 -.2 .5
647.5 pop_soft .18 .2
648.8 hiss .12 -.2 .9
649.3 popcorn_pops .08 .2 .8
652.7 error .1
653.0 pop_soft .18
654.3 soda_pour .15 0 1.4
656.6 pop_soft .2 -.3
658.4 kaching .13 .3
660.0 footsteps .08 .2 1.3
661.9 soda_pour .1 .3 .7
662.35 coin_drop .14 .3
665.0 clunk .26 .2
666.4 pop_soft .16
668.1 clunk .12 -.3
668.3 clunk .12
668.5 clunk .12 .2
669.6 pop_soft .2
673.6 pop_soft .18 -.3
674.4 pop_soft .18
675.4 hit .45
677.5 beam .08 0 .8
678.55 creak .18
680.9 pop_soft .18 -.3
682.3 sparkle .1 .3 1.0
686.9 pop_soft .18 -.3
687.1 creak .16
687.9 clunk .2 .3
688.7 coin_drop .15 .3
''')
