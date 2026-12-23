# ---------- shared props and backgrounds for 2:00 - 8:30 ----------
def goods():aisle(False)
def grocery(b=1):bg(goods,13 if b else 0)
def cabin():
 box(0,0,1280,720,grad(0,0,0,720,'1f8d86','0f5e5c'))
 for i in range(9):line(i*160,0,i*160,460,'0c5250',4)
 rr(720,70,470,260,14,'8d9aa8',EDGE,7);box(738,88,434,224,grad(0,88,0,312,'141b4d','3a3a86'))
 for i in range(16):dot(750+(i*97)%410,100+(i*53)%130,2.5,'fff6c8')
 for i in range(7):box(742+i*62,312-50-(i*37)%60,54,50+(i*37)%60,'2a2a63');box(756+i*62,290-(i*37)%40,10,12,'ffd76a')
 rr(60,90,520,20,5,'c98a4a',EDGE,5);rr(60,230,520,20,5,'c98a4a',EDGE,5)
 for i,k in enumerate(['e8564a','f2b63a','6bbf7a','e8564a','fff3d6','f2b63a']):rr(80+i*82,36,54,54,8,k,EDGE,4);rr(86+i*82,24,42,14,4,'5a5f80',EDGE,3)
 for i in range(5):ell(120+i*100,222,40,10,'dfe3ee',EDGE,3);ell(120+i*100,212,40,10,'dfe3ee',EDGE,3)
 box(0,470,1280,250,grad(0,470,0,720,'d3d8e4','98a1b8'));line(0,470,1280,470,EDGE,7)
def kitchen():
 box(0,0,1280,720,'cfe3ea')
 for i in range(17):
  for j in range(6):rr(i*80,j*80,76,76,4,'e3f1f5')
 rr(120,30,430,130,10,'aab4c4',EDGE,6);poly([(150,160),(520,160),(600,230),(70,230)],'8f9aad')
 rr(760,60,420,18,5,'9aa4b6',EDGE,4)
 for i in range(5):line(800+i*85,78,800+i*85,110,EDGE,5);ell(800+i*85,140,30,34,'6b7488',EDGE,4)
 box(0,470,1280,250,grad(0,470,0,720,'dfe4ee','a4adc0'));line(0,470,1280,470,EDGE,7)
def nightstreet():
 box(0,0,1280,720,grad(0,0,0,520,'0d1238','2a2f74','5a4a9a'));dot(1080,110,46,'fff3c8')
 for i in range(40):dot((i*211)%1280,(i*97)%260,2+(i%3),'fff6d8')
 for i in range(14):
  h=120+((i*83)%170);x=i*98-30;box(x,480-h,92,h+10,['20265c','282e6b','1b2050'][i%3])
  for a in range(3):
   for b in range(int(h/34)):
    if (a*3+b+i)%4==0:box(x+14+a*26,494-h+b*34,14,18,'ffd76a')
 box(0,480,1280,90,'3c3f73');box(0,560,1280,160,'24243f');line(0,560,1280,560,INK,6)
 for j in range(7):line(j*213,648,j*213+110,648,'8d86a8',7)
def raincity():
 box(0,0,1280,720,grad(0,0,0,520,'55657f','8fa1b8'))
 for i in range(14):
  h=130+((i*83)%170);box(i*98-30,480-h,92,h+20,['6b7b95','74849e','63728b'][i%3])
 for x,y in[(140,80),(460,50),(800,90),(1130,60)]:
  for dx,dy,q in [(-80,10,60),(0,-14,84),(84,8,62)]:ell(x+dx,y+dy,q,q*.55,'46536b')
 box(0,470,1280,90,'8894a8');box(0,560,1280,160,'3d4459');line(0,560,1280,560,EDGE,6)
 for i in range(9):ell(i*160+40,620+(i%3)*36,70,10,'ffffff22')
def rain(n=90):
 for i in range(n):
  x=(i*173)%1340;y=((i*97)%760+T*1250+i*31)%800-40;line(x,y,x-9,y+34,'e6f0ffaa',3)
