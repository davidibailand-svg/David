# ---- tomas nuevas de la version ES ----
def sunset():
 box(0,0,1280,720,grad(0,0,0,560,'5a3fa0','f0657a','ffb75e','ffe3a0'));dot(250,390,92,'fff3c0')
 for i in range(15):
  h=60+((i*71)%110);x=i*92-20
  if 4<i<9:continue
  box(x,520-h,86,h,'7a3a68')
  for a in range(3):
   for b in range(int(h/30)):
    if (a+b*2+i)%3:box(x+13+a*24,530-h+b*30,11,14,'ffd98a')
 # catedral de Guadalajara: dos torres con agujas amarillas y cupula
 box(500,350,300,170,'d9a37a','5b2a5a',5);poly([(500,350),(650,280),(800,350)],'c98e68');path([(500,350),(650,280),(800,350)],None,'5b2a5a',5)
 path([(590,300),(590,220,710,220,710,300),(590,300)],'e8b04a','5b2a5a',5);line(650,236,650,196,'5b2a5a',6);line(638,208,662,208,'5b2a5a',5)
 for x in(540,760):
  box(x-44,250,88,270,'e8bb92','5b2a5a',5);box(x-50,240,100,16,'c98e68','5b2a5a',4)
  for y in(270,350):rr(x-16,y,32,54,15,'7a3a68','5b2a5a',4)
  path([(x-44,240),(x,70),(x+44,240),(x-44,240)],grad(x-44,0,x+44,0,'ffd24a','f0a020'),'5b2a5a',5)
  for j in range(1,4):line(x-44+11*j,240-42*j,x+44-11*j,240-42*j,'3a7fc0',5)
  line(x,70,x,34,'5b2a5a',5);line(x-11,48,x+11,48,'5b2a5a',5)
 rr(622,430,56,90,26,'7a3a68','5b2a5a',5);dot(650,384,24,'fff0b0','5b2a5a',5)
 box(0,520,1280,200,grad(0,520,0,720,'c65a78','4b3a86'))
 for i in range(16):x=i*88;ell(x,528,40,24,'3f7a4a','2a4a34',4)
def playa():
 box(0,0,1280,720,grad(0,0,0,430,'2fa8f0','bfeaff'));dot(1130,96,62,'fff3b0');box(0,400,1280,120,grad(0,400,0,520,'1f9fd0','5fd0e0'));box(0,510,1280,210,'f5dba0')
 for x,s in((130,1),(1180,1.1)):
  path([(x-8,640),(x+14,480,x-4,340,x+10,250)],None,EDGE,34);path([(x-8,640),(x+14,480,x-4,340,x+10,250)],None,'b07a45',22)
  for q in(-2.7,-2.1,-1.2,-.5,-.05,-3.1):path([(x+10,250),(x+10+70*cos(q),250+70*sin(q)-30,x+10+130*cos(q),250+90*sin(q)+34)],None,EDGE,26);path([(x+10,250),(x+10+70*cos(q),250+70*sin(q)-30,x+10+130*cos(q),250+90*sin(q)+34)],None,'3aa858',16)
def planta():
 box(0,0,1280,720,grad(0,0,0,480,'c9d6e8','9fb0c9'));[rr(60+i*310,50,230,130,6,'dff3ff',EDGE,6) for i in range(4)];[line(175+i*310,50,175+i*310,180,EDGE,5) for i in range(4)]
 rr(-20,210,1320,30,6,'6b7690',EDGE,6);[dot(80+i*160,225,8,'c9cde0') for i in range(8)];box(0,470,1280,250,grad(0,470,0,720,'8d97ad','5f6880'));line(0,470,1280,470,EDGE,7)
 for i in range(14):poly([(i*100,470),(i*100+50,470),(i*100+20,500),(i*100-30,500)],gold)
def cake(x,y,s):
 go(x,y,max(.001,s));ell(0,60,170,28,'dfe3ee',EDGE,6);rr(-130,-50,260,110,16,'fff0d6',EDGE,7);rr(-134,-66,268,46,20,cherry,EDGE,7);[ell(-108+j*54,-22,24,18,cherry) for j in range(5)];rr(-130,10,260,16,4,'ffb3c4');[(dot(-90+j*60,-78,17,'e81e3c',EDGE,5)) for j in range(4)];end()
