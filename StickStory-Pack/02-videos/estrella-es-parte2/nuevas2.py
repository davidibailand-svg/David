# ---- tomas nuevas, parte 2 ES ----
def tarde():
 box(0,0,1280,720,grad(0,0,0,560,'5a3fa0','f0657a','ffb75e','ffe3a0'));dot(250,390,92,'fff3c0')
 for i in range(15):
  h=60+((i*71)%110);x=i*92-20;box(x,520-h,86,h,'7a3a68')
  for a in range(3):
   for b in range(int(h/30)):
    if (a+b*2+i)%3:box(x+13+a*24,530-h+b*30,11,14,'ffd98a')
 box(0,520,1280,200,grad(0,520,0,720,'c65a78','4b3a86'))
def huevos(x,y,s):
 go(x,y,max(.001,s))
 for j in range(5):ell(-112+j*56,-34,30,40,['fff3e0','f3d3b0'][j%2],EDGE,6)
 rr(-150,-24,300,84,16,'8fbfa6',EDGE,8);[line(-94+j*56,-14,-94+j*56,50,'5f9a80',6) for j in range(4)];label(0,20,'HUEVO',40,purple);end()
def aceite(x,y,s):
 go(x,y,max(.001,s));rr(-22,-190,44,40,6,cherry,EDGE,7);path([(-20,-152),(20,-152),(30,-110,64,-100,64,-50),(64,100),(-64,100),(-64,-50),(-64,-100,-30,-110,-20,-152)],'ffd23d',EDGE,8);path([(-44,-50),(-44,70)],None,'fff6c0',10);rr(-54,-30,108,76,6,W,EDGE,5);label(0,8,'ACEITE',25,'0b8a5a');end()
def oferta(x,y,s,a=0):
 go(x,y,max(.001,s),a);path([(130*(1 if j%2==0 else .8)*cos(j*pi/12),86*(1 if j%2==0 else .8)*sin(j*pi/12)) for j in range(25)],cherry,EDGE,7);label(0,0,'OFERTA',44,W);end()
def n_super(t):
 grocery(8);desk(520);huevos(420,470,1.35*pop(34.5));aceite(850,440,1.35*pop(35.2))
 if t>34.7:oferta(420,240,1.1*pop(34.8),-.08+.03*sin(6*t))
 if t>35.4:oferta(1060,240,1.1*pop(35.5),.08+.03*sin(6*t))
 if t<34.4:cast('star');boy(640,300,120,'ask',.2,'talk',.04*sin(5*t))
 plate(640,90,'EN EL SUPERMERCADO',50,W,None,pop(32.7));plate(640,650,'EL GANCHO DE LA SEMANA',42,gold,None,pop(35.6))
def vitro(x,y,s,col,txt):
 go(x,y,max(.001,s));path([(-84,-210),(84,-210),(140,-170,140,-20,96,30),(-96,30),(-140,-20,-140,-170,-84,-210)],'eafcff',EDGE,9);w=6*sin(3*T+x);path([(-122,-140+w),(-60,-152-w,60,-130+w,122,-140-w),(128,-30,110,0,88,18),(-88,18),(-110,0,-128,-30,-122,-140+w)],col,None)
 rr(-94,-232,188,30,10,'c9cde0',EDGE,7);path([(-100,-120),(-108,-60,-92,-20)],None,'ffffffcc',10);line(40,-300,52,-120,'8d94a8',14);path([(30,-300),(44,-330,66,-310)],None,'8d94a8',12);end()
 plate(x,y+66,txt,34,W,None,min(1,s))
def n_vitro(t):
 bg(lot,7);box(0,470,1280,250,'f4d9a8',EDGE,8);rr(-20,460,1320,36,6,W,EDGE,7)
 for j,(k,w,tt) in enumerate([('a3123c','JAMAICA',75.9),('f1e3c6','HORCHATA',76.6)]):vitro(260+j*330,450,1.15*pop(tt),k,w) if t>tt else None
 who('mia',1050,320,108,'point' if t>77 else 'hip',.6,'win',.03*sin(5*t),flip=True)
 plate(470,120,'AGUAS FRESCAS' if t<77.4 else 'JUSTO DONDE SE PAGA',50,gold if t<77.4 else sea,None if t<77.4 else W,pop(75.0 if t<77.4 else 77.4))