def office2():
 box(0,0,1280,720,grad(0,0,0,480,'fff1d6','ffd9a6'))
 for i in range(4):rr(60+i*310,50,230,230,8,'9fdcff',EDGE,6);line(175+i*310,50,175+i*310,280,W,7);ell(120+i*310,290,60,34,'5ab46a',EDGE,4)
 for i in range(5):line(130+i*255,0,130+i*255,40,EDGE,5);path([(100+i*255,70),(160+i*255,70),(148+i*255,38),(112+i*255,38),(100+i*255,70)],gold,EDGE,4)
 box(0,470,1280,250,grad(0,470,0,720,'c98a52','9a5f34'));line(0,470,1280,470,EDGE,6)
def cafe():
 box(0,0,1280,720,grad(0,0,0,480,'2f6b52','1f4c3a'))
 for y in (120,250):
  rr(60,y,1160,18,5,'b9793f',EDGE,5)
  for i in range(14):rr(80+i*82,y-58,46,58,6,[W,'f2d6a8','c9583f','7fc0a4'][(i*3+y)%4],EDGE,4)
 rr(860,300,300,190,14,'c9cdd8',EDGE,7);rr(880,318,260,50,8,'8d94a8',EDGE,4)
 for i in range(3):line(930+i*80,368,930+i*80,410,EDGE,9)
 box(0,480,1280,240,grad(0,480,0,720,'d99a5a','a8682f'));line(0,480,1280,480,EDGE,7)
def home():
 box(0,0,1280,720,grad(0,0,0,480,'ffe0b8','f7bf8a'));rr(90,60,250,220,8,'2b3170',EDGE,7);dot(270,120,24,'fff3c8');line(215,60,215,280,W,6)
 rr(900,70,300,400,10,'f4f6fb',EDGE,7);line(900,230,1200,230,EDGE,5);line(930,120,930,190,'8d94a8',10);line(930,270,930,370,'8d94a8',10)
 path([(560,0),(560,90)],None,EDGE,6);path([(470,150),(650,150),(610,88),(510,88),(470,150)],cherry,EDGE,6);glow(560,190,230,'fff0a888')
 box(0,470,1280,250,grad(0,470,0,720,'b8743f','8a5028'));line(0,470,1280,470,EDGE,7)