def picado(y=20):
 line(0,y,1280,y,EDGE,4)
 for i in range(13):
  x=i*102+4;w=8*sin(3*T+i);path([(x,y),(x+88,y),(x+88+w,y+66),(x+66+w,y+80),(x+44+w,y+66),(x+22+w,y+80),(x+w,y+66),(x,y)],[cherry,'2fb86a','ff8a1e','a04fd0','2f8fe0'][i%5],EDGE,3);dot(x+44+w*.5,y+32,13,'ffffffaa');[dot(x+20+j*48+w*.5,y+20,6,'ffffffaa') for j in range(2)]
def almacen(x,y,s,name,k,sz=74):
 go(x,y,max(.001,s));rr(-300,-300,600,300,8,'e6e9f4',EDGE,9);rr(-318,-330,636,130,10,W,EDGE,8);box(-310,-222,620,18,k);label(0,-268,name,sz,k);rr(-110,-150,220,150,6,'9be4ff',EDGE,7);line(0,-150,0,0,EDGE,6);[rr(sg*210-52,-150,104,80,5,'9be4ff',EDGE,5) for sg in(-1,1)];end()
def n_cfo(t):
 bg(office2);rr(700,70,500,330,12,W,EDGE,9);[line(740,360-j*70,1160,360-j*70,'dfe3ee',4) for j in range(4)]
 q=[(750+i*40,330-i*4-12*sin(i*1.7)) for i in range(int(2+8*m(12.4,14)))];path(q,None,EDGE,16);path(q,None,sea,9)
 who('buyer',330,290+4*sin(4*t),140,'point' if t<14.4 else 'ask',.5,'talk' if t<14.4 else 'smug',.04*sin(4*t));desk(560)
 plate(330,650,'DIRECTOR FINANCIERO',42,W,None,pop(12.5))
 if t>14.5:go(940,250,pop(14.6),-.03);rr(-270,-110,540,200,34,'fffdf2',EDGE,8);path([(-250,40),(-330,110),(-180,86)],'fffdf2',EDGE,7);label(0,-44,'«ESTAMOS',56,purple);label(0,30,'DISPUESTOS…»',56,cherry);end()
def n_fans(t):
 bg(city);almacen(640,560,1.05*pop(33.75,.4),'COSTCO','c02038',96);picado(14)
 [who(n,120+j*172,505-20*abs(sin(8*t+j*1.4)),52,'ask',.1,'win',.07*sin(7*t+j),flip=j>3) for j,n in enumerate(['mia','worker','acct','star','ana','acct2','mia'])]
 plate(640,160,'EN MÉXICO',60,W,None,pop(34.3),-.03)
def n_compra(t):
 store();x=720-46*(t-36.4);wk('mia',x-330,300,96,9);cart(x,640,1.25)
 k=t>37.0;roast(x-60,478,.66*pop(36.7),0,False)
 if k:roast(x+120,470,.6*pop(37.05),0,False)
 if t>37.7:cake(x+30,370,.82*pop(37.8))
 plate(1010,120,'POLLOS',58,gold,None,pop(36.8),-.03)
 if t>37.7:plate(1010,228,'Y PASTELES',58,'ffb3c4',None,pop(37.9),-.03)
def n_reventa(t):
 solid('5a2aa8','d0468f');go(480,372,1.36,-.05);phone(0,0,1);label(0,-168,'MERCADO EN LÍNEA',18,purple);rr(-92,-146,184,150,10,'ffe9b8',EDGE,5);roast(0,-64,.42,0,False);label(0,34,'SE VENDE POLLO',20,purple);label(0,82,'$ $ $',48,'0b8a5a');rr(-76,120,152,48,12,sea,EDGE,5);label(0,144,'COMPRAR',24,W);end();end()
 for i in range(8):
  u=(t*.5+i/8)%1;go(730+(i%3)*44+30*sin(3*t+i),640-560*u,.75*(1-.4*u));path([(0,26),(-50,-10,-34,-44,0,-18),(34,-44,50,-10,0,26)],'ff304f',EDGE,5);end()
 who('ana',1010,340,126,'point',.4,'win',.05*sin(5*t),flip=True);plate(1000,84,'REVENTA EN REDES',44,W,None,pop(39.4))
def pinx(x,y,s):
 go(x,y,max(.001,s));path([(0,60),(-46,0,-46,-16),(-46,-66,46,-66,46,-16),(46,0,0,60)],cherry,EDGE,8);dot(0,-16,17,W);end()
def n_pais(t):
 solid('1b7f63','25b487');globe(640,320,220*pop(63.8));pinx(640,250-14*abs(sin(7*t)),1.3*pop(64.0));plate(640,634,'SU PAÍS',72,W,None,pop(63.95))