def n_calle(t):
 bg(city)
 if t<113.6:
  for j,(w,tt,i) in enumerate([('FARMACIA',110.8,0),('ESTÉTICA',111.8,4),('POLLERÍA',112.9,2)]):shop(240+j*400,640,1.45*pop(tt),i,w) if t>tt else None
  if t<110.7:
   cam(640,360,1.0);wk('mia',300+90*(t-107.7),430,72,9,.5,'win');wk('acct',980-70*(t-107.7),430,72,8,-.2,'talk',True);end()
  plate(640,90,'UNA ESCENA CONOCIDA',50,W,None,pop(108.0))
 else:
  shop(240,640,1.45,0,'FARMACIA')
  for j in range(2):
   tt=114.0+j*.5
   if t>tt:shop(640+j*400,640,1.45*pop(tt),[5,3][j],'FARMACIA')
  plate(640,90,'Y AL POCO TIEMPO… TRES',50,cherry,W,pop(114.8))
def n_fosoavion(t):
 skyday();water(520,200);rr(260,470,760,120,60,'8fbf62',EDGE,8);castle(640,540,.62);plane(-200+980*m(141.7,143.8),150+12*sin(3*t),.6,-.05,'e8523a');plate(640,660,'SU PROPIO FOSO',56,W,None,pop(142.4))
def n_volaris(t):
 if t<161.6:
  skyday();plane(-260+940*ease((t-158.6)/1.3),370+12*sin(2*t),1.1,-.04,'a0288c');plate(640,110,'VOLARIS',70,W,None,pop(159.3));plate(640,640,'MÉXICO: UNA LÓGICA PARECIDA',46,gold,None,pop(160.3))
 else:
  solid('8fc8ef','e2f3ff');box(0,500,1280,220,'8a8fa6');line(0,500,1280,500,EDGE,6)
  for j in range(3):plane(230+j*410,[400,400,400][j]+4*sin(3*t+j),(.42+.09*j)*pop(161.8+j*.25),0,'a0288c')
  path([(110,250),(110,200),(1170,200),(1170,250)],None,EDGE,18);path([(110,250),(110,200),(1170,200),(1170,250)],None,gold,9)
  plate(640,120,'UNA MISMA FAMILIA',56,W,None,pop(163.0));plate(640,640,'AIRBUS A320',64,'a0288c',W,pop(164.2))
def cancha():
 skyday();box(0,330,1280,390,'5fb84a')
 for i in range(7):
  if i%2:poly([(i*190-60,330),(i*190+130,330),(i*190+130+(i-3)*30,720),(i*190-60+(i-4)*30,720)],'6cc656')
 for i in range(16):rr(i*84,262,70,70,6,['8d94a8','a9b0c4'][i%2],EDGE,4)
 line(0,336,1280,336,EDGE,7);line(0,440,1280,440,W,8);path([(560,440),(560,520,900,520,900,440)],None,W,8)
 for i in range(9):line(590+i*36,250,590+i*36,420,'ffffffaa',4)
 for i in range(5):line(590,266+i*38,880,266+i*38,'ffffffaa',4)
 path([(584,440),(584,244),(886,244),(886,440)],None,EDGE,20);path([(584,440),(584,244),(886,244),(886,440)],None,W,11)
def balon(x,y,r_,a=0):
 go(x,y,r_/50,a);dot(0,0,50,W,EDGE,7);path([(18*cos(j*2*pi/5-pi/2),18*sin(j*2*pi/5-pi/2)) for j in range(6)],EDGE,EDGE,3);[line(18*cos(j*2*pi/5-pi/2),18*sin(j*2*pi/5-pi/2),44*cos(j*2*pi/5-pi/2),44*sin(j*2*pi/5-pi/2),EDGE,5) for j in range(5)];end()
def n_canchas(t):
 bg(cancha)
 if t<218.4:
  for j,(n,x) in enumerate([('worker',800),('mia',980),('acct2',1150)]):wk(n,x+40*sin(1.7*t+j*2),420,50,11,.5,'win',flip=sin(1.7*t+j*2+1.6)<0)
  u=(t*.9)%1;balon(850+170*sin(1.9*t),650-120*abs(sin(5*t)),26,6*t);truck(290,650,.95,0,'james','win')
  plate(640,90,'CANCHAS DE FÚTBOL',54,W,None,pop(215.4));plate(880,190,'CADA FIN DE SEMANA',42,gold,None,pop(217.2)) if t>217.1 else None
 else:
  truck(260,650,.9,0,'james','win');u=m(218.4,219.3);rtruck(1440-430*u,650,.9,-t*8*(u<1),'buyer','angry');rr(560,470,36,190,4,cherry,EDGE,7);go(578,480,1,0);[rr(j*48,-18,48,34,0,W if j%2 else cherry,EDGE,5) for j in range(4)];end();plate(640,110,'EL OTRO NO PUEDE ENTRAR',52,cherry,W,pop(219.4))
