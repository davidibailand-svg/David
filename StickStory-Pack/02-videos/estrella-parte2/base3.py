SC=[];SFX.clear()
def agua(x,y,s,col='ff5f9a'):
 go(x,y,max(.001,s));line(24,-150,44,-230,W,16);line(24,-150,44,-230,cherry,7);path([(-70,-150),(70,-150),(50,120),(-50,120),(-70,-150)],'e9fbff',EDGE,8);path([(-64,-110),(64,-110),(48,112),(-48,112),(-64,-110)],col,None);[dot(-26+j*26,-60+(j%2)*60,11,'ffffff66') for j in range(3)];path([(-46,-100),(-40,60)],None,'ffffffaa',9);end()
def jar(x,y,s,col):
 go(x,y,max(.001,s));rr(-90,-190,180,230,40,'eafcff',EDGE,8);rr(-80,-150,160,182,34,col);rr(-70,-226,140,40,10,'c9cde0',EDGE,7);rr(-20,10,40,22,5,'8d94a8',EDGE,5);[dot(-40+j*40,-90+(j%2)*50,14,'ffffff55') for j in range(3)];line(-64,-150,-64,-20,'ffffffbb',10);end()
def mcard(x,y,s,a=0,txt='MEMBER'):
 go(x,y,max(.001,s),a);rr(-180,-110,360,220,20,'2458d0',EDGE,9);box(-176,-60,352,34,cherry);dot(-116,34,40,W,EDGE,6);dot(-116,24,14,nav);path([(-140,60),(-116,30,-92,60)],nav,None);label(50,26,txt,38,W);rr(-40,56,190,16,4,'ffffff88');end()