def n_dolares(t):
 solid('0b1440','23318a');[dot((i*211)%1280,(i*97)%720,2,'ffffffaa') for i in range(50)];globe(640,340,210)
 if t<86.4:[coin(640+430*cos(q),340+215*sin(q),62*pop(85.0+.08*j),'$') for j in range(8) for q in(j*pi/4+.5*(t-85),)]
 else:
  for i,(x,y) in enumerate([(500,250),(700,210),(800,330),(610,390),(520,430),(730,460),(640,300)]):pinx(x,y,.55*pop(86.5+i*.12))
 plate(640,640,'TODO EN DÓLARES' if t<86.4 else 'PARA COMPARAR DESDE CUALQUIER PAÍS',58 if t<86.4 else 42,gold if t<86.4 else W,None,pop(85.2 if t<86.4 else 86.5))
def n_quincena(t):
 solid('2b5a80','8fb8d0');[rr(sg*430+640-40,360,80,400,6,'8a5028',EDGE,8) for sg in(-1,1)]
 u=m(221.5,224.3);x=430+350*u;y=360+60*sin(pi*u);path([(210,360),(x,y+4),(1070,360)],None,EDGE,16);path([(210,360),(x,y+4),(1070,360)],None,'e0b85a',9)
 who('acct2',x,y-262,52,'ask',.3,'shock',.14*sin(8*t),step=.5*sin(9*t))
 cal(205,200,.84*pop(222.6),'QUINCENA','15');cal(1075,200,.84*pop(223.6),'QUINCENA','30');plate(640,640,'DE QUINCENA A QUINCENA',50,W,None,pop(222.8))
def n_cincomil(t):
 bg(lot,5);truck(860,650,1.25,0,'james','win');punch(330,250,'5,000',170,gold,-.04,pop(336.4));plate(330,400,'TACOS AL MES',46,W,None,pop(336.8))
 for i in range(6):u=(t*.8+i/6)%1;taco(520-440*u,640-110*sin(pi*u),.34*min(1,5*u,5*(1-u))+.001,t*2+i)
def n_ganancia(t):
 rays(640,340,'0b6b45','15a066',.12*t);who('james',330,300,142,'ask',.35,'win',.06*sin(6*t));bag(900,520,1.35*pop(348.0),'38b86a');punch(860,170,'$2,400',150,gold,-.03,pop(348.0));plate(860,650,'ANTES DE IMPUESTOS',44,W,None,pop(348.7))
def n_fabrica(t):
 skyday();box(0,540,1280,180,'9a9aa8');line(0,540,1280,540,EDGE,6)
 for i in range(2):
  x=760+i*110;rr(x,120,60,200,6,'b5532f',EDGE,7)
  for j in range(4):u=(t*.5+j/4+i*.1)%1;dot(x+30+60*u,100-130*u,16+34*u,'eef1f8%02x'%int(200*(1-u)))
 for j in range(4):path([(520+j*170,540),(520+j*170,330),(690+j*170,250),(690+j*170,540),(520+j*170,540)],'d8dfec',EDGE,8)
 box(524,400,672,136,'b9c4d8');rr(700,350,320,84,8,W,EDGE,7);label(860,392,'FÁBRICA',56,nav);rr(790,450,140,90,4,'5a6480',EDGE,6)
 u=m(360.7,362.3);truck(-260+640*u,660,.95,t*9*(1-u),'james','win')
 if t>362.3:plate(330,130,'LO CONTRATÓ',56,gold,None,pop(362.5),-.03);who('worker',1130,440,62,'ask',.4,'win',flip=True)
def n_prov(t):
 rays(640,300,'c9621a','ff9d2e',.08*t)
 for j,n in enumerate(['mia','worker','acct2','ana','buyer']):
  x=150+j*245;who(n,x,300+14*max(0,sin(6*t+j*.7)),92,'think' if j%2 else 'hip',.1,'talk' if j%2 else 'smug',.03*sin(5*t+j));rr(x-76,560,152,100,6,'d9a066',EDGE,7);line(x,560,x,660,'f2d6a8',18)
 plate(640,84,'CUALQUIER PROVEEDOR LO CONOCE',46,W,None,pop(369.1))
def n_medida(t):
 rays(640,360,'0a7f86','10b3a0',.09*t);cast('star');boy(220,350,120,'think',.5,'talk')
 for j,(w,k,h) in enumerate([('VENTAS',gold,150),('CLIENTES','8d6bff',110),('GANANCIA',sea,90)]):
  go(520+j*250,330,pop(423.0+j*.35),.03*sin(3*t+j));rr(-108,-170,216,300,16,W,EDGE,8);label(0,-130,w,29,purple);[rr(-76+q*54,100-h*(q+1)/3,42,h*(q+1)/3,4,k,EDGE,5) for q in range(3)];end()
 plate(770,580,'¿CUÁL LE IMPORTABA MÁS?',46,W,None,pop(424.2))