def n_letras(t):
 solid('16264a','2b4a8c');w='APALANCAMIENTO';n=0 if t<246.1 else int(1+14*m(246.1,246.9))
 for j in range(14):
  x=86+j*85.2;up=j<n;y=360-26*max(0,1-abs(t-(246.15+j*.055))/.16);rr(x-39,y-64,78,128,9,W if up else '33406e',EDGE,6);label(x,y,w[j] if up else '?',52,cherry if up else '8d94b0')
 plate(640,130,'UNA PALABRA…',56,W,None,pop(244.0));plate(640,570,'QUE CASI NADIE EXPLICA BIEN',46,gold,None,pop(244.9))
def n_creditos(t):
 solid('3a1230','8a1f4a')
 if t<277.7:
  globe(640,370,230)
  for i,(x,y) in enumerate([(560,300),(610,380),(690,330),(640,470),(720,430),(560,440)]):pinx(x,y,.6*pop(276.2+i*.1))
  plate(640,90,'EN BUENA PARTE DE LATINOAMÉRICA',46,W,None,pop(276.4))
 else:
  shop(300,600,1.35,1,'NEGOCIO');k=m(278.4,280.2);go(860,600,1);rr(-90,-400*k-20,180,400*k+20,10,cherry,EDGE,9);end();coin(860,570-400*k,74*pop(277.9),'%',gold);path([(1020,560),(1020,250)],None,W,14);path([(985,300),(1020,240),(1055,300)],None,W,14)
  plate(300,90,'CRÉDITO PEQUEÑO',42,W,None,pop(278.0));plate(900,664,'SUELE SER CARO',50,gold,None,pop(279.9))