def cart(x,y,s,full=0):
 go(x,y,max(.001,s))
 for j in range(int(full)):rr(-120+(j%5)*50,-150-(j//5)*58-((j*17)%22),46,64,5,[cherry,gold,sea,'4f86ff','a06bd0','ff8a3a'][j%6],EDGE,5)
 path([(-196,-160),(-150,-160),(-116,-20),(116,-20),(150,-130),(-140,-130)],None,EDGE,18);path([(-138,-124),(144,-124),(110,-26),(-112,-26),(-138,-124)],'dfe6f599',EDGE,6);dot(-86,14,24,EDGE);dot(86,14,24,EDGE);dot(-86,14,9,W);dot(86,14,9,W);end()
def prod(n,x,y,s):
 go(x,y,max(.001,s))
 if n=='tv':rr(-150,-100,300,190,10,'1b1f3a',EDGE,8);rr(-134,-84,268,158,6,grad(-134,-84,134,74,'39bafb','a06bd0'));rr(-40,90,80,24,4,'33395f',EDGE,6)
 elif n=='wine':
  for j in(-1,0,1):rr(j*70-26,-60,52,150,12,['7a1a3a','2f7a4a','c98a2a'][j+1],EDGE,6);rr(j*70-10,-120,20,66,5,['5a1028','1f5a34','a86f1c'][j+1],EDGE,5);rr(j*70-22,-10,44,44,3,W)
 elif n=='clothes':
  line(-150,-110,150,-110,EDGE,10);[path([(-96+j*96-40,-80),(-96+j*96-14,-96),(-96+j*96+14,-96),(-96+j*96+40,-80),(-96+j*96+54,-40),(-96+j*96+30,-30),(-96+j*96+30,70),(-96+j*96-30,70),(-96+j*96-30,-30),(-96+j*96-54,-40),(-96+j*96-40,-80)],[cherry,'4f86ff',gold][j],EDGE,6) for j in range(3)]
 elif n=='cookies':rr(-120,-70,240,170,14,'4f86ff',EDGE,8);label(0,60,'COOKIES',36,W);[(dot(-60+j*60,-20,36,'d99a4a',EDGE,6),[dot(-60+j*60+q,-20+w,5,'5a2f14') for q,w in((-12,-8),(10,-12),(4,12))]) for j in range(3)]
 elif n=='paper':[(rr(-130+(j%3)*88,-110+(j//3)*100,84,96,20,W,EDGE,7),ell(-88+(j%3)*88,-90+(j//3)*100,26,12,'d9dde8',EDGE,4)) for j in range(6)]
 elif n=='razor':path([(-20,130),(-14,-40),(14,-40),(20,130),(0,150,-20,130)],'2f7bff',EDGE,8);rr(-90,-90,180,54,10,'c9cde0',EDGE,8);[line(-76,-76+j*14,76,-76+j*14,'5a6080',5) for j in range(3)]
 elif n=='blades':rr(-90,-60,180,120,10,W,EDGE,7);[rr(-70+j*48,-36,40,72,5,'c9cde0',EDGE,5) for j in range(3)]
 elif n=='printer':rr(-150,-40,300,130,16,'e6e9f4',EDGE,8);rr(-100,-110,200,76,4,W,EDGE,6);rr(-110,40,220,20,4,'33395f');rr(-90,56,180,70,3,W,EDGE,6);dot(118,-10,9,sea)
 elif n=='ink':[(rr(-120+j*84,-70,72,130,8,'2a2840',EDGE,6),rr(-110+j*84,-14,52,60,4,['39bafb','ff5f9a',gold][j],EDGE,4)) for j in range(3)]
 elif n=='console':rr(-150,-50,300,90,14,'2a2840',EDGE,8);line(-130,-10,60,-10,'39bafb',6);path([(-90,70),(-120,150,-60,160,-40,120),(40,120),(60,160,120,150,90,70),(-90,70)],W,EDGE,8);dot(-50,96,13,EDGE);[dot(40+q,96+w,7,k) for q,w,k in((0,-12,cherry),(0,12,sea),(12,0,gold),(-12,0,'39bafb'))]
 elif n=='games':[(rr(-120+j*50,-90+j*8,44,170-j*8,4,[cherry,sea,gold,'a06bd0','39bafb'][j],EDGE,6)) for j in range(5)]
 elif n=='coffee':rr(-100,-140,200,250,18,'33395f',EDGE,8);rr(-70,-60,140,110,6,'1b1f3a');rr(-16,-60,32,24,4,'8d94a8',EDGE,4);rr(-34,-6,68,50,8,W,EDGE,6);line(0,-34,0,-8,'7a4526',7);rr(-110,100,220,24,6,'1b1f3a',EDGE,6)
 elif n=='pods':[(path([(-110+(j%5)*54,-60+(j//5)*62),(-70+(j%5)*54,-60+(j//5)*62),(-76+(j%5)*54,-14+(j//5)*62),(-104+(j%5)*54,-14+(j//5)*62),(-110+(j%5)*54,-60+(j//5)*62)],[cherry,'7a4526',gold,sea,'a06bd0'][j%5],EDGE,5)) for j in range(15)]
 elif n=='burger':
  path([(-130,-20),(-130,-120,130,-120,130,-20),(-130,-20)],grad(0,-110,0,-20,'ffc46b','d98a2a'),EDGE,8);[ell(q,w,9,6,'fff3d6') for q,w in((-60,-60),(-10,-78),(46,-62),(12,-46))];path([(-140,-14),(-100,16,-60,-8,-20,16),(20,-8,60,16,140,-12),(136,-24),(-136,-24),(-140,-14)],'6cc23f',EDGE,6);rr(-128,10,256,34,14,'7a3a1c',EDGE,7);path([(-120,10),(120,10),(60,34),(20,10),(-40,30),(-120,10)],gold,EDGE,5);rr(-128,46,256,48,20,'e8a04a',EDGE,8)
 end()
def magnet(x,y,s,a=0):
 go(x,y,max(.001,s),a);path([(-110,-120),(-110,110,110,110,110,-120)],None,EDGE,86);path([(-110,-120),(-110,110,110,110,110,-120)],None,cherry,68);[rr(q-34,-150,68,50,4,'eef1f8',EDGE,8) for q in(-110,110)];end()
def rest(x,y,s,col=cherry,name='RESTAURANT'):
 go(x,y,max(.001,s));rr(-190,-150,380,150,6,'fff1d6',EDGE,8);path([(-220,-140),(-170,-250),(170,-250),(220,-140),(-220,-140)],col,EDGE,8);rr(-130,-236,260,60,8,W,EDGE,6);label(0,-205,name,30,col);[rr(-160+j*110,-120,90,70,5,'9be4ff',EDGE,5) for j in range(2)];rr(76,-110,80,110,5,'7a4526',EDGE,6);end()
def castle(x,y,s):
 go(x,y,s);rr(-190,-220,380,220,4,'b9b2c9',EDGE,9)
 for q in(-1,1):rr(q*220-60,-330,120,330,4,'a59db8',EDGE,9);[box(q*220-60+j*44,-356,30,30,'a59db8',EDGE,6) for j in range(3)];path([(q*220-74,-356),(q*220,-470),(q*220+74,-356),(q*220-74,-356)],cherry,EDGE,8);rr(q*220-14,-260,28,56,12,'3a3454',EDGE,5)
 [box(-186+j*62,-250,38,34,'b9b2c9',EDGE,6) for j in range(6)];path([(-60,0),(-60,-130,60,-130,60,0),(-60,0)],'7a4526',EDGE,8);[line(-36+j*36,-6,-36+j*36,-100,'5a3018',5) for j in range(3)];end()
def water(y,h=130,x0=0,x1=1280):
 box(x0,y,x1-x0,h,grad(0,y,0,y+h,'39b4f0','1668b8'))
 for j in range(int((x1-x0)/80)+1):x=x0+j*80;path([(x,y),(x+40,y-16-6*sin(4*T+j),x+80,y)],'39b4f0',W,6)
def binder(x,y,s,op=1,title='RECIPES'):
 go(x,y,max(.001,s))
 if op:rr(-330,-200,660,400,14,'c23a4a',EDGE,9);rr(-312,-184,308,366,6,'fffdf2',EDGE,5);rr(4,-184,308,366,6,'fffdf2',EDGE,5);[dot(0,-130+j*86,13,'c9cde0',EDGE,5) for j in range(4)]
 else:rr(-160,-210,320,420,14,'c23a4a',EDGE,9);rr(-150,-210,34,420,6,'8f2432');rr(-90,-120,220,90,8,W,EDGE,6);label(20,-75,title,36,cherry)
 end()
def machine(x,y,s,run=1):
 go(x,y,s);rr(-300,-210,600,330,20,'3a4684',EDGE,10)
 for q,w,z,d in((-150,-60,86,1),(10,-20,66,-1),(150,-80,80,1)):
  go(q,w,z/60,d*T*2*run);[rr(-10,-74,20,34,3,gold,EDGE,4) if False else (go(0,0,1,j*pi/4),rr(-11,-76,22,30,3,gold,EDGE,4),end()) for j in range(8)];dot(0,0,56,gold,EDGE,5);dot(0,0,18,'3a4684',EDGE,5);end()
 rr(-280,70,560,34,8,'5dff9b' if run else cherry,EDGE,6);rr(-330,120,660,34,10,'2a3052',EDGE,8);end()
def replay(fn,tt):
 global T
 o=T;T=tt;fn(tt);T=o
def fork():
 skyday();box(0,360,1280,360,'8fce5e');path([(560,720),(600,520,300,460,120,340),(230,330),(420,430,640,440,660,500),(690,430,900,420,1050,330),(1160,340),(960,470,700,520,740,720),(560,720)],'6a6788',EDGE,8)
def wk(n,x,y,r_,sp=9,look=.7,face='win',flip=False):q=sin(sp*T+x*.01);who(n,x,y+5*abs(q),r_,'walk',look,face,step=q,flip=flip)