def ic(n,x,y,s,a=0):
 go(x,y,max(.001,s),a)
 if n=='meat':
  path([(-120,20),(-130,-60,-50,-90,20,-80),(110,-76,140,-10,110,50),(70,100,-20,70,-60,80),(-100,86,-118,60,-120,20)],grad(0,-90,0,90,'e8604a','a82a2a'),EDGE,8);path([(-86,20),(-90,-34,-30,-56,20,-50),(80,-46,96,-6,80,26)],None,'ffd9c8',12);dot(30,10,26,'fff1dc',EDGE,6)
 elif n=='tort':
  for j in range(5):ell(0,56-j*24,130,40,['f6d489','f0c470'][j%2],'8a5a20',6)
  for q,w in[(-50,-46),(20,-34),(60,-50),(-10,-58)]:dot(q,w,7,'c98f3a')
 elif n=='propane':
  rr(-74,-70,148,170,40,W,EDGE,8);rr(-40,-116,80,52,10,'8d94a8',EDGE,7);rr(-66,-10,132,54,4,cherry,None);path([(0,38),(-34,16,-14,-14,0,-34),(4,-14,30,0,0,38)],gold,EDGE,4)
 elif n=='permit':
  rr(-96,-120,192,240,8,'fffbe8',EDGE,8);label(0,-80,'PERMIT',38,purple);[line(-66,-40+j*28,66-(j%2)*30,-40+j*28,'b9b4cc',9) for j in range(4)];dot(40,80,30,cherry,EDGE,5);shine(40,80,20,W)
 elif n=='shield':
  path([(0,-120),(50,-90,100,-88,104,-84),(110,30,60,90,0,124),(-60,90,-110,30,-104,-84),(-100,-88,-50,-90,0,-120)],'2f7bff',EDGE,8);path([(-44,4),(-12,40),(50,-36)],None,W,20)
 elif n=='pump':
  rr(-80,-120,130,240,12,cherry,EDGE,8);rr(-56,-96,82,70,6,'d8f4ff',EDGE,5);path([(50,-60),(96,-50),(96,60),(120,60,120,20,120,-70),(90,-104)],None,EDGE,12);label(-15,40,'GAS',42,W,EDGE,6)
 elif n=='term':
  rr(-70,-120,140,240,18,'3a3f66',EDGE,8);rr(-50,-98,100,66,6,'9ff0c8',EDGE,5)
  for r_ in range(3):
   for q in range(3):rr(-48+q*34,-14+r_*34,28,26,5,W,EDGE,3)
  rr(-46,88,92,60,6,'2f6bff',EDGE,5);box(-46,104,92,12,nav)
 elif n=='pot':
  rr(-110,-40,220,130,22,'9aa4b8',EDGE,8);rr(-126,-58,252,28,8,'c9d0de',EDGE,7);dot(0,-74,14,EDGE);[path([(-50+j*50,-90),(-70+j*50,-114,-30+j*50,-130,-50+j*50,-154)],None,'ffffffcc',9) for j in range(3)]
 elif n=='onion':
  dot(0,10,86,'f7eef8',EDGE,8);dot(0,10,58,None,'c58ac9',7);dot(0,10,32,None,'c58ac9',7);path([(-10,-76),(-20,-120),(0,-96),(20,-124),(12,-76)],'9acb5a',EDGE,5)
 elif n=='cilantro':
  for j in range(-2,3):line(0,110,j*42,-30,'2f8a3a',9);[dot(j*46+dx,-50+dy,26,'4db84a',EDGE,4) for dx,dy in((-16,0),(16,0),(0,-24))]
 elif n=='salsa':
  path([(-110,-20),(110,-20),(90,80,40,100,0,100),(-40,100,-90,80,-110,-20)],'5a5668',EDGE,8);ell(0,-20,110,34,'e0341f',EDGE,7);[dot(q,-22+(j%2)*10,8,'ffb84a') for j,q in enumerate((-60,-20,24,66))]
 elif n=='plate':ell(0,20,140,56,W,EDGE,8);ell(0,14,96,34,'e6e9f4','b8bdd2',5)
 elif n=='napkin':path([(-96,-70),(96,-90),(110,80),(-80,96),(-96,-70)],W,EDGE,8);line(-86,10,104,-6,'c9cde0',6);line(6,-80,14,88,'c9cde0',6)
 elif n=='truck':truck(-10,120,.62)
 elif n=='helper':end();who('acct2',x,y-60*s,70*s,'ask',.2,'win');go(x,y)
 end()
def pad(x,y,w,h,title=None,a=-.025,s=1):
 go(x,y,max(.001,s),a);rr(-w/2+10,-h/2+14,w,h,14,'1a103c55');rr(-w/2,-h/2,w,h,14,'fffdf2',EDGE,7)
 for j in range(int((h-110)/70)+1):line(-w/2+22,-h/2+110+j*70,w/2-22,-h/2+110+j*70,'a9cbe8',3)
 line(-w/2+70,-h/2+30,-w/2+70,h/2-10,'f0a0a0',3)
 for j in range(int(w/62)):dot(-w/2+40+j*62,-h/2+22,8,EDGE);path([(-w/2+40+j*62,-h/2+22),(-w/2+24+j*62,-h/2-26,-w/2+46+j*62,-h/2-32,-w/2+46+j*62,-h/2+6)],None,'8a8f9f',6)
 if title:tl(-w/2+88,-h/2+84,title,40,purple)