# ---- segundo bloque ----
def n_arcos(t):
 if t<317.6:
  solid('16264a','2b4a8c');globe(640,390,230);[pinx(x,y,.55*pop(312.0+i*.12)) for i,(x,y) in enumerate([(560,320),(610,400),(690,350),(640,490),(720,450)])]
  if t<314.0:plate(640,90,'EN BUENA PARTE DE LA REGIÓN',48,W,None,pop(311.9))
  else:
   plate(640,90,"McDONALD'S",56,cherry,W,pop(314.2));go(1040,360,pop(316.0));rr(-150,-90,300,180,14,W,EDGE,8);label(0,-10,'EMPRESA DE',30,purple);label(0,34,'EE. UU.',40,purple);end();mark(1180,270,1.1,False,316.9)
 elif t<321.0:
  rays(640,360,'b3261e','e8604a',.09*t);punch(640,190,'ARCOS DORADOS',120,gold,-.03,pop(318.1))
  [rest(300+j*340,560,.85*pop(318.7+j*.15),cherry,'MARCA') for j in range(3)];plate(640,640,'COMPAÑÍA LATINOAMERICANA',46,W,None,pop(319.6))
 elif t<323.7:
  rays(640,360,'0f7a66','18a084',.09*t);rest(290,540,1.15,cherry,'MARCA');tower(1070,660,.8,"McDONALD'S",7,'c9402f') if 'tower' in globals() else shop(1000,600,1.4,0,"DUEÑO")
  for i in range(4):
   u=(t*.55+i/4)%1;coin(470+400*u,430-150*sin(pi*u),36,'%',sea)
  plate(430,90,'PAGA REGALÍAS POR LA MARCA',46,W,None,pop(321.4))
 elif t<329.0:
  solid('8a2f1d','4a140c');n=int(60*m(326.6,328.0));[rest(76+(i%12)*102.5,356+(i//12)*74,.24,cherry,'') for i in range(n)]
  punch(640,112,'2,400+',140,gold,-.03,pop(326.8));plate(640,244,'RESTAURANTES',38,W,None,pop(328.0)) if t>327.9 else None
  if t<326.6:rest(640,610,1.2,cherry,'MARCA');plate(640,150,'CIERRE DE 2024',60,W,None,pop(324.0))
 else:
  solid('16264a','2b4a8c');globe(420,370,240);[pinx(420+165*sin(i*2.4)*sqrt(((i*7)%20)/20+.05),380+165*cos(i*2.4)*sqrt(((i*7)%20)/20+.05),.42*pop(329.3+i*.05)) for i in range(20)]
  punch(940,310,'20',230,gold,-.03,pop(329.4));plate(940,490,'PAÍSES Y TERRITORIOS',40,W,None,pop(329.8))
def n_palabra(t):
 if t<375.4:
  solid('5a1230','2a0c1c');globe(400,380,230);go(900,360,pop(373.3),-.04);rr(-210,-160,420,320,12,'fffdf2',EDGE,9);label(0,-90,'LATINOAMÉRICA',38,purple);label(0,50,'× ?',130,cherry);end()
  plate(640,80,'LA CIFRA ES DIFÍCIL DE ENCONTRAR',46,W,None,pop(373.9))
 else:
  bg(city,5);who('buyer',400,340,120,'point',.4,'talk' if t<376.8 else 'win',.03*sin(5*t));who('mia',880,340,120,'point',.4,'win' if t<376.8 else 'talk',.03*sin(5*t+1),flip=True)
  go(640,190,pop(377.1));path([(-40,50),(-20,100),(20,50),(-40,50)],W,EDGE,6);rr(-140,-54,280,110,30,W,EDGE,7);label(0,4,'¡TRATO!',46,'0b8a5a');end();plate(640,650,'TRASPASOS “DE PALABRA”',50,gold,None,pop(376.4))
def n_notaco(t):
 rays(640,360,'2b1a55','4d2c8a',.09*t);taco(640,390,2.1*(1+.03*sin(5*t)))
 if t>426.0:mark(880,230,2.2,False,426.1)
 plate(640,90,'NO TIENE QUE VER CON TACOS',50,W,None,pop(425.4))
def birrete(x,y,s,a=0):
 go(x,y,s,a);path([(-46,6),(46,6),(40,40),(-40,40),(-46,6)],'2a2f5a',EDGE,6);path([(-92,-6),(0,-40),(92,-6),(0,26),(-92,-6)],'33396e',EDGE,7);line(0,-8,70,10,gold,6);line(70,10,72,48,gold,6);dot(72,52,8,gold,EDGE,3);end()
def n_grad(t):
 skyday();box(0,520,1280,200,'7ac75a');rr(120,420,560,130,10,'b5532f',EDGE,8)
 for i,n in enumerate(['star','mia','acct2']):
  x=210+i*190
  if n=='star':cast('star');boy(x,330,64,'ask',.3,'win',.04*sin(6*t))
  else:who(n,x,330,64,'ask',.3,'win',.04*sin(6*t+i))
  birrete(x,262-10*abs(sin(5*t+i)),.8)
 rr(860,400,240,26,8,'c98a5a',EDGE,7);rr(880,250,200,150,14,'d9a06a',EDGE,7);[line(a_,426,a_,560,EDGE,12) for a_ in(884,1076)];go(980,325,pop(439.6));label(0,0,'PAPÁ',44,purple);end();mark(1100,230,1.4,False,440.2)
 plate(400,130,'LA GRADUACIÓN DE UN HIJO',42,W,None,pop(439.3))
def n_familia(t):
 if t<467.6:
  bg(city,5);shop(640,620,1.75,1,'FAMILIA');[who(n,x,430,64,'hip',.3,'win',.03*sin(5*t+x),flip=x>640) for n,x in(('mia',190),('acct',360),('ana',930),('worker',1100))]
  plate(640,80,'NEGOCIOS FAMILIARES',56,W,None,pop(464.2))
 else:
  c.save();c.rectangle(0,0,640,720);c.clip();solid('0f7a66','18a084');c.restore();c.save();c.rectangle(640,0,640,720);c.clip();solid('6b2140','3a1230');c.restore();line(640,0,640,720,EDGE,10)
  shop(320,540,1.35*pop(468.2),1,'PROPIO');[coin(140+j*120,150+14*sin(4*t+j),34*pop(468.6+j*.1),'$',gold) for j in range(4)];plate(320,630,'UN PATRIMONIO',44,gold,None,pop(468.7))
  k=pop(469.5)
  if t>469.5:dot(960,350,170*k,W,EDGE,12);[line(960+140*k*cos(j*pi/6),350+140*k*sin(j*pi/6),960+156*k*cos(j*pi/6),350+156*k*sin(j*pi/6),EDGE,8) for j in range(12)];line(960,350,960+100*k*cos(3*t),350+100*k*sin(3*t),cherry,9);line(960,350,960+66*k*cos(.4*t),350+66*k*sin(.4*t),EDGE,13)
  plate(960,630,'SOLO UN HORARIO',44,W,None,pop(469.9))
def n_canchas2(t):
 bg(cancha);truck(260,650,.9,0,'james','win');u=m(493.8,494.6);rtruck(1440-430*u,650,.9,-t*8*(u<1),'buyer','angry');rr(560,470,36,190,4,cherry,EDGE,7);go(578,480,1,0);[rr(j*48,-18,48,34,0,W if j%2 else cherry,EDGE,5) for j in range(4)];end();balon(690,600-60*abs(sin(5*t)),26,5*t);plate(640,110,'LAS CANCHAS: SU FOSO',54,W,None,pop(494.0))
