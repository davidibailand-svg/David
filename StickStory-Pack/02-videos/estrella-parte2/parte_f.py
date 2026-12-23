def rtruck(x,y,s,roll=0,w='buyer',f='smug'):
 global teal
 o=teal;teal='e2622a';truck(x,y,s,roll,w,f);teal=o
def f1(t):
 bg(city);truck(330,650,1.05,0,'james','win');[who(n,690+j*82,455-8*abs(sin(6*t+j)),56,'hip',.5,'win',flip=True) for j,n in enumerate(['worker','mia','acct','ana','star','acct2','mia'])];plate(820,110,'WORKING WELL',56,sea,W,pop(692.0))
def f2(t):
 bg(city);truck(250,650,.95,0,'james','shock' if t>695 else 'win');u=m(694.1,695.5);rtruck(1500-520*u,650,.95,-t*9*(u<1));cal(560,240,.9*pop(693.0),'ONE','MONDAY',56);plate(930,70,'HALF A BLOCK AWAY',42,cherry,W,pop(695.5))
def f3(t):
 box(0,0,640,720,'cfeaf5');box(640,0,640,720,'ffe3cf');line(640,0,640,720,EDGE,8);truck(320,560,.9,0,'james','smug');rtruck(960,560,.9)
 for j,(tt,w,ok) in enumerate([(696.1,'SAME TACOS',1),(696.9,'SAME PRICE',1),(697.6,'DIFFERENT PAINT',0)]):
  if t>tt:plate(640,90+j*86,w,46,W if ok else gold,None,pop(tt))
def f4(t):
 rays(640,360,'5034a4','7951d0',.09*t)
 if t<702:
  who('james',360,310,140,'think',.5,'talk');punch(880,300,'WILL IT',100,W,-.04,pop(700.5));punch(880,440,'LAST?',150,gold,-.04,pop(701.5))
 else:
  who('james',250,330,110,'point',.6,'smug');go(900,400,1);rr(-230,-60,460,230,20,'c9cde0',EDGE,9);rr(-190,-150,380,100,10,'8d94a8',EDGE,8);line(-180+360*((t*.9)%1),-100,-180+360*((t*.9)%1),-60,'5dff9b',14);rr(-150,120,300,60,4,W,EDGE,6);dot(180,0,14,cherry);end();taco(900,240,.8);plate(640,90,"WHAT CAN'T THEY COPY?",60,W,None,pop(702.3))
def f5(t):
 skyday();water(520,200);rr(300,470,680,120,60,'8fbf62',EDGE,8);castle(640,540,.85);punch(640,86,'A MOAT',110,gold,-.02,pop(707.7)) if t>707.6 else plate(640,80,'IN INVESTING…',50,W,None,pop(705.3))
def f6(t):
 bg(sunset);water(500,220);castle(960,540,.9);[(who(n,120+j*150,400-10*abs(sin(8*t+j)),60,'ask' if j%2 else 'point',.6,'shock')) for j,n in enumerate(['buyer','acct','acct2'])];box(0,560,480,160,'6a4a3a',EDGE,7);plate(300,110,"CAN'T GET IN",56,cherry,W,pop(710.6))
def f7(t):
 bg(city,4)
 if t<714.6:shop(640,600,1.6,1,'NO MOAT');fly(6,640,300,640,60,.6,120,.8);plate(640,664,'DOES WELL… FOR A WHILE',44,sea,W,pop(713.6))
 else:
  shop(200,560,1.0,1,'YOU');n=int(1+4*m(714.7,716));[(shop(200+(j+1)*225,560,1.0*pop(714.7+j*.3),j+2,'COPY %d'%(j+1))) for j in range(4) if j<n];[tag(200+j*225,190,.5*pop(715.6+j*.15),['$10','$9','$8','$7','$6'][j],0,gold if j==0 else 'ff9aa8') for j in range(5)];plate(640,664,'COPIED FOR A LITTLE LESS',46,cherry,W,pop(716.0))