def n_tienda(t):
 bg(city);cam(640,370,1+.07*m(458.3,461.8));shop(720,650,2.15,1,'TIENDA')
 if t>459.9:go(1100,300,pop(460.6),.06*sin(3*t));line(-150,-120,80,-120,EDGE,12);line(-60,-120,-60,-56,EDGE,6);line(60,-120,60,-56,EDGE,6);rr(-110,-60,220,130,8,gold,EDGE,8);label(0,-18,'HOY SÍ',34,purple);label(0,30,'SE FÍA',46,cherry);end()
 u=m(458.6,461.4);wk('mia',480-260*u,410,72,9,.4,'win',True);go(436-260*u,590,.62);path([(-60,-60),(60,-60),(50,70),(-50,70),(-60,-60)],'fff6df',EDGE,8);rr(-34,-120,26,70,6,'d99a4a',EDGE,6);dot(20,-70,24,cherry,EDGE,6);end();end()
 plate(236,110,'VENTA A CRÉDITO',46,W,None,pop(461.1))
def n_cuaderno(t):
 bg(cabin,8);pad(640,370,820,540,'FIADO',-.02,1)
 for j,(n,v) in enumerate([('Doña Lupe','$12'),('Don Beto','$7'),('Rosa','$15'),('Toño','$20'),('La vecina','$9')]):pl(820,540,j+1,n,v,461.9+j*.27,cherry if j%2 else '26386b',46)
 end()
def n_repartidor(t):
 bg(cabin,4);who('ana',250,280,112,'ask' if t>465 else 'hip',.4,'shock' if t>464.6 else 'talk',.05*sin(6*t));who('worker',1070,280,112,'point' if t<465.2 else 'hip',.4,'talk',.03*sin(4*t),flip=True);desk(500)
 u=m(464.0,464.5);register(600,470,1.05,u)
 if u>.3:
  go(600,470,1.05);rr(-160,26+16*u,320,32,3,'15142a',EDGE,3);end();w=abs(sin(26*t));go(640+60*sin(3*t),420-120*m(464.4,466)+20*sin(5*t),1.3);ell(-15*w-4,-8,18*w+2,14,'e9dcc0',EDGE,3);ell(15*w+4,-8,18*w+2,14,'e9dcc0',EDGE,3);ell(0,0,5,14,'7a6a52',EDGE,3);end()
 rr(960,500,190,130,6,'d9a066',EDGE,7);line(1055,500,1055,630,'f2d6a8',20)
 if t>464.6:plate(600,90,'CAJA VACÍA',56,cherry,W,pop(464.8))
 if t>465.8:plate(1040,660,'REPARTIDOR',40,W,None,pop(465.9))
def n_diaria(t):
 box(0,0,640,720,grad(0,0,0,720,'5034a4','7951d0'));box(640,0,640,720,grad(0,0,0,720,'ff9d2e','ffc46b'));line(640,0,640,720,EDGE,8);shop(320,560,1.5*pop(471.2),0,'NEGOCIO');house(960,560,1.35*pop(471.7));plate(320,640,'EL NEGOCIO',44,W,None,pop(471.3));plate(960,640,'LA VIDA DIARIA',44,W,None,pop(471.8))
def n_clubes(t):
 bg(city,3);almacen(320,560,.86*pop(577.5,.35),"SAM'S CLUB",'2458d0',74)
 if t>578.6:almacen(960,560,.86*pop(578.7,.35),'PRICESMART','c02038',74)
 mcard(320,610,.62*pop(577.9),-.05+.03*sin(4*t))
 if t>578.6:mcard(960,610,.62*pop(579.0),.05+.03*sin(4*t+1))
 for j,(w,tt) in enumerate([('CENTROAMÉRICA',579.7),('EL CARIBE',580.75),('COLOMBIA',581.6)]):
  if t>tt:plate(960,[48,122,196][j],w,34,[gold,'9ff0c8','ffb3c4'][j],None,pop(tt))
def b7(t,_o=b7):
 _o(t);plate(640,664,'MÉXICO Y SUDAMÉRICA',48,W,None,pop(144.9))
def c29(t,_o=c29):
 _o(t)
 if t>342.6:plate(230,640,'TEMPORADA BAJA',34,W,None,pop(342.8))
