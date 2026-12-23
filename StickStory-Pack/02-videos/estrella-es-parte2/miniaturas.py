# 2 miniaturas del video ES (1280x720 logico). python3 miniaturas.py carpeta
import sys,re,escena
from PIL import Image
src=open('base1.py').read();i=src.index('def cara_estrella');f=src[i:src.index('def dibujo_estrella')]
def r(a,b):
    global f
    assert f.count(a)==1,a;f=f.replace(a,b)
# gesto de asombro mas exagerado, solo para miniatura
r("ell(0,2,14,27*h,UV);dot(-4,-7,4,W);dot(4,10,2.1,W)","ell(0,6,25,34,W,UV,6);dot(1,8,14,UV);dot(-4,2,5,W)")
r("path([(-20,-4*lado),(0,-13,20,4*lado)],None,UV,7)","path([(-22,-12-6*lado),(0,-26,22,-12+6*lado)],None,UV,9)")
r("ell(2,3,10,11+6*voz,UV);ell(3,9,5,3,'ee779c')","ell(0,14,24,28,UV,UV,3);ell(0,30,14,9,'ee779c')")
G=vars(escena);exec(f,G)
exec('''
def txt(x,y,s,size,col=W,al=.5,sp=0,k='14061f',w=.2,a=0):
 c.save();c.translate(x,y);c.rotate(a);c.select_font_face('Anton',0,0);c.set_font_size(size);e=c.text_extents(s);x0=-al*e.width-e.x_bearing
 for dx,dy,q,ww in((0,size*.05,k,w),(0,0,k,w),(0,0,col,0)):
  c.move_to(x0+dx,dy);c.text_path(s);ink(q)
  if ww:c.set_line_width(size*ww);c.set_line_join(1);c.stroke_preserve()
  c.fill()
 c.restore();return e.width
def wtxt(s,size):
 c.select_font_face('Anton',0,0);c.set_font_size(size);return c.text_extents(s).x_advance
def linea2(cx,y,p,size,a=0):
 L=[wtxt(q,size) for q,_ in p];tot=sum(L);x=cx-tot/2
 for (q,k),l in zip(p,L):txt(x,y,q,size,k,0);x+=l
def halo(x,y,r_,col):
 g=cairo.RadialGradient(x,y,r_*.15,x,y,r_);g.add_color_stop_rgba(0,*color(col+'ff'));g.add_color_stop_rgba(1,*color(col+'00'));box(x-r_,y-r_,2*r_,2*r_,g)
def fajo(x,y,s,n):
 for j in range(n):
  go(x+[0,7,-6,4,-3][j%5]*s,y-j*37*s,s);rr(-150,-30,300,60,8,'1f9a5f',EDGE,8);rr(-150,-44,300,52,10,'35c885',EDGE,8);rr(-34,-46,68,86,4,'fff1b8',EDGE,6);end()
 go(x,y-(n-1)*37*s-52*s,s);path([(-150,14),(-116,-44),(116,-44),(150,14),(-150,14)],'35c885',EDGE,8);ell(0,-15,34,20,'a4fca3',EDGE,5);label(0,-15,'$',34,'0b684b');end()
def mini1():
 box(0,0,1280,720,'ffc81e');go(640,430)
 for i in range(20):go(0,0,1,pi*i/10);poly([(0,0),(-95,1300),(95,1300)],'ffd84a');end()
 end();halo(640,430,520,'fff3b0');box(0,640,1280,80,'e79a10',EDGE,9)
 fajo(225,628,1.12,8);fajo(1096,628,.8,2)
 go(225,500);rr(-196,-50,392,104,16,W,EDGE,9);end();txt(225,527,'ENTRA $7,500',62,'0b8a4c',.5,w=0,k='ffffff')
 go(1078,446);rr(-184,-50,368,104,16,cherry,EDGE,9);end();txt(1078,473,'QUEDA $2,400',60,W,.5,w=0,k='a00020')
 who('david',640,402,166,'ask',.02,'shock',-.03)
def mini2():
 box(0,0,1280,720,grad(0,0,0,720,'06283d','0a5a66'));poly([(700,-20),(1010,-20),(1290,720),(470,720)],'ffffff16');poly([(780,-20),(940,-20),(1160,720),(590,720)],'ffffff20')
 halo(870,430,430,'ffb52e');box(0,622,1280,98,'0a2233',EDGE,9)
 roast(888,452,1.85)
 tag(900,560,1.32,'$4.99',-.05)
 who('david',262,392,176,'point',.42,'smug',.03)
''',G)
o=sys.argv[1]
for n,fn in((1,'mini1'),(2,'mini2')):
    S=G['cairo'].ImageSurface(0,2560,1440);G['T']=G['TE']=.9;G['setup'](S);G['c'].scale(2,2);G['cast']('star');G[fn]()
    if n==1:G['linea2'](640,163,[('¿Y LO ','ffffff'),('DEMÁS?','ff3b55')],128)
    else:G['linea2'](640,160,[('¿MAL ','ffffff'),('NEGOCIO?','ffd829')],152)
    S.flush();im=Image.frombuffer('RGB',(2560,1440),S.get_data(),'raw','BGRX',0,1).resize((1920,1080),Image.LANCZOS);im.save(f'{o}/miniatura_20min_ES_{n}.png')