def tl(x,y,s,size,f):
 c.select_font_face('DejaVu Sans',0,1);c.set_font_size(size);c.move_to(x,y);c.text_path(s);finish(f,None,1)
def tr_(x,y,s,size,f):
 c.select_font_face('DejaVu Sans',0,1);c.set_font_size(size);ex=c.text_extents(s);c.move_to(x-ex.x_advance,y);c.text_path(s);finish(f,None,1)
def pl(w,h,row,txt,val,t0,col='26386b',size=38):
 if T<t0:return
 y=-h/2+94+row*70;n=int(len(txt)*min(1,(T-t0)/.4))+1;tl(-w/2+88,y,txt[:n],size,col)
 if val and T>t0+.25:tr_(w/2-30,y,val,size,col)
def cal(x,y,s,a_,b_,sz=104):
 go(x,y,max(.001,s),-.06);rr(-169,-93,338,204,16,'1c1446',EDGE,5);rr(-169,-107,338,207,14,W,EDGE,6);rr(-169,-109,338,61,11,cherry,EDGE,5)
 for dx in [-97,97]:rr(dx-12,-132,24,54,10,nav,EDGE,4)
 label(0,-78,a_,34,W);label(0,24,b_,sz,purple);end()
def coin(x,y,r_,txt='$',f=gold,a=0):
 go(x,y,max(.001,r_/100),a);dot(6,8,100,'1a103c44');dot(0,0,100,f,EDGE,9);dot(0,0,78,None,'ffffff88',6);label(0,2,txt,92 if len(txt)<2 else 60,purple if f==gold else W);end()
def bag(x,y,s,f='38b86a',txt='$'):
 go(x,y,max(.001,s));path([(-34,-150),(34,-150),(22,-112),(118,-60,92,20),(80,64,0,64),(-80,64,-92,20),(-118,-60,-22,-112),(-34,-150)],f,EDGE,8);line(-26,-112,26,-112,EDGE,9);label(0,-18,txt,74 if len(txt)<3 else 36,W,EDGE,8);end()
def bars(x,y,w,h,f,txt,t0,tc=W,s=48):
 u=pop(t0,.4);rr(x-w/2,y-h*u,w,max(1,h*u),8,f,EDGE,7);label(x,y+38,txt,s*.62,tc,EDGE,6)
def envl(x,y,s,a=0,txt='$',f='fff8e6'):
 go(x,y,max(.001,s),a);rr(-110,-70,220,140,8,f,EDGE,7);path([(-106,-64),(0,20),(106,-64)],None,EDGE,6);dot(0,26,30,cherry,EDGE,5);label(0,27,txt,34,W);end()
def phone(x,y,s,a=0):
 go(x,y,max(.001,s),a);rr(-120,-230,240,460,34,'2a2840',EDGE,8);rr(-102,-200,204,390,14,'e9fbf2',EDGE,4);dot(0,208,12,'5a5878')
def plane(x,y,s,a=0,col='2f7bff'):
 go(x,y,max(.001,s),a);path([(-300,-20),(-360,-140),(-290,-140),(-200,-40),(-300,-20)],col,EDGE,8);path([(-310,-44),(180,-50),(290,-40,320,0,300,18),(240,52,100,50,-240,40),(-300,30,-330,0,-310,-44)],W,EDGE,8);path([(-30,16),(-170,150),(-90,150),(110,20),(-30,16)],col,EDGE,8);path([(210,-38),(250,-34,280,-14,288,-4),(220,-6),(210,-38)],'9fdcff',EDGE,5)
 for j in range(9):rr(-240+j*48,-26,24,26,8,'9fdcff',EDGE,4)
 end()
def house(x,y,s):
 go(x,y,s);rr(-150,-180,300,180,6,'ffe6bf',EDGE,8);path([(-190,-170),(0,-320),(190,-170),(-190,-170)],cherry,EDGE,8);rr(-34,-100,68,100,5,'7a4526',EDGE,6)
 for dx in(-98,98):rr(dx-32,-130,64,60,4,'fff1a0',EDGE,5)
 end()
