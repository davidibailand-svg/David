def c1(t):
 bg(cabin,8);pad(640,370,900,470,"JAMES'S NOTEBOOK",-.02,pop(244.2));pl(900,470,2,'1 taco leaves','$2.70',245.7,'0b8a5a',58);end()
 if t>246.9:mark(1130,560,1.4,True,247.0)
def c2(t):
 rays(640,380,'c98a12','ffc33d',.12*t);taco(400,400,1.7,-.04);punch(780,360,'=',150,W,0,pop(248.6));[coin(960+(j%2)*120,480-j*70,62*pop(248.8+j*.12),'$',sea) for j in range(4)];plate(960,610,'$2.70',64,W,None,pop(249.3))
def c3(t):
 rays(640,330,'2b1a55','43307a',.05*t);ti=.2*m(251.2,251.7)+.015*sin(4*t)
 scale2(640,640,1.1,ti,lambda:taco(0,-26,.55),lambda:truck(-10,2,.42));plate(300,110,'1 TACO',48,gold,None,pop(250.8));plate(980,110,'1 TRUCK',48,cherry,W,pop(251.9))
def c4(t):
 solid('16264a','2b4a8c');[line(120,140+j*110,1160,140+j*110,'ffffff22',3) for j in range(5)];n=int(1+79*m(253.1,255.3))
 for ph,col in((0,gold),(18,'ff8a9d')):
  q=[(130+i*13,390+ph*3-150*sin(i*.16+ph*0)*(.8+.2*sin(i*.05))) for i in range(n)]
  if len(q)>1:path(q,None,EDGE,22);path(q,None,col,13)
 plate(330,650,'SALES',46,gold,None,1);plate(860,650,'COSTS THAT FOLLOW',46,'ff8a9d',None,pop(254.2))
def c5(t):
 rays(640,360,'c9402f','e8604a',.1*t);ic('meat',390,330+8*sin(6*t),1.6*pop(255.5));ic('tort',890,330+8*sin(6*t+1),1.5*pop(256.6));plate(390,560,'MEAT',52,W,None,pop(255.7));plate(890,560,'TORTILLAS',52,W,None,pop(256.7))