def f8(t):
 skyday();plane(660,360+14*sin(2*t),1.15,-.04,'e8523a');plate(640,110,'SOUTHWEST AIRLINES',56,W,None,pop(717.6))
 if t>720.0:[label(980+j*56,250-j*46-10*sin(3*t+j),'Z',50+j*16,W,EDGE,8) for j in range(3)];plate(640,620,'A BORING DECISION',52,gold,None,pop(720.2))
def f9(t):
 solid('8fc8ef','e2f3ff');box(0,470,1280,250,'8a8fa6');[plane(230+(j%3)*410,170+(j//3)*250,.5*pop(722.0+j*.13),0,'e8523a') for j in range(6)];plate(640,664,'ONLY BOEING 737s',64,W,None,pop(722.8))
def f10(t):
 solid('2f8fc9','8fd0f5');k=int((t-725.2)*2.2)
 for j in range(3):
  y=170+j*200;plane(980,y,.55,0,'e8523a');q=(j+k)%3;who(['acct','ana','buyer'][q],200,y-44,31,'point',.4,'win');rr(173,y-86,54,17,5,'16264a',EDGE,4);line(300,y,690,y,W,8);path([(660,y-20),(696,y),(660,y+20)],None,W,8)
 plate(480,660,'ANY PILOT, ANY PLANE',50,W,None,pop(727.4))
def wrench(x,y,s,a):
 go(x,y,s,a);rr(-14,-90,28,170,8,'c9cde0',EDGE,7);path([(-44,-90),(-50,-150,-14,-160),(-14,-120),(14,-120),(14,-160),(50,-150,44,-90),(20,-70,-20,-70,-44,-90)],'c9cde0',EDGE,7);end()
def f11(t):
 solid('c98a3a','8a5a24');dot(840,360,210,'e6e9f4',EDGE,10);dot(840,360,160,'33395f',EDGE,8);[(go(840,360,1,j*pi/6+t*.8),path([(0,0),(-26,-70,-10,-150),(20,-150),(30,-60,0,0)],'9aa4b8',EDGE,4),end()) for j in range(12)];dot(840,360,34,'e8523a',EDGE,6);who('worker',330,310,130,'point',.5,'win');wrench(560,330,1.1,.5+.4*sin(6*t));plate(640,650,'ONE MODEL TO MASTER',50,W,None,pop(731.3))
def f12(t):
 rays(640,360,'2f6bff','6fa0ff',.09*t);rr(500,260,280,220,8,'d9a066',EDGE,9);line(640,260,640,480,'f2d6a8',22);label(640,430,'PARTS',40,purple)
 for j in range(6):q=j*pi/3+.4;x=640+430*cos(q);y=340+220*sin(q);line(640+170*cos(q),360+120*sin(q),x-90*cos(q),y-50*sin(q),W,7);plane(x,y,.3*pop(732.5+j*.12),0,'e8523a')
 plate(640,660,'FIT THE WHOLE FLEET',48,W,None,pop(733.4))
def f13(t):
 if t<737.6:
  rays(640,360,'0b6b45','15a066',.1*t);[coin((i*197)%1280,((i*131+t*340)%900)-80,24+(i%3)*7,'¢',gold) for i in range(50)];punch(640,300,'1,000',190,W,-.03,pop(736.2));plate(640,470,'SMALL SAVINGS',58,gold,None,pop(736.9))
 else:
  solid('33407f','222a5e');[plane(260+(j%3)*380,170+(j//3)*190,.42,[.05,-.06,.03,-.04,.06,-.02][j],['2f7bff','2f8f5a','c98a2a','8d6bff','d0468f','1fb0b0'][j]) for j in range(6)];who('buyer',640,480,86,'ask',.1,'shock',.08*sin(8*t));stampx(640,290,"CAN'T COPY OVERNIGHT",60,739.0)
def f14(t):
 rays(640,380,'c9302f','f0a030',.12*t);water(560,160);rr(380,520,520,90,44,'8fbf62',EDGE,7);prod('burger',640,430,1.3);punch(640,110,"McDONALD'S",110,gold,-.02,pop(741.2))
def f15(t):
 solid('a8472c','5a1c0e');n=int(20*m(743.4,744.8));[rest(180+(i%7)*154,230+(i//7)*150,.32,cherry if i!=19 else '8d94b0',' ') for i in range(n)];punch(640,70,'≈ 95%',90,gold,0,pop(744.6));plate(640,640,'RUN BY FRANCHISEES',50,W,None,pop(745.5))
def f16(t):
 skyday();u=m(748.0,749.3);path([(200,500),(1080,500),(1200,680),(80,680),(200,500)],'8a5a34',EDGE,9);path([(200,490),(1080,490),(1200,640),(80,640),(200,490)],'7ac75a',EDGE,8);rest(640,570-170*u,1.25);[line(480+j*160,590,480+j*160,560-130*u,'ffffffaa',6) for j in range(3)] if u>.1 else None
 if u>.6:go(640,590,pop(749.0));rr(-240,-50,480,96,10,gold,EDGE,7);label(0,-2,'OWNED OR LEASED LAND',28,purple);end()
def f17(t):
 rays(640,340,'1f7a74','2fb0a6',.08*t);rest(270,560,1.05);tower(1030,640,.72,"McDONALD'S",6,'c9583f');[bill(470+390*((t*.8+j/3)%1),330-90*sin(pi*((t*.8+j/3)%1)),.8,.2) for j in range(3)];[coin(470+390*((t*.8+j/3)%1),510-50*sin(pi*((t*.8+j/3)%1)),30,'%',sea) for j in range(3)];plate(660,180,'RENT',54,W,None,pop(751.5));plate(660,620,'+ ROYALTIES',50,gold,None,pop(752.5))
def f18(t):
 if t<756.3:solid('8a4a2c','6b3420');report(t,640,380,1.05*pop(753.7),"McDONALD'S",'2023')
 else:
  rays(640,360,'33205f','5a3a9a',.09*t);[(coin(170+j*105,350,46*pop(756.05+j*.08),'$',sea if j<6 else '6a6488')) for j in range(10)];punch(640,170,'≈ $6 OF EVERY $10',100,gold,-.02,pop(757.0));plate(640,520,'CAME FROM FRANCHISES',52,W,None,pop(759.0))
def f19(t):
 bg(study,6);go(640,330,1);rr(-330,-240,660,480,10,'c99a3a',EDGE,10);rr(-296,-206,592,412,4,'fff3d6',EDGE,6);who('buyer',640,300,96,'hip',.15,'smug') if False else None;end();cast('buyer');c.save();c.rectangle(344,124,592,412);c.clip();rays(640,330,'b9a27a','d6c29a');boy(640,320,116,'hip',.2,'smug',.02*sin(3*t));c.restore();cast('star');plate(640,612,'HARRY SONNEBORN',50,W,None,pop(761.0));plate(640,684,'QUOTE ATTRIBUTED TO HIM',26,gold,None,pop(764.3))
def f20(t):
 if t<768.7:rays(640,360,'c9302f','e8604a',.1*t);prod('burger',640,340,2.0);mark(960,190,2.0,False,767.6);plate(640,630,'NOT THE BURGER BUSINESS',50,W,None,pop(767.9))
 else:bg(sunset);rr(360,150,560,320,14,'2f8f5a',EDGE,10);rr(384,174,512,272,8,None,W,6);label(640,260,'REAL ESTATE',58,W);label(640,350,'BUSINESS',58,gold);line(460,470,460,650,EDGE,22);line(820,470,820,650,EDGE,22)
def f21(t):
 if t<772.4:rays(640,360,'ef8a24','ffb23d',.12*t);n=1+int(8*m(770.9,771.9));[prod('burger',220+(j%4)*280,200+(j//4)*260,.8*pop(770.8+j*.12)) for j in range(min(n,8))];plate(640,640,'EASY TO COPY',56,cherry,W,pop(771.4))
 else:
  solid('e8e2cf','cfc4a4');[line(0,60+j*120,1280,60+j*120,W,34) for j in range(6)];[line(100+j*180,0,100+j*180,720,W,34) for j in range(7)]
  for j in range(10):
   x=100+((j*3)%7)*180;y=60+((j*2)%6)*120;tt=772.25+j*.1
   if t>tt:go(x,y,.7*pop(tt));path([(0,60),(-46,0,-46,-16),(-46,-66,46,-66,46,-16),(46,0,0,60)],cherry,EDGE,8);dot(0,-16,17,W);end()
  plate(640,640,'THE BEST CORNERS? NO.',56,W,None,pop(774.6))
def f22(t):
 skyday();box(0,480,1280,240,'7ac75a');ell(640,610,470,96,'39b4f0',EDGE,9);ell(640,606,330,58,'8fbf62',EDGE,7);u=pop(777.9,.5);truck(640,630,.85,0,'james','win');[path([(230+j*130,660+10*sin(3*t+j)),(260+j*130,646,290+j*130,660+10*sin(3*t+j))],None,W,7) for j in range(7)];plate(640,110,'HIS OWN SMALL MOAT',56,W,None,pop(777.9))
def f23(t):
 bg(nightstreet)
 if t<782.7:
  rr(560,170,640,430,8,'b5532f',EDGE,9);rr(660,120,440,80,10,W,EDGE,7);label(880,160,'BREWERY',50,cherry);[rr(610+j*190,250,140,150,8,'ffe08a',EDGE,6) for j in range(3)];[(rr(630+j*190,290,44,66,6,'f2b61f',EDGE,5),ell(652+j*190,290,26,12,W,EDGE,4)) for j in range(3)];truck(290,640,.95,0,'james','win');plate(290,120,'EVERY WEEKEND',44,gold,None,pop(781.6))
 else:
  truck(260,630,.85,0,'james','win');u=m(782.9,783.7);rtruck(1420-420*u,630,.85,-t*8*(u<1),'buyer','angry');rr(560,470,36,170,4,cherry,EDGE,7);go(578,480,1,0);[rr(j*52,-18,52,34,0,W if j%2 else cherry,EDGE,5) for j in range(5)];end();plate(760,150,"CAN'T GET IN",56,cherry,W,pop(783.8))
def f24(t):
 bg(lot,6);truck(840,650,1.15,0,'james','win');[who(n,150+j*170,360,78,'ask',.5,'win',.05*sin(6*t+j)) for j,n in enumerate(['worker','ana'])];go(330,130,pop(785.2),-.05);rr(-170,-60,340,120,34,W,EDGE,7);path([(-40,56),(-60,110),(10,58)],W,EDGE,6);label(0,0,'HEY, JAMES!',42,purple);end()
def f25(t):
 rays(640,380,'8a1f1a','d9412c',.09*t);ic('salsa',640,400,2.4);[dot(640+(i*83)%360-180,380-((t*60+i*40)%200),7,'ff8a5a88') for i in range(9)];rr(880,130,270,120,10,W,EDGE,7) if t>788 else None;label(1015,190,'SECRET',50,cherry) if t>788 else None;plate(640,650,'NOBODY MAKES IT THE SAME',44,W,None,pop(788.8))
def f26(t):
 bg(cabin,8);pad(640,360,860,440,'NOTEBOOK',-.02,pop(789.9));[pl(860,440,2+j,q,'—',790.4+j*.4,size=42) for j,q in enumerate(['Brewery spot','Regulars','Salsa'])];end();stampx(700,500,'NOT A NUMBER',62,792.0)
def f27(t):
 bg(city,3);who('worker',640,330,118,'ask',.1,'smug' if t<795.6 else 'win',.05*sin(4*t));truck(200,650,.6,0,'james','win');rtruck(1090,650,.6);tag(1090,340,.7*pop(794.8),'– 25¢',.05,'ff9aa8')
 if t>795.8:mark(1090,240,1.2,False,796.6);plate(640,90,"HE ISN'T SWITCHING",52,sea,W,pop(796.8))
def f28(t):
 bg(fork);cal(300,190,1.1*pop(798.3),'YEARS LATER','2');who('james',640,400,86,'think',.1,'talk',.05*sin(3*t));plate(250,420,'STAY',42,W,None,pop(800.2));plate(1060,420,'GROW',42,gold,None,pop(800.5))
def f29(t):
 bg(lot,5);truck(330,640,.95,0,'james','smug');c.save();c.push_group();truck(960,640,.95,0);g=c.pop_group();c.set_source(g);c.paint_with_alpha(.4+.25*sin(4*t));c.restore();punch(900,190,'A 2nd TRUCK?',74,gold,-.03,pop(803.2))
def f30(t):
 solid('16264a','2b4a8c');n=0 if t<809 else 8;W_='LEVERAGE'
 for j in range(8):x=185+j*130;rr(x-54,250,108,150,10,W if j<n else '33406e',EDGE,7);label(x,325,'?' if j>=n else W_[j],70,'8d94b0' if j>=n else cherry)
 plate(640,130,'A WORD YOU SEE EVERYWHERE',44,W,None,pop(806.3));plate(640,540,'ALMOST NOBODY EXPLAINS IT',44,gold,None,pop(808.3))
def f31(t):
 rays(640,360,'c98a12','ffc33d',.14*t);punch(640,360,'LEVERAGE',190,W,-.03,pop(810.1))
def f32(t):
 skyday();box(0,580,1280,140,'7ac75a');u=ease((t-812.4)/1.4);r_=-.2+.36*u;path([(480,580),(540,470),(600,580),(480,580)],'c99a3a',EDGE,8);go(540,476,1,r_);rr(-270,-14,700,28,10,'b9773f',EDGE,8);dot(-200,-104,90,'8d94a8',EDGE,9);path([(-240,-140),(-200,-170,-160,-150)],None,'c9cde0',9);end();who('james',1045,400+40*u,70,'hip' if u<1 else 'ask',.2,'angry' if u<.95 else 'win',flip=True);plate(640,110,"SOMETHING THAT ISN'T YOURS",48,W,None,pop(812.3))
def f33(t):
 rays(640,360,'42277f','6a48b8',.08*t)
 for j,(tt,w) in enumerate([(815.7,'BORROWED MONEY'),(816.9,"OTHERS' TIME"),(818.3,'A SYSTEM')]):
  if t>tt:
   x=230+j*410;k=pop(tt);dot(x,320,150*k,[gold,'39bafb',sea][j],EDGE,9)
   if j==0:bag(x,350,.95*k)
   elif j==1:who('acct2',x-46,310,46*k,'hip',.2,'win');who('ana',x+52,310,46*k,'hip',.2,'win')
   else:machine(x,320,.32*k)
   plate(x,540,w,34,W,None,k)
def f34(t):
 solid('0f7a66','0a4f46');bankb(280,560,.8);u=m(821.0,822.0);bag(430+130*u,470-160*sin(pi*u),.8,txt='LOAN');truck(950,650,.9,0);plate(640,110,'FINANCIAL LEVERAGE',58,gold,None,pop(822.0))
def f35(t):
 if t<826.1:skyday();box(0,560,1280,160,'53506f');truck(330,640,.95,0,'james','win');truck(950,640,.95,0,'acct2','win');[coin([330,950][j%2]+((j*37)%120)-60,300-((t*180+j*60)%260),30,'$',gold) for j in range(8)];plate(640,90,'SELLS JUST AS WELL',48,W,None,pop(824.0))
 else:rays(640,360,'0b6b45','15a066',.14*t);punch(640,330,'PROFIT × 2',190,gold,-.03,pop(826.2));plate(640,530,'WITHOUT ALL THE MONEY HIMSELF',40,W,None,pop(827.4))
def f36(t):
 rays(640,360,'5a1230','a81c44',-.12*t);r_=.22*sin(3.2*(t-829.3));path([(570,600),(640,440),(710,600),(570,600)],gold,EDGE,9);go(640,446,1,r_);rr(-430,-14,860,28,10,'e0b85a',EDGE,8);bag(-340,-74,.7);go(340,-14,1);path([(-60,0),(-80,-90,-60,-120),(60,-120),(80,-90,60,0),(-60,0)],'33395f',EDGE,8);label(0,-60,'DEBT',34,W);end();end();plate(640,120,'WORKS BOTH WAYS',66,W,None,pop(830.4))
def f37(t):
 if t<834.7:
  bg(raincity);truck(900,650,1.0,0,'acct2','talk');rain(60);bars(200,600,150,380,'8d94b0','EXPECTED',832.2,W,42);bars(420,600,150,190,cherry,'REAL',833.0,W,42);plate(900,130,'SELLS HALF',60,cherry,W,pop(833.4))
 elif t<837.2:
  bg(home);desk(500);u=1-(1-min(1,(t-834.9)/.3))**2;envl(640,-60+500*u,1.8,.05,'LOAN','ff9aa8');plate(640,90,'STILL DUE EVERY MONTH',52,W,None,pop(835.6))
 else:
  solid('3a120a','120508');u=m(837.4,839.4);box(0,640,1280,80,'0a0303');go(330+120*u,600+0*u,.85,.12*u);end();truck(330+170*u,610+10*u,.8,0,'james','shock');truck(960,640+140*u,.8,0);[ell(560+j*40+40*u,560+j*8+14*u,26,14,None,'c9cde0',9) for j in range(6)];plate(640,110,'DRAGS DOWN THE FIRST ONE',48,cherry,W,pop(838.3))
def f38(t):
 bg(nightstreet,3);cast('star');boy(400,320,140,'think' if t<841.6 else 'ask',.4,'smug');plate(890,240,'QUIETER…',62,'33406e',W,pop(841.0));plate(890,390,'MORE IMPORTANT',54,gold,None,pop(842.8))
def f39(t):
 bg(cabin);who('james',640,300,124,'ask',.4*sin(2.5*t),'win',.08*sin(5*t),flip=sin(2.5*t)<0)
 for j,(tt,n,w) in enumerate([(846.0,'salsa','TASTES'),(847.4,'x','GREETS'),(848.4,'permit','CHECKS')]):
  if t>tt:
   x=[190,640,1090][j];y=[330,620,330][j]
   if j!=1:ic(n,x,y-20,.8*pop(tt))
   plate(x,[450,640,480][j],w,44,W,None,pop(tt))
 if t<845.9:plate(640,90,'BECAUSE JAMES IS THERE',52,gold,None,pop(844.9))
def f40(t):
 solid('c98a5a','8f5a34');binder(420,380,1.0*pop(849.9),0);truck(930,640,.85,0,'ana','talk');
 if t>852.6:go(430,560,1,.2*sin(16*t));path([(0,0),(14,-30),(120,-150),(150,-126),(36,-12),(0,0)],'2f6bff',EDGE,6);end()
 plate(640,90,'IS IT WRITTEN DOWN?',58,W,None,pop(852.8))
def f41(t):
 solid('8f9ab0','5f6a80');binder(640,370,1.35)
 for j,(tt,w,n) in enumerate([(854.3,'EXACT RECIPE','taco'),(855.4,'MONDAY SHOPPING','meat'),(856.9,'CLEAN THE GRIDDLE','plate'),(858.2,'PROPANE OUT?','propane')]):
  if t>tt:
   x=430+(j%2)*425;y=250+(j//2)*240;k=pop(tt);taco(x,y-20,.62*k) if n=='taco' else ic(n,x,y-20,.62*k);label(x,y+70,w,27,purple);mark(x+150,y-50,.6,True,tt+.4)
def f42(t):
 solid('0b1440','23318a');globe(640,370,240);n=1 if t<864.0 else int(1+260*m(864.0,866.2)**2)
 for i in range(n):
  h1=(sin(i*12.9898)*43758.5453)%1;h2=(sin(i*78.233)*12543.123)%1;q=2*pi*h1;d=215*sqrt(h2) if i else 0
  dot(640+d*cos(q),370+d*sin(q),7 if i else 18,gold,EDGE,3)
 plate(180,640,'1',60,W,None,1);plate(960,650,'TENS OF THOUSANDS',46,gold,None,pop(865.0));plate(640,66,'WHY FRANCHISES EXIST',50,W,None,pop(861.2))
def f43(t):
 if t<868.3:rays(640,360,'c9302f','e8604a',.1*t);rest(640,560,1.6,cherry,'BRAND');plate(640,650,'NOT JUST A BRAND',50,W,None,pop(867.6))
 else:solid('16264a','2b4a8c');[(machine(230+j*410,330,.55),) for j in range(3) if t>868.6+j*.4];plate(640,560,'A SYSTEM YOU CAN REPEAT',54,sea,W,pop(869.2))
def f44(t):
 bg(cabin,8);pad(640,370,980,500,'TRUCK #2',-.015,pop(870.9));pl(980,500,1,'Dollars','$$$',872.6,size=44);pl(980,500,3,'Can this business run',None,875.2,cherry,48);pl(980,500,4,'for an entire day',None,876.6,cherry,48);pl(980,500,5,'WITHOUT ME?',None,877.5,cherry,56);end()
SC+=[(692.9,f1),(695.95,f2),(698.85,f3),(705.05,f4),(709.0,f5),(712.1,f6),(717.35,f7),(721.8,f8),(725.1,f9),(729.75,f10),(732.05,f11),(734.7,f12),(740.7,f13),(743.2,f14),(746.6,f15),(750.6,f16),(753.5,f17),(760.7,f18),(766.4,f19),(770.65,f20),(775.95,f21),(779.6,f22),(784.75,f23),(786.7,f24),(789.75,f25),(792.75,f26),(798.0,f27),(802.4,f28),(804.35,f29),(810.0,f30),(811.35,f31),(815.35,f32),(820.2,f33),(823.2,f34),(829.2,f35),(831.95,f36),(839.55,f37),(844.1,f38),(849.6,f39),(854.0,f40),(860.4,f41),(866.25,f42),(870.75,f43),(879.0,f44)]
seq('''
691.0 popcorn_pops .05 0 1.6
692.0 pop_soft .2
693.0 paper_flip .16
694.1 whir .13 .3
695.4 creak .12 .3
695.6 error .1
696.1 pop_soft .2
696.9 pop_soft .2
697.6 boing .1
701.5 hit .4
702.2 printer .1 .2 1.8
702.3 pop_soft .18
705.3 pop_soft .16
707.7 hit .55
709.2 hiss .08 0 1.6
710.6 thud .16
712.6 coin_drop .12
713.6 pop_soft .18
714.7 pop_soft .16 -.2
715.0 pop_soft .16
715.3 pop_soft .16 .2
715.6 pop_soft .16 .4
716.0 stamp .16
717.4 whir .12
717.6 pop_soft .16
720.1 womp .08 0 1.0
722.0 pop_soft .13 -.3
722.13 pop_soft .13
722.26 pop_soft .13 .3
722.39 pop_soft .13 -.3
722.52 pop_soft .13
722.65 pop_soft .13 .3
722.8 hit .35
725.6 click .16
726.1 click .16
726.55 click .16
727.0 click .16
727.4 pop_soft .16
729.9 whir .12 .2 1.4
730.3 clunk .16
731.0 clunk .16
732.5 clunk .16
733.4 pop_soft .18
734.9 coin_drop .14 -.3
735.6 coin_drop .14 .2
736.2 hit .45
737.7 printer .08 0 .9
739.0 stamp .32
741.2 hit .5
743.4 pop_soft .12 -.3
743.8 pop_soft .12
744.2 pop_soft .12 .3
744.6 hit .35
748.0 creak .2
749.0 clunk .24
750.8 money_rustle .14
751.5 pop_soft .2
752.5 pop_soft .2
753.7 paper_slap .22
756.4 coin_drop .13 -.3
756.8 coin_drop .13
757.2 coin_drop .13 .3
757.0 hit .35
759.0 pop_soft .18
760.9 clunk .14
761.0 pop_soft .16
767.6 error .14
768.75 clunk .24
770.9 pop_soft .12 -.3
771.15 pop_soft .12
771.4 pop_soft .12 .3
771.6 pop_soft .12
772.65 pop_soft .13 -.3
773.0 pop_soft .13 .1
773.35 pop_soft .13 .3
773.7 pop_soft .13
774.6 thud .16
776.3 hiss .09 0 1.4
777.9 pop_soft .2
779.8 city_night .06 0 2.8
781.6 pop_soft .18
782.9 whir .12 .3 .9
783.7 creak .18 .3
783.8 error .1
785.2 pop_soft .2
787.0 marker .1 0 .7
788.0 paper_slap .14
789.9 paper_slap .14
790.5 marker .08 0 .4
790.9 marker .08 0 .4
791.3 marker .08 0 .4
792.0 stamp .3
794.8 coin_drop .14 .3
796.6 error .1
796.8 pop_soft .2
798.3 paper_flip .18
800.2 pop_soft .16 -.3
800.5 pop_soft .16 .3
803.2 boing .1
806.3 pop_soft .16
808.3 pop_soft .16
809.0 powerup .1 0 .9
810.1 hit .8
811.5 footsteps .05 0 .8
812.4 creak .2 0 1.1
813.6 clunk .24
815.7 coin_drop .16 -.3
816.9 pop_soft .2
818.3 whir .13 .3
820.4 clunk .12 -.3
821.0 money_rustle .15
822.0 pop_soft .2
823.4 whir .1 0 1.2
824.4 coin_drop .12 -.3
825.0 coin_drop .12 .3
826.2 kaching .16
826.2 hit .45
829.3 creak .16
830.3 creak .16
830.4 pop_soft .18
832.0 thunder .13 0 1.8
833.0 womp .1 0 .9
835.1 paper_slap .28
835.6 pop_soft .18
837.4 creak .18
838.0 clunk .16
838.3 boom_soft .2
841.0 pop_soft .14
842.8 hit .3
844.9 pop_soft .16
846.0 pop_soft .18 -.3
847.4 pop_soft .18
848.4 stamp .16 .3
849.9 clunk .24 -.2
852.6 marker .12
854.3 paper_flip .16 -.2
855.4 paper_flip .16 .2
856.9 paper_flip .16 -.2
858.2 paper_flip .16 .2
858.6 hiss .08 .2 .8
861.2 pop_soft .18
864.0 riser .11 0 1.5
865.6 chime .12
866.4 clunk .16
868.6 whir .1 -.3
869.0 whir .06
870.9 paper_slap .15
872.7 marker .09 0 .5
875.3 marker .1 0 .5
876.7 marker .1 0 .5
877.6 marker .1 0 .5
''')