def cup(x,y,s,fill=1,lid=1):
 go(x,y,max(.001,s));path([(-80,-110),(80,-110),(58,120),(-58,120),(-80,-110)],W,EDGE,8);path([(-74,-50),(74,-50),(64,50),(-64,50),(-74,-50)],'2f9a6a',EDGE,5);shine(0,0,32,W)
 if lid:rr(-94,-140,188,34,10,'5a3a24',EDGE,7)
 end()
def globe(x,y,r_):
 go(x,y,r_/100);dot(0,0,100,grad(-60,-80,60,90,'5ac8ff','1b6fd0'),EDGE,6)
 c.save();c.arc(0,0,98,0,2*pi);c.clip();q=(T*24)%260
 for k in(-1,0,1):
  for dx,dy,w,h in[(-60,-30,40,30),(-40,26,22,36),(40,-36,52,28),(54,20,30,26),(110,-10,30,40)]:ell(dx-130+q+k*260,dy,w,h,'5fc26a','2f8a4a',2)
 c.restore();dot(0,0,100,None,EDGE,6);path([(-70,-50),(-50,-80,-20,-88)],None,'ffffffaa',9);end()
def flame(x,y,s,i=0):
 w=sin(T*17+i)*10;path([(x-50*s,y),(x-70*s,y-70*s,x-20*s+w,y-90*s,x+w,y-170*s),(x+30*s,y-110*s,x+76*s,y-60*s,x+50*s,y),(x-50*s,y)],'ff7a1f',EDGE,5);path([(x-26*s,y),(x-34*s,y-40*s,x-8*s,y-60*s,x+w*.6,y-100*s),(x+18*s,y-60*s,x+36*s,y-30*s,x+26*s,y),(x-26*s,y)],'ffe14d',None)
def scale2(x,y,s,tilt,fl,fr):
 go(x,y,s);rr(-14,-300,28,300,5,'b98a3a',EDGE,7);path([(-100,0),(100,0),(60,-34),(-60,-34),(-100,0)],'b98a3a',EDGE,7)
 for sg,fn in((-1,fl),(1,fr)):
  px=sg*300*cos(tilt);py=-300+sg*300*sin(tilt);line(px,py,px-100,py+150,EDGE,5);line(px,py,px+100,py+150,EDGE,5)
  go(px,py+146);fn();end();path([(px-130,py+146),(px+130,py+146),(px+90,py+196,px-90,py+196,px-130,py+146)],gold,EDGE,7)
 go(0,-300,1,tilt);rr(-310,-12,620,24,10,'e0b85a',EDGE,7);end();dot(0,-300,24,gold,EDGE,7);end()
def solid(a_,b_,h=720):box(0,0,1280,720,grad(0,0,0,h,a_,b_))
def cost(t,t0,name,txt,a_,b_,l0,l1):
 rays(560,360,a_,b_,.12*t);k=pop(t0,.28);ic(name,540,330+7*sin(6*t),1.75*k,.05*sin(5*t))
 plate(540,620,txt,62,W,None,pop(t0+.05))
 u=ease((t-t0-.1)/.35);v=l0+(l1-l0)*u;rr(1080,90,110,540,14,'1a103c88',W,6);rr(1090,620-520*v,90,max(2,520*v),8,sea if v>.45 else gold,EDGE,5);label(1135,56,'$',56,W,EDGE,8)
 for j in range(4):
  q=(t-t0-.1-j*.07)/.5
  if 0<q<1:bill(1135-420*q,620-520*l0+j*24-160*sin(pi*q),.7*(1-.4*q),q*4)
SFX=[]
def seq(txt):
 for ln in txt.strip().split('\n'):
  p=ln.split()
  if p:SFX.append((float(p[0]),p[1],float(p[2]) if len(p)>2 else .2,float(p[3]) if len(p)>3 else 0,float(p[4]) if len(p)>4 else None))