def c6(t):
 bg(kitchen);n=1+int(9*m(257.7,259));
 for i in range(n):taco(150+(i%5)*105,430-(i//5)*90,.42,0)
 k=1+int(5*m(259,260.4))
 for i in range(k):ic('meat',800+(i%3)*150,420-(i//3)*110,.6)
 plate(360,600,'MORE TACOS',50,W,None,pop(257.9));plate(950,600,'MORE MEAT',50,cherry,W,pop(259.4));go(655,400,pop(259.1));path([(-60,-22),(16,-22),(16,-56),(76,0),(16,56),(16,22),(-60,22),(-60,-22)],sea,EDGE,6);end()
def c7(t):
 bg(kitchen);who('james',300,320,120,'think',.5,'talk',.03*sin(3*t));ell(820,440,200,60,W,EDGE,8);ell(820,434,140,38,'e6e9f4','b8bdd2',5)
 path([(880,0),(880,260+14*sin(3*t))],None,'ffffffcc',4);dot(880,282+14*sin(3*t),20,EDGE);[line(880+sg*18,282+14*sin(3*t),880+sg*46,266+j*18+14*sin(3*t),EDGE,4) for sg in(-1,1) for j in range(3)]
 plate(820,150,'0 TACOS',56,W,None,pop(261.4));plate(820,600,'$0 ON MEAT',56,sea,W,pop(263.0))
def c8(t):
 rays(640,360,'0f7a86','1fb0b0',.1*t);punch(640,300,'VARIABLE',150,gold,-.03,pop(265.75));punch(640,470,'COSTS',130,W,-.03,pop(266.4));[(go(170+i*940,360+110*sin(4*t+i*3),1),path([(-40,30),(0,-40),(40,30)],None,W,18) if cos(4*t+i*3)<0 else path([(-40,-30),(0,40),(40,-30)],None,W,18),end()) for i in range(2)]
def c9(t):
 skyday();box(0,540,1280,180,'7ac75a');house(960,560,1.3);line(400,620,400,420,EDGE,34);line(400,620,400,420,'8a5028',22);rr(270,300,260,140,50,'2f6bff',EDGE,8);rr(270,370,260,70,6,'2f6bff',EDGE,8);box(276,366,248,30,'2f6bff');dot(320,370,40,'1b3f9a',EDGE,6)
 for i in range(5):
  tt=267.7+i*.55;u=(t-tt)/.6
  if 0<u<1:envl(-60+380*u,140+230*u*u,.8*(1-.4*u),u*2)
  if t>tt+.6:envl(330+i*34,600-(i%2)*18,.55,.2*(i%3-1))
 plate(860,120,'EVERY MONTH',56,W,None,pop(268.6))
def c10(t):
 box(0,0,640,720,grad(0,0,0,720,'0fa37f','0a7a66'));box(640,0,640,720,grad(0,0,0,720,'47507a','2a3052'));line(640,0,640,720,EDGE,8)
 [taco(110+(i%4)*140,470-(i//4)*92,.42*pop(269.6+i*.03)) for i in range(16)];plate(320,640,'SOLD A LOT',44,W,None,pop(269.7));plate(960,640,'SOLD NOTHING',44,W,None,pop(270.6));ell(960,430,170,50,W,EDGE,7)
 if t>270.4:envl(320,110,.9*pop(270.9),-.06);envl(960,110,.9*pop(270.9),.06)
FC=[(271.45,'truck','TRUCK PAYMENT','c9621a','ff9d2e'),(272.6,'shield','INSURANCE','0f7a86','1fb0b0'),(273.7,'pot','COMMERCIAL KITCHEN','42277f','6a48b8'),(276.2,'permit','PERMITS','2b55c9','4f86ff'),(277.55,'helper',"HELPER'S WAGES",'2f8f4a','5fc26a')]
def c11(t):
 k=max(j for j,q in enumerate(FC) if q[0]<=max(t,271.45));t0,n,w,a_,b_=FC[k]
 if n=='pot':bg(kitchen);who('james',300,310,116,'point',.5,'win',.04*sin(6*t));ic('pot',820,400,1.5*pop(t0),.03*sin(9*t));[ic(q,1100,410-j*110,.42) for j,q in enumerate(('onion','salsa'))]
 else:rays(640,340,a_,b_,.12*t);ic(n,640,330+7*sin(6*t),1.8*pop(t0,.28))
 plate(640,630,w,56,W,None,pop(t0+.05));[dot(520+j*60,60,16,gold if j<=k else 'ffffff44',EDGE,4) for j in range(5)]
def c12(t):
 solid('2a2f4a','454c78');rr(180,170,920,360,14,'6b7290',EDGE,9);[dot(210+(j%2)*860,200+(j//2)*300,12,'3a4058',EDGE,4) for j in range(4)];punch(640,280,'FIXED',150,W,0,pop(279.75));punch(640,440,'COSTS',130,gold,0,pop(280.15));go(640,120,1);path([(-60,60),(-60,-20,-60,-80,0,-80),(60,-80,60,-20,60,60)],None,EDGE,26);path([(-60,60),(-60,-20,-60,-80,0,-80),(60,-80,60,-20,60,60)],None,'c9cde0',14);end()
def c13(t):
 if t<283.95:
  bg(cabin,8);pad(640,372,900,520,'FIXED COSTS',-.02,pop(281.2))
  for j,w in enumerate(['Truck payment','Insurance','Kitchen rent','Permits','Helper']):pl(900,520,j+1,w,'✓',281.5+j*.42,size=40)
  end()
 else:
  rays(640,340,'92184c','d92e58',.1*t);n=5750*m(283.9,285.5);punch(640,310,f'${int(n):,}',200,gold,-.03,1+.06*hit(285.5));plate(640,500,'EVERY MONTH',62,W,None,pop(286.1))
def c14(t):
 bg(study,6);dtalk(330,300,146,'point',.5);go(900,330,1);rr(-280,-230,560,430,12,'7a4526',EDGE,8);rr(-262,-212,524,394,8,'1f5a48',EDGE,5);label(0,-130,'ONE OF THE',42,'eafff2');label(0,-60,'MOST USEFUL',50,gold);label(0,10,'NUMBERS',50,gold)
 if t>289.6:label(0,100,'IN ANY BUSINESS',40,'eafff2')
 end()
def c15(t):
 rays(640,360,'0a7f86','10b3a0',.1*t);line(140,520,1140,520,W,10);u=m(291.1,291.7);x=200+440*u;coin(x,466,54,'$',gold,x/54);punch(640,240,'BREAK-EVEN',150,gold,-.03,pop(291.25));plate(640,620,'NOT LOSING, NOT WINNING',42,W,None,pop(291.9))
def c16(t):
 bg(cabin,8);pad(640,372,960,540,'BREAK-EVEN POINT',-.02,1);pl(960,540,2,'Each taco leaves','$2.70',293.6,'0b8a5a',48);pl(960,540,3,'Has to cover','$5,750',296.0,cherry,48)
 if t>297.6:line(-380,72,450,72,EDGE,7)
 pl(960,540,5,'$5,750 ÷ $2.70','= ?',297.7,size=52);end()
def c17(t):
 rays(640,340,'ef5a24','ff8f2e',.12*t);[taco(90+(i%10)*122,60+(i//10)*120,.36*(1+.1*sin(8*t+i))) for i in range(60) if i<60*m(299.2,300.6)];rr(300,220,680,290,34,'210f39ee',W,7);n=int(2130*m(299.3,300.8));label(640,310,f'≈ {n:,}',116,gold);label(640,430,'TACOS A MONTH',52,W)
 if t>301.4:plate(640,620,'JUST TO NOT LOSE MONEY',50,cherry,W,pop(301.6))
def c18(t):
 solid('2877db','164a9a');rr(240,90,800,540,18,W,EDGE,9);rr(240,90,800,90,18,cherry,EDGE,9);label(640,136,'26 WORKING DAYS',50,W)
 for i in range(30):
  x=316+(i%6)*130 if False else 300+(i%7)*114;y=232+(i//7)*84;on=i%7!=6 and i<30;rr(x-46,y-34,92,68,8,'e9edf8' if on else 'c9cde0','8d94b0',4);tt=303.5+i*.045
  if on and t>tt:taco(x,y+8,.27*pop(tt))
def c19(t):
 rays(640,360,'5034a4','7951d0',.09*t);n=int(82*m(305.2,306.4));[taco(100+(i%14)*84,470+(i//14)*42,.24) for i in range(n)];punch(640,230,str(n),250,gold,-.03,1+.08*hit(306.4));plate(640,400,'TACOS A DAY',56,W,None,pop(306.3))
def c20(t):
 if t<310.0:
  solid('140c30','2c1b63');glow(640,400,360,'ffe45c99');[shine(640+300*cos(j*pi/4+t),390+220*sin(j*pi/4+t),22+12*sin(8*t+j),gold) for j in range(8)];taco(640,430+8*sin(6*t),2.0*pop(307.6));punch(640,150,'TACO #83',120,gold,-.03,pop(307.9))
 else:
  rays(640,360,'0b6b45','15a066',.12*t);who('james',420,280,140,'point',.5,'win',.04*sin(6*t));taco(900,250,1.1);u=(t*1.1)%1;coin(880-300*u,330+150*u-130*sin(pi*u),46*min(1,5*(1-u)),'$',gold);plate(900,520,'FIRST PROFIT',58,sea,W,pop(311.1))
def c21(t):
 bg(city,5 if t<314.3 else 0)
 if t<314.3:
  cast('star');boy(640,330,190,'ask',.1,'talk' if t<313.7 else 'win',.03*sin(4*t));go(652,344,1.9*pop(313.6));[rr(-62+j*66,-26,58,44,12,'39bafbcc',EDGE,6) for j in range(2)];line(-6,-6,6,-6,EDGE,6);end()
 else:
  c.push_group();shop(640,640,2.0,0,'BUSINESS');g=c.pop_group();c.set_source(g);c.paint();u=m(314.4,315.6);x=200+880*u;c.save();c.rectangle(0,0,x,720);c.clip();box(0,0,1280,720,'0b2f6eee');[line(i*50,0,i*50,720,'3f78d0',2) for i in range(26)];[line(0,i*50,1280,i*50,'3f78d0',2) for i in range(15)]
  [bars(410+j*150,610,100,h,k,w,314.0,W,36) for j,(h,k,w) in enumerate([(420,gold,'SALES'),(240,cherry,'FIXED'),(110,'ff8a9d','VAR.'),(150,sea,'PROFIT')])];c.restore();line(x,0,x,720,'9fe8ff',12)
def c22(t):
 bg(raincity);truck(800,640,1.15,0,'james','talk');rain();punch(300,230,'50',210,W,-.04,pop(317.6));plate(300,390,'TACOS',56,W,None,pop(317.8))
def c23(t):
 bg(raincity,6);rain(50);plate(640,220,'“JUST A SLOW DAY”',64,W,None,1)
 if t>319.0:line(230,220,230+820*m(319.0,319.35),220,cherry,18)
 if t>320.5:stampx(640,450,'LOST MONEY',130,320.75)
def c24(t):
 bg(nightstreet);[(lambda x:(dot(x,70+34*sin(i*.7),13,['ffe45c','ff8a9d','8fe3ff'][i%3]),glow(x,70+34*sin(i*.7),46,'ffe45c44')))(i*66) for i in range(20)];truck(420,600,1.1,0,'james','win')
 for i in range(9):b=i<4;x=(830+i*122) if b else (770+(i-4)*122);who(['star','acct','acct2'][(i+(i>3))%3],x,(405 if b else 500)-10*abs(sin(7*t+i)),(38 if b else 44),'hip',.2,'win',flip=True)
 if t>323.6:punch(880,210,'300 TACOS',110,gold,-.03,pop(323.75))
def c25(t):
 rays(640,360,'c98a12','ffc33d',.12*t);cast('star');boy(400,320,150,'ask',.4,'shock',.05*sin(6*t));u=m(325.3,326.5);bag(900,520,1.0+1.4*u,'38b86a');plate(900,130,'WORTH FAR MORE',50,W,None,pop(325.6))
def c26(t):
 solid('16264a','2b4a8c');n=int(300*m(327.0,329.0))
 for i in range(300):
  x=70+(i%30)*39;y=150+(i//30)*42;k='454c78' if i>=n else ('8d94b0' if i<82 else sea);dot(x,y,15,k,EDGE,3)
 if t>328.3:plate(330,80,'82: FIXED COSTS',38,'8d94b0',W,pop(328.4))
 if t>329.6:punch(800,640,'CLEAN MARGIN',84,'9ff0c8',-.02,pop(329.9))
 if t>331.6:mark(1190,80,1.0,True,331.8);plate(980,80,'COVERED',38,W,None,pop(331.8))
def cabinp(t,full,hl):
 box(0,0,1280,720,'e4ecf8');rr(-40,40,1360,420,60,'f7fafd','9aa8c4',8);[rr(70+i*200,90,120,150,46,'8fd8ff',EDGE,6) for i in range(6)];box(0,460,1280,260,'8d9ac0')
 for i in range(6):
  x=130+i*204;rr(x-74,300,148,330,30,'2f6bff',EDGE,7);rr(x-54,310,108,60,16,W,EDGE,5)
  if i!=3 or full:who(['acct','star','acct2','james','acct','acct2'][i],x,336+3*sin(3*t+i),58,'hip',.1,['smug','win','talk'][i%3]);rr(x-84,470,168,170,20,'2458d0',EDGE,7)
  elif hl:
   glow(x,430,190,'ff304f88');punch(x,430,'EMPTY',44,W,-.06,1+.06*sin(9*t))
def c27(t):cabinp(t,False,t>334.8)
def c28(t):
 rays(640,340,'2f8fc9','62b8ec',.08*t);n=6
 for i in range(5):rr(130+i*220,470,130,150,20,'2f6bff',EDGE,7);rr(146+i*220,400,98,100,18,'4f86ff',EDGE,7)
 for i in range(6):
  tt=338.2+i*.2
  if t>tt:go(190+i*180,230+10*sin(5*t+i),pop(tt),-.08+.03*i);rr(-78,-46,156,92,8,cherry if i==5 else 'fffbe8',EDGE,6);line(34,-42,34,42,EDGE,3);label(-20,0,'TICKET',28,W if i==5 else purple);end()
 plate(640,90,'6 TICKETS, 5 SEATS',52,W,None,pop(339.6))
def c29(t):
 bg(nightstreet);rr(330,60,620,560,10,'7a3f8a',EDGE,8);rr(450,20,380,76,10,W,EDGE,6);label(640,58,'HOTEL',52,cherry);n=int(24*m(343.7,344.8))
 for i in range(24):box(372+(i%6)*92,124+(i//6)*100,62,68,'ffe08a' if (i*7)%24<max(4,n) else '3a1f4c',EDGE,4)
 rr(590,530,100,90,6,'2a1536',EDGE,5);go(1090,300,1.15);path([(-6,-150),(0,-190)],None,EDGE,5);rr(-120,-120,240,220,16,gold,EDGE,7);label(0,-72,'ROOMS',34,purple)
 p=199-int(100*m(342.0,343.3));label(0,10,f'${p}',76,cherry if p<199 else purple);end()
def c30(t):
 bg(sunset);u=m(345.3,347.4);box(0,600,1280,120,'4a4568');[line(j*160-(t*500)%160,660,j*160+80-(t*500)%160,660,'fff3c1',8) for j in range(10)];plane(240+640*u,520-330*u*u,.85,-.26*u);plate(300,90,'TAKES OFF ANYWAY',44,W,None,pop(345.9))
def c31(t):
 bg(city);w=(t*2)%1;rr(420,90,440,520,8,'c98a4a',EDGE,8);[box(456+(i%4)*100,130+(i//4)*92,64,60,'ffe9b0',EDGE,4) for i in range(20)];rr(470,50,340,70,8,W,EDGE,6);label(640,86,'HOTEL',46,cherry);dot(1100,130,58,gold,EDGE,6);plate(640,660,'STILL THERE ANYWAY',46,W,None,pop(348.0))
def c32(t):
 rays(640,420,'0b6b45','15a066',.1*t);box(0,600,1280,120,'0a4a32');line(0,600,1280,600,EDGE,7);y=560 if t>352.2 else 560-700*(1-min(1,max(0,(t-351.6)/.55))**2);j=12*exp(-6*(t-352.15))*sin(60*t) if t>352.15 else 0
 plate(640,90,'FIXED COSTS: PAID ✓',50,W,None,pop(349.8))
 if t>351.6:coin(640,y-90+j,150,'+1',gold)
 if t>352.15:punch(1000,360,'HEAVY!',90,W,-.08,pop(352.4));[line(640+sg*170,590,640+sg*(230+30*k),560-20*k,EDGE,9) for sg in(-1,1) for k in range(3)]
def c33(t):
 skyday();box(0,480,1280,240,'53506f');line(0,480,1280,480,EDGE,6);[line(j*213,600,j*213+110,600,'fff3c1',8) for j in range(7)];x=720
 for i in range(16):box(x+(i%2)*26,484+(i//2)*30,26,30,[W,EDGE][(i//2+i)%2])
 line(x,480,x,190,EDGE,12);line(x+52,480,x+52,190,EDGE,12);rr(x-190,130,432,80,8,cherry,EDGE,7);label(x+26,170,'BREAK-EVEN',50,W);u=m(354.2,357.4);truck(-60+1050*u,650,.95,t*12,'james','win')
 if t>357.2:plate(330,80,'ROOM TO SPARE',50,sea,W,pop(357.4))
def c34(t):
 bg(cabin,8);cam(640,360,1+.05*m(359,372));pad(640,372,1000,560,'MONTH 1',-.015,pop(358.95));pl(1000,560,2,'Sales','$16,000',362.2,size=48);pl(1000,560,3,'Variable costs','– $5,200',364.55,cherry,48);pl(1000,560,4,'Fixed costs','– $5,750',367.4,cherry,48)
 if t>369.6:line(-400,150,470,150,EDGE,7)
 pl(1000,560,6,'PROFIT','≈ $5,000',370.1,'0b8a5a',58);end();end()
def c35(t):
 rays(640,300,'0b6b45','15a066',.14*t);who('james',420,310,146,'ask',.3,'win',.07*sin(7*t));punch(880,280,'A GOOD',90,W,-.04,pop(373.4));punch(880,410,'MONTH',120,gold,-.04,pop(373.7))
def c36(t):
 bg(nightstreet);u=m(376.7,378.0);go(700,640,1.25);truck(0,0,1);rr(-236,-240,300,122*u+1,4,'6b7290',EDGE,5);[line(-232,-240+j*18,60,-240+j*18,'4a5070',3) for j in range(int(7*u))];end();who('james',250,470,58,'think',.3,'talk')
 cal(250,220,1.0*pop(375.5),'MONTH','3')
 if t>377.4:stampx(700,470,'SHUTTING DOWN?',64,377.5)
SC+=[(247.05,c1),(250.5,c2),(252.95,c3),(255.4,c4),(257.55,c5),(260.95,c6),(264.95,c7),(267.15,c8),(269.45,c9),(271.45,c10),(279.25,c11),(281.15,c12),(287.05,c13),(291.0,c14),(292.8,c15),(299.05,c16),(303.25,c17),(305.1,c18),(307.4,c19),(312.75,c20),(316.3,c21),(318.4,c22),(322.35,c23),(324.85,c24),(326.95,c25),(333.35,c26),(337.75,c27),(340.95,c28),(345.2,c29),(347.45,c30),(349.45,c31),(353.75,c32),(358.85,c33),(373.0,c34),(374.35,c35),(378.7,c36)]
seq('''
244.2 paper_slap .16
245.8 marker .1 0 .6
247.0 chime .14
248.6 pop_soft .2
248.85 coin_drop .16
250.8 pop_soft .18
251.3 creak .16
251.75 clunk .22
253.1 whoosh .08
254.2 pop_soft .16
255.5 pop_soft .2 -.3
256.6 pop_soft .2 .3
257.7 popcorn_pops .08 -.2 1.2
259.1 pop_soft .2 .2
261.4 womp .08 0 .9
263.0 pop_soft .18
265.75 hit .4
266.4 hit .4
267.8 paper_flip .14 -.2
268.35 paper_flip .14 -.2
268.9 paper_flip .14 -.2
269.7 popcorn_pops .08 -.3 .8
270.9 paper_slap .14
271.5 clunk .18
272.65 pop_soft .2
273.75 hiss .1 0 1.2
276.25 stamp .18
277.6 pop_soft .2
279.75 clunk .3
280.15 clunk .3
281.2 paper_slap .14
281.55 pen_click .15
281.97 pen_click .15
282.39 pen_click .15
282.8 pen_click .15
283.2 pen_click .15
284.0 bill_count .12 0 1.4
285.5 hit .5
289.6 marker .08 .3 .6
291.25 hit .5
291.7 boing .08
293.7 marker .09 0 .5
296.1 marker .09 0 .5
297.75 marker .09 0 .6
299.3 bill_count .12 0 1.4
300.8 chime .14
301.6 thud .14
303.5 typewriter .1 0 1.2
305.3 bill_count .1 0 1.0
306.4 hit .5
307.6 sparkle .14 0 1.6
307.9 pop_soft .2
310.3 coin_drop .15 -.2
311.1 kaching .12
313.6 pop_soft .2
314.4 beam .09 0 1.2
316.4 thunder .16 0 2.0
317.6 pop_soft .2
319.0 marker .16
320.75 stamp .36
322.5 popcorn_pops .05 .3 1.6
323.75 hit .45
325.4 riser .09 0 1.2
327.0 bill_count .08 0 1.1
329.9 chime .14
331.8 pop_soft .2
334.8 error .08
338.2 paper_flip .1 -.4
338.4 paper_flip .1 -.2
338.6 paper_flip .1
338.8 paper_flip .1 .2
339.0 paper_flip .1 .3
339.2 paper_slap .16 .4
342.1 click .16 .3
342.5 click .16 .3
342.9 click .16 .3
343.3 click .16 .3
343.8 click .1 -.1
344.2 click .1 .1
345.3 whir .16
346.0 beam .07 0 1.3
348.0 pop_soft .18
349.8 chime .1
352.12 clunk .34
352.15 hit .9
354.3 whir .12
356.4 swoosh_up .1
357.4 chime .14
359.0 paper_slap .16
362.3 marker .1 0 .5
364.6 marker .1 0 .5
367.45 marker .1 0 .5
370.15 marker .1 0 .6
371.0 kaching .13
373.4 pop_soft .2
373.7 hit .5
375.5 paper_flip .2
376.8 creak .16
377.5 stamp .32
''')
