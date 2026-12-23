import os,sys,math,cairo,random,wave
from math import *
from functools import lru_cache
from PIL import Image,ImageFilter
import numpy as np
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
K='260974'; W='fffefd'; L='d9d6ec'; D='aca6ce'; B='0756fb'; N='153786'; C='00bfff'; R='fc2d18'; A='b81912'; G='148f4b'; P='22203a'
def color(h):
 if type(h)==str:
  a=tuple(int(h[i:i+2],16)/255 for i in range(0,len(h),2))
  return (*a,1) if len(a)==3 else a
 return h
def grad(x,y,u,v,*hs):
 g=cairo.LinearGradient(x,y,u,v)
 for i,h in enumerate(hs):g.add_color_stop_rgba(i/(len(hs)-1),*color(h))
 return g
def setup(s):
 global c
 c=cairo.Context(s);c.set_line_cap(1);c.set_line_join(1)
def go(x=0,y=0,s=1,a=0,h=None):
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,h if h!=None else s)
def end():c.restore()
def ink(f):
 if type(f)==str:c.set_source_rgba(*color(f))
 else:c.set_source(f)
def finish(f,k,w):
 if f:ink(f);c.fill_preserve()
 if k:ink(k);c.set_line_width(w);c.stroke()
 else:c.new_path()
def box(x,y,w,h,f,k=None,b=3):
 c.rectangle(x,y,w,h);finish(f,k,b)
def ell(x,y,r,h,f,k=None,w=3):
 if h<.01 or r<.01:return
 go(x,y,r,0,h);c.arc(0,0,1,0,2*pi);end();finish(f,k,w)
def dot(x,y,r,f,k=None,w=3):ell(x,y,r,r,f,k,w)
def path(q,f=None,k=K,w=3):
 c.move_to(*q[0])
 for p in q[1:]:
  if len(p)==2:c.line_to(*p)
  elif len(p)==4:
   a,b=c.get_current_point();x,y,u,v=p;c.curve_to((a+2*x)/3,(b+2*y)/3,(u+2*x)/3,(v+2*y)/3,u,v)
  else:c.curve_to(*p)
 if f:c.close_path()
 finish(f,k,w)
def line(x,y,u,v,col=K,w=3):path([(x,y),(u,v)],None,col,w)
def tube(pts,w,f,k=K,b=3):
 if k:path(pts,None,k,w+b*2)
 path(pts,None,f,w)
def label(x,y,s,size,f,k=None,b=2,font='DejaVu Sans'):
 c.select_font_face(font,0,1);c.set_font_size(size)
 ex=c.text_extents(s);c.move_to(x-ex.x_bearing-ex.width/2,y-ex.y_bearing-ex.height/2);c.text_path(s)
 if k:ink(k);c.set_line_width(b);c.stroke_preserve()
 finish(f,None,1)
def clamp(x):return min(1,max(0,x))
def ease(x):
 x=clamp(x);return x*x*(3-2*x)
def ramp(t,a,b):return ease((t-a)/(b-a))
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
UV='380653'; EDGE='240431'; INK='17071f'; SCARLET='ff123b'; CRIMSON='c30636'; PALE='d7bcff'; COAL='302933'
def pelo(vista,espalda,viento):
 # Silueta en coordenadas de la ilustración original
 go(-10*vista,0,1,.021*viento,1+.028*viento)
 c.scale(1/2.30,1/2.30);c.translate(-500,-352)
 corona=[(265,357),(246,358,234,368,211,381),(217,356,224,338,241,323),(215,315,187,291,179,259),(217,282,252,259,265,251),(230,242,220,211,219,189),(239,213,286,219,317,196),(275,181,261,142,265,98),(327,183,368,40,509,86),(487,65,467,49,440,46),(511,20,571,60,602,116),(622,77,604,50,599,37),(645,52,661,101,642,136),(695,107,735,129,744,171),(699,150,671,179,671,179),(750,165,744,257,801,261),(783,281,751,283,749,283),(777,311,773,335,769,358),(750,330,742,336,742,336),(751,365,741,391,722,403)]
 if espalda:
  borde=[(712,421,693,437,672,455),(665,435),(631,486),(625,451),(568,505),(559,472),(500,524),(468,475),(432,506),(409,464),(370,488),(364,450),(332,468),(299,412),(285,433),(265,357)]
 elif vista>.62:
  borde=[(716,338,689,300,676,277),(657,319),(617,242),(595,311,527,373,500,382),(516,343),(471,392,407,432,371,432),(402,396),(362,421,324,429,295,425),(310,396),(266,412),(265,357)]
 else:
  borde=[(726,363,712,349,712,349),(682,371),(697,340,677,313,677,304),(653,330),(653,286,652,224,573,216),(530,226,536,265,526,278),(509,254,513,225,513,225),(491,238,474,277,466,311),(446,293,431,265,438,232),(397,268),(401,235),(357,247,312,276,307,339),(286,312,300,290,300,290),(272,311,272,337,265,357)]
 path(corona+borde,grad(502,68,518,422,'28232d','17111c','100918'),INK,10)
 path([(238,221),(365,301,347,78,533,113),(475,115,453,148,453,148),(522,109,568,155,568,155),(405,115,373,319,238,221)],'38323c',None)
 path([(318,210),(371,167,431,118,477,143),(452,139,436,159,436,159),(489,148,504,168,504,168),(420,152,411,181,375,191),(405,168),(368,177,342,205,318,210)],'635967',None)
 path([(492,50),(524,55,569,86,583,126),(578,94,559,60,492,50)],'47414b',None)
 path([(606,171),(680,153,699,232,734,258),(699,247,692,225,670,222),(682,243,681,262,681,262),(659,220,641,212,614,204),(632,207,637,217,637,217),(631,192,623,184,606,171)],'4a424d',None)
 path([(242,291),(328,289,318,252,355,244),(321,259,311,307,242,291)],'29212c',None)
 if espalda:
  path([(287,340),(395,406,576,365,657,248),(610,364,501,414,437,397),(478,369),(362,399,287,340)],'302833',None)
 end()
def cara_estrella(vista,gesto,voz,giro,parpado,espalda,viento,tiempo):
 go(0,0,1,giro)
 dot(0,0,100,'fffeff')
 path([(-99,-8),(-89,94,53,135,98,16),(88,80,42,104,-8,100),(-72,94,-105,36,-99,-8)],'d7b9fd',None)
 dot(0,0,100,None,UV,4.5)
 pelo(vista,espalda,viento)
 if espalda:end();return
 perfil=vista>.62
 enojo=gesto=='angry';alegre=gesto=='win';asombro=gesto=='shock';duda=gesto=='talk'
 go(vista*(69 if perfil else 61),0,.76 if perfil else 1-.22*abs(vista),0,1)
 for lado in ([1] if perfil else [-1,1]):
  go(6 if perfil else 34*lado,8-lado*3.2)
  if alegre:
   path([(-18,3),(-10,-16,11,-15,18,3)],None,UV,6)
   path([(-19,-27),(0,-35,17,-27)],None,UV,7)
  else:
   h=max(.07,1-parpado)
   if asombro:
    ell(0,2,14,27*h,UV);dot(-4,-7,4,W);dot(4,10,2.1,W)
   else:ell(0,2,11,20*h,grad(0,-17,0,23,'33074d','480863'))
   go(0,-28+sin(tiempo*7)*1.5)
   if enojo:line(-21,7*lado,20,-7*lado,UV,8)
   elif duda or asombro:
    path([(-20,-4*lado),(0,-13,20,4*lado)],None,UV,7)
   elif lado==1:
    path([(-25,11),(1,-17,13,-18,24,-1),(16,-6,9,-12,-25,17)],UV,UV,3)
   else:
    path([(-34,1),(-32,-6,-29,-5,-25,-4),(14,10),(15,16),(-34,5)],UV,UV,1.4)
   end()
  end()
 go(4 if perfil else 5,47,.65 if perfil else .94)
 if alegre:
  path([(-29,-10),(0,1,29,-10),(20,34,-16,38,-29,-10)],UV,UV,3)
  path([(-23,-6),(0,2,23,-6),(19,1),(3,8,-19,1)],W,None)
  path([(-11,16),(1,7,13,14),(8,22,-5,23,-11,16)],'f76b90',None)
 elif asombro:
  ell(2,3,10,11+6*voz,UV);ell(3,9,5,3,'ee779c')
 elif voz>.105:
  w=12+14*voz;h=5+24*voz
  path([(-w,-2),(3,2,w,-9),(w-1,h,-w+4,h,-w,-2)],UV,UV,2)
  ell(1,h*.53,w*.43,h*.13,'f78899')
 elif enojo or duda:path([(-12,4),(0,-1,12,5)],None,UV,4)
 else:
  path([(-14,10),(4,10,24,0,31,-14)],None,UV,4.2)
  path([(24,-16),(33,-18,36,-9)],None,UV,3.8)
 end();end();end()
def dibujo_estrella(x,y,r):
 pts=[]
 for j in range(10):
  a=j*pi/5-pi/2;k=r*(.48 if j%2 else 1)
  pts.append((x+k*cos(a),y+k*sin(a)))
 path(pts,'ff153d','ff153d',1.2)
def camiseta(dx,lateral,espalda,balanceo):
 go(0,0,1,.185 if lateral else balanceo,.995)
 tube([(0,74),(0,125)],39,W,UV,4)
 go(0,0,.86 if lateral else 1,0,1)
 path([(-68,246),(-50,209,-62,181,-61,132),(-62,103,-34,106,-24,106),(24,106),(63,104,64,124,63,151),(59,189,56,208,72,236),(82,267,53,253,28,255),(-19,262,-42,245,-68,254)],grad(-56,128,55,254,'231e28','362f39','251e29'),EDGE,4)
 path([(-62,239),(-54,214,-32,226,9,193),(-7,218,-34,222,-62,239)],'17101f',None)
 path([(35,227),(56,207,53,192),(49,217,66,236),(47,219,35,227)],'1b131f',None)
 if not espalda:
  go(30 if lateral else 0,0)
  path([(-29,106),(-27,126,26,130,29,106),(17,103),(8,113,-17,110,-17,103)],'15101a',INK,2.5)
  if not lateral:dibujo_estrella(20,144,14.8)
  else:
   go(22,135,.53,0,1);dibujo_estrella(0,0,14);end()
  end()
 end();end()
def puno(x,y,s,ang,abierto):
 go(x,y,s,ang,1)
 if abierto:
  for j in [-1,0,1]:tube([(10*j,0),(22*j,-32+8*abs(j))],11,W,UV,3.7)
  ell(0,2,20,18,W,UV,3.5)
  tube([(-10,6),(-25,-6)],11,W,UV,3.5)
  ell(0,-3,18,13,W)
 else:
  path([(-17,10),(-22,5,-25,-13,-17,-18),(-11,-24,-5,-22,-1,-20),(4,-25,12,-21,13,-18),(25,-18,25,5,15,11),(8,19,-12,18,-17,10)],W,UV,3.4)
  path([(-21,-1),(-7,-14,4,-5,-2,2),(-8,7,-12,5)],None,UV,2.6)
  path([(1,-20),(7,-17,7,-11)],None,UV,2)
  path([(13,-18),(17,-14,16,-9)],None,UV,2)
 end()
def pulsera(x,y,ang):
 go(x,y,1,ang)
 box(-8,-18,16,36,'29202e',EDGE,3)
 box(-12,-11,23,23,'221b28',EDGE,3)
 box(-8,-7,15,15,grad(-9,-9,7,7,'665e6e','2d2532'),INK,1.8)
 line(-5,-3,2,-3,'bcb4ca',1.4)
 end()
def brazo(a,b,d,s,ang,abierto,reloj):
 # El contorno del codo es continuo. La muñeca sigue al antebrazo.
 dx,dy=d[0]-b[0],d[1]-b[1]
 theta=atan2(dy,dx)
 u=(b[0]-.18*(b[0]-a[0]),b[1]-.18*(b[1]-a[1]))
 v=(b[0]+.18*dx,b[1]+.18*dy)
 pts=[a,u,(*b,*v),d]
 tube(pts,26,PALE,UV,3.6)
 tube([(x,y-2) for x,y in (a,u)]+[(b[0],b[1]-2,v[0],v[1]-2),(d[0],d[1]-2)],21,W,None)
 x,y=a;u,v=b
 go(x,y,1,atan2(v-y,u-x))
 ln=min(hypot(u-x,v-y)*.78,62)
 path([(-14,-18),(4,-25,ln-14,-25,ln,-28),(ln+6,-16,ln+5,20,ln,28),(ln-17,24,-2,24,-14,16),(-21,11,-21,-11,-14,-18)],grad(0,-22,3,25,'261f2d','332d36','241d29'),EDGE,3.6)
 path([(ln,-26),(ln-6,-2,ln,25)],None,INK,2.6)
 path([(9,-20),(ln-12,-16,ln-2,-9),(ln-3,-21)],'1b1324',None)
 end()
 if dx*s<0 and dy<0:
  tube([b,d],26,PALE,UV,3.6)
  tube([(b[0],b[1]-2),(d[0],d[1]-2)],21,W,None)
 if reloj:pulsera(d[0]-31*cos(theta),d[1]-31*sin(theta),theta)
 if abierto=='index':
  go(*d,1,theta)
  path([(-13,-13),(-9,-21,1,-23,9,-18),(36,-18),(47,-18,47,-4,37,-4),(18,-4),(24,2,19,6,16,7),(18,12,14,16,9,16),(4,22,-9,20,-14,12)],W,UV,3.3)
  line(6,5,16,6,UV,2.4);line(5,13,11,15,UV,2.4)
  path([(-10,-8),(-3,-18,13,-8,5,-3),(-1,0,-3,2)],None,UV,2.5)
  end()
 else:puno(*d,s,theta+pi/2+ang,abierto)
def tenis(p,s,a,lateral):
 go(*p,s,a,1)
 sc=1 if lateral else .87
 go(0,0,sc,0,1)
 path([(-22,16),(-23,-12,-23,-27,-10,-27),(3,-20,13,-26,21,-17),(32,-6,54,-9,57,15)],SCARLET,EDGE,3.8)
 path([(-22,9),(-4,4,0,0,9,-8),(12,-3),(11,4,3,7,3,10)],W,None)
 path([(20,10),(23,-3,38,-8,53,4),(56,12)],'fff9ff',EDGE,2.5)
 path([(-23,10),(7,15,40,10,56,8),(58,21),(26,26,-8,27,-24,22)],W,EDGE,3.5)
 for j in range(2):tube([(1+j*8,-14+j*5),(14+j*8,-18+j*5)],3.2,W,EDGE,1.3)
 end();end()
def pierna(h,k,p,s,angle,lateral,far):
 tube([h,k,p],33,PALE,UV,3.6)
 tube([(x+1.6,y-2) for x,y in [h,k,p]],28,'f2eaff' if far else W,None)
 go(*p,1,atan2(p[1]-k[1],p[0]-k[0])-pi/2)
 path([(-19,-8),(-18,-46),(0,-42,18,-46),(19,-8)],W,UV,3)
 for j in (-9,-4,5,10):line(j,-41,j,-30,'bdb2cf',1.3)
 end()
 go(*h,1,atan2(k[1]-h[1],k[0]-h[0])-pi/2)
 ln=min(92,max(59,hypot(h[0]-k[0],h[1]-k[1])*.79))
 path([(-28,-15),(28,-15),(37,ln),(0,ln+8,-37,ln)],grad(-26,0,32,20,CRIMSON if far else SCARLET,SCARLET,'cf0734'),EDGE,3.7)
 line(23*s,-2,30*s,ln-2,'ffefff',4.3)
 path([(-26*s,ln-3),(-8*s,ln-36,-22*s,ln-57),(-31*s,ln-3)],'b903324d',None)
 end()
 tenis(p,1 if lateral else s,angle,lateral)
def poly(q,h):path(q,h,None)
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
Y='ffce32';nav='16264a';green='14bd94';red='ed1648';gold='ffab17';sky='39bafb'
T=0
def rr(x,y,w,h,d,col,k=None,b=3):
 d=min(w/2,h/2,d)
 for j,(u,v) in enumerate([(x+w-d,y+d),(x+w-d,y+h-d),(x+d,y+h-d),(x+d,y+d)]):
  c.arc(u,v,d,(j-1)*pi/2,j*pi/2)
 c.close_path();finish(col,k,b)
def glow(x,y,r,f):
 g=cairo.RadialGradient(x,y,.001,x,y,r);g.add_color_stop_rgba(0,*color(f));g.add_color_stop_rgba(1,*color(f)[:3],0);dot(x,y,r,g)
def shadow(x,y,r,h=0):
 h=h or r*.19
 for j in range(5):ell(x,y,r*(1-.09*j),h*(1-.12*j),'1b10332e')
def shine(x,y,r,f=W):
 go(x,y,r,T*.4)
 poly([(0,-1),(.18,-.2),(.8,0),(.18,.18),(0,1),(-.18,.2),(-.8,0),(-.18,-.18)],f);end()
def pop(t,d=.31):
 u=clamp((T-t)/d)
 return max(.001,1+(u-1)**2*(2.61*u-1))
def m(a,b):return ramp(T,a,b)
def hit(t,f=.22):return max(0,1-abs(T-t)/f)
def blink(*times):return max(hit(t,.083) for t in times)
def punch(x,y,txt,size,col=W,a=-.045,s=1):
 go(x,y,s,a)
 label(2,6,txt,size,UV,UV,size*.16);label(0,0,txt,size,col,UV,size*.115);end()
def rays(x,y,f,g,a=0):
 box(-10,-10,1300,740,f);go(x,y,1,a)
 for i in range(22):
  go(0,0,1,pi*i/11);poly([(0,0),(-72,1570),(80,1570)],g);end()
 end();glow(x,y,720,'ffffefa0')
def accent(x,y,angle=-1,r=1):
 go(x,y,r,angle)
 for a in (-.49,0,.49):
  go(0,0,1,a)
  path([(0,0),(42,-7),(48,5)],Y,EDGE,2);end()
 end()
def cam(x,y,z,tilt=0):
 go(640,360,z,tilt);c.translate(-x,-y)
def boy(x,y,r,pose='hip',look=0,face='smug',tilt=0,z=0,voice=0,step=0,bend=0,kid=False,rot=0,flip=False):
 go(x,y,-r/100 if flip else r/100,rot,r/100)
 if kid:go(0,0,.82,0,.82)
 for s in [-1,1]:
  f=s*step
  h=(30*s,240);k=(s*(50+bend*64)+f*24,351-49*bend-28*max(0,f));p=(s*(66+31*bend)+f*51,469-95*bend-35*max(0,f))
  if pose=='fly':k=(s*50,335-46*s);p=(s*92,425-73*s)
  pierna(h,k,p,s,-.32*f,False,False)
 path([(-59,224),(59,224),(56,260),(16,274),(-6,267),(-53,262)],SCARLET,None)
 camiseta(0,0,False,sin(T*4)*.021)
 def arm(s):
  # Coordenadas relativas al centro de la cabeza, con radio 100.
  a=(s*51-2*sin(4*T),131)
  swing=sin(4*T)*.05
  upper=.34+swing
  lower=.08+swing
  op=False;ang=0
  if pose=='walk':
   upper=.36-.23*step
   lower=.2-.30*step
  if pose=='hip':upper=.83;lower=-.64
  if pose=='point' and s==1:
   upper=1.22+.055*sin(5*T);lower=2.15+.11*sin(5*T);op='index'
  if pose=='ask':
   upper=.84+.08*cos(6*T);lower=2.27+.13*sin(6*T);op=True;ang=-s*.19
  b=(a[0]+s*84*sin(upper),a[1]+84*cos(upper))
  d=(b[0]+s*83*sin(lower),b[1]+83*cos(lower))
  if pose=='read' and s==1:
   b=(91,207);d=(141,146+20*(1-m(13.76,14.21)))
  if pose=='think' and s==1:
   b=(80,207);d=(19+4*sin(4*T),101+2*sin(6*T));ang=.26
  brazo(a,b,d,s,ang,op,s==1)
 arm(-1)
 if pose!='think':arm(1)
 if kid:end()
 bk=blink(1.61,15.33,17.72,21.52,24.88,27.56,31.42,19.46,35.16,40.85,46.4,50.34,57.97,79.13,90.74,101.84,114.55,117.8,123.13)
 if pose=="bag" and 54.24<=T<56.8:go(0,0,-1,0,1)
 cara_estrella(look,face,voice,tilt,bk,False,.6*sin(7*T)+step,T)
 if pose=="bag" and 54.24<=T<56.8:end()
 if pose=='think':arm(1)
 if kid and face=='win':
  go(0,0,1,tilt);go(look*61+5,47,.94,0,1)
  box(-7,-4,6,9,UV);end();end()
 if pose=='bag':
  for j in range(2):
   go(-72+j*16,-24-11*j+sin(T*9)*7,1)
   path([(0,-14),(-16,14,14,13,0,-14)],'70e2ff',UV,2);end()
 end()
def back(x,y,s):
 go(x,y,s,.035*sin(6*T))
 rr(-100,76,200,230,65,'292435',INK,5)
 cara_estrella(0,'talk',0,0,0,True,0,T)
 end()
frames=900
WARP=[(0,0),(1.36,1.32),(2.62,2.70),(3.66,4.02),(6.10,6.13),(7.50,7.64),(10.42,10.38),(11.50,11.58),(13.60,13.74),(15.20,15.56),(17.15,17.40),(17.86,17.52),(18.42,18.52),(20.30,20.10),(20.92,21.395),(22.30,23.29),(25.20,25.31),(27.36,27.19),(28.72,28.47),(28.97,28.65),(29.25,29.01),(30.1,30)]
def warp(t):return float(np.interp(t,[a for a,b in WARP],[b for a,b in WARP]))
gold='ffdc43'; cherry='ff304f'; sea='00daa9'; purple='261449'
gold='ffdc43'; cherry='ff304f'; sea='00daa9'; purple='261449'
gold='ffdc43'; cherry='ff304f'; sea='00daa9'; purple='261449'
gold='ffdc43'; cherry='ff304f'; sea='00daa9'; purple='261449'
def roast(x,y,s,a=0,steam=True):
 go(x,y,s,a)
 ell(0,87,191,25,'22053155')
 rr(-163,-4,326,93,35,'201935',EDGE,6)
 for j in range(13):line(-135+j*22,41,-131+j*22,80,'433d61',6)
 ell(0,29,184,37,'171930',EDGE,5)
 for i in range(12):
  go(-133+24*i,26+sin(i*6)*12,1,i*.6)
  ell(0,0,25,12,'7cd52b','286332',3);end()
 ell(-7,-40,130,88,grad(0,-129,4,28,'ffdb66','fa8c14','ba3610','791c18'),'582024',5)
 path([(-105,-71),(-74,-123,-14,-119,8,-107)],None,'ffeeb0',10)
 for j in range(3):path([(-29+31*j,-117+j*3),(-52+j*31,-93,-47+j*31,-68)],None,'bf5210',6)
 for i in [-1,1]:
  go(i*87,-8,i,.14*i,1)
  tube([(40,-15),(87,-54)],15,'fff1ca','512235',4)
  for e in [0,1]:dot(81+12*e,-61+13*e,12,'fff1ca','512235',3)
  path([(-48,14),(-66,-22,-28,-57,11,-44),(34,-35,40,-44,57,-47),(76,-49,82,-20,68,-18),(32,-7,34,33,-8,35),(-23,36,-43,28,-48,14)],grad(0,-47,12,32,'ffbc2b','f56c09','921d12'),'62221f',4)
  path([(-35,-14),(-25,-29,-10,-31,6,-26)],None,'ffe46e',7);end()
 rr(-185,24,370,22,10,'35324b',EDGE,4)
 line(-170,30,170,30,'8f8fa7',3)
 rr(-76,27,152,52,8,'fff4d4',EDGE,3);label(0,53,'ROTISSERIE',19,EDGE)
 if steam:
  for i in range(3):
   h=(T*1.14+i*.33)%1
   x=-65+i*64;y=-138-53*h
   path([(x,y),(x-40,y-25,x+36,y-34,x,y-65)],None,'fff7de%02x'%int(196*sin(pi*h)),8)
 end()
def tag(x,y,s,txt='$4.99',a=-.06,fill=gold):
 go(x,y,max(.001,s),a)
 rr(-144,-71,298,159,19,'20082666')
 rr(-149,-77,298,154,16,fill,EDGE,6)
 rr(-135,-62,270,124,9,None,'ffffffaa',3)
 label(0,0,txt,79,purple)
 end()
def logo(x,y,s):
 go(x,y,s);label(0,2,'COSTCO',82,nav);end()
def aisle():
 box(0,0,1280,720,grad(0,0,0,720,'536696','d9f6ff','778bcc'))
 for i in range(-4,5):line(640+i*269,0,640+i*52,479,'33487d',15)
 for y in [25,112,182,238,284]:line(0,y,1280,y,'273766',10);line(385+y*.57,y,895-y*.57,y,'ebffff',9)
 box(0,420,1280,300,grad(0,420,0,720,'7489ad','dcecff'))
 for i in range(-5,6):line(640+i*71,420,640+i*265,720,'93a7c6',3)
 for y in (454,510,599):line(0,y,1280,y,'849abc',3)
 for sign in [-1,1]:
  go(640,0,sign,0,1)
  for j in range(6,-1,-1):
   z=1-.13*j
   go(98+462*z,419-311*z,z)
   box(-66,-112,191,587,'243463')
   for k in range(3):
    y=67+178*k
    for i in range(3):
     x=-58+i*58
     rr(x,y-116,51,117,5,['cc4436','fbac3c','246bbc','57bda9','8b5ece'][(j*4+k+i)%5])
     box(x+4,y-83,44,39,'fff7c6');dot(x+25,y-66,12,'ef733c')
    box(-70,y,209,27,'ff8128',nav,3);box(-30,y+2,52,20,W)
   box(-78,-112,16,598,'17635b');end()
  end()
 rr(400,42,480,148,7,W,nav,6);logo(640,112,1.12)
@lru_cache(None)
def mall(blur):
 global c
 old=c;s=cairo.ImageSurface(0,1920,1080);setup(s);c.scale(1.5,1.5);aisle();s.flush();c=old
 if blur:
  im=Image.frombuffer('RGB',(1920,1080),s.get_data(),'raw','BGRX',0,1).filter(ImageFilter.GaussianBlur(13.5))
  s=cairo.ImageSurface.create_for_data(bytearray(im.convert('RGBA').tobytes('raw','BGRA')),0,1920,1080)
 return s
def store(blur=True):
 g=mall(blur);c.save();c.scale(1/1.5,1/1.5);c.set_source_surface(g);c.paint();c.restore()
def desk(y):
 box(0,y,1280,720-y,grad(0,y,0,y+235,'ffedb7','f6a252'),EDGE,6)
 for j in range(6):line(j*300-85,y,j*370-270,727,'cf8248',3)
def year(x,y,yr,s=1):
 go(x,y,s,-.093)
 rr(-169,-93,338,204,16,'1c1446',EDGE,5);rr(-169,-107,338,207,14,W,EDGE,6)
 rr(-169,-109,338,61,11,cherry,EDGE,5)
 for dx in [-97,97]:rr(dx-12,-132,24,54,10,nav,EDGE,4)
 label(0,24,str(yr),101,purple);end()
def food(x,y,k):
 go(x,y)
 if k==0:
  rr(-75,-166,150,166,16,'ffca48',EDGE,5)
  for j in range(3):ell(-46+j*46,-116,34,60,'e98b24',EDGE,4)
  rr(-86,-102,172,79,14,'fc5847',EDGE,4);label(0,-62,'BREAD',35,W)
 if k==1:
  path([(-68,0),(-68,-168),(-31,-215),(67,-215),(67,0),(-68,0)],W,EDGE,5)
  box(-66,-151,130,105,'2f88ed');label(0,-100,'MILK',36,W)
  rr(-33,-227,104,22,5,'2067c7',EDGE,4)
 if k==2:
  for i in range(3):ell(-57+i*57,-77,37,55,'ffdfa3',EDGE,4)
  rr(-119,-74,238,73,22,'89cba9',EDGE,5);label(0,-39,'EGGS',35,EDGE)
 end()
def bill(x,y,s,a):
 go(x,y,s,a);rr(-92,-45,184,90,7,'31bb7a',EDGE,5);rr(-80,-34,160,68,6,None,'a4fca3',4)
 dot(0,0,31,'a4fca3');label(0,1,'$',47,'0b684b')
 for i in (-1,1):dot(57*i,0,8,'a4fca3')
 end()
def factory(t):
 box(0,0,1280,720,grad(0,0,0,500,'169cef','aff7ff'))
 dot(1060,124,76,'fff6a2')
 for i in range(5):
  for j in range(3):ell((i*327+j*48+15*t)%1520-110,80+100*(i%2)-22*(j%2),69,30,W)
 for j in range(5):ell(300*j,485,345,140,'71bd4c')
 box(0,441,1280,280,'97d847')
 for i in range(2):
  x=202+139*i
  rr(x-60,211,125,278,47,grad(x-65,0,x+62,0,'6b88b5','e1f4ff','6078a7'),nav,6)
  for j in range(7):line(x-60,267+j*30,x+61,267+j*30,'617397',3)
 go(770,510,max(.01,pop(23.28,.56)),0)
 for j in range(3):
  x=-368+j*242
  path([(x,0),(x,-229),(x+242,-312),(x+242,0),(x,0)],'ebedf8',nav,5)
  box(x+22,-226,197,43,'3455a3')
  rr(x+39,-126,158,126,4,'302b51',EDGE,6)
  for k in range(4):box(x+43,-122+k*17,150,15,'8091ae')
 box(-376,-174,748,28,cherry,EDGE,4)
 rr(-156,-267,312,123,10,W,EDGE,5);logo(0,-210,.78);end()
 box(0,564,1280,156,'46416a')
 for j in range(7):line(j*213,670,j*213+111,670,'fff3c1',9)
 go(-213+(t-23.2)*705,591+2*sin(34*t),.98)
 rr(-225,-209,349,209,13,'fffcf4',EDGE,6)
 rr(125,-135,135,135,18,cherry,EDGE,6)
 rr(166,-120,92,61,11,'9deffa',EDGE,5);logo(-55,-112,.78)
 for dx in [-155,76,203]:
  dot(dx,0,38,EDGE);dot(dx,0,21,'daddfb')
  go(dx,0,1,16*t);line(-13,0,13,0,nav,5);end()
 end()
 if t>24.72:
  go(640,111,pop(24.72),-.04)
  rr(-214,-55,428,106,20,'116953',W,6)
  label(0,0,'NEBRASKA',60,W);end()
def paper(x,y,s,a):
 go(x,y,s,a)
 rr(-317,-231,658,479,7,'1a153c55')
 rr(-330,-248,660,490,6,'fff9dd',EDGE,6)
 label(0,-183,'BUSINESS',77,purple)
 for dy in [-130,-120,194]:line(-304,dy,304,dy,EDGE,4)
 rr(-293,-97,285,259,8,'ffb842',EDGE,4)
 roast(-149,48,.68,0,False)
 for i in range(9):box(24,-89+i*29,237+(i%3)*13,13,'665978')
 end()
def market(t):
 q=sin(6*t);w=sin(11*t)
 if t<1.32:
  store();boy(239,292+6*q,135,'point',.46,'smug',.08*q)
  year(905,362,2009,1.54*pop(-.05,.38))
  accent(552,162,-2,.98)
 elif t<2.7:
  cam(640+44*q,358,1.09+.13*m(1.32,2.7));store(False)
  shadow(670,643,147)
  boy(466+248*m(1.32,2.7),299+9*abs(w),74,'walk',.84,'smug',.03*q,step=w)
  end()
 elif t<4.02:
  store();desk(480)
  roast(642,473+9*q,1.61+.41*m(2.7,4),-.04)
  for k in range(6):shine(640+(-1)**k*(405+40*q),173+84*k,21+12*sin(t*7+k),gold)
 elif t<6.13:
  rays(718,370,'ff7127','ff9f26',t*.11)
  boy(213,346+6*w,141,'point',.67,'win',-.09)
  roast(834,329+7*q,1.45)
  tag(923,530,1.68*pop(4.03,.32))
  for j in range(5):shine(520+j*160,92+40*(j%2),20+16*sin(t*7+j))
 elif t<7.64:
  store()
  back(24,498,2.16)
  yr=2009+int(m(6.16,7.56)*17)
  year(757,341,yr,1.86)
  if yr<2026:
   go(763,251,1.82,-.092,max(.01,1-((t*8)%1)))
   rr(-165,0,330,137,10,'fff1ca',EDGE,3);end()
 elif t<10.38:
  store();desk(503)
  cam(640+65*sin(2*t),390,1.12 if t<9.13 else 1,.03 if t<9.13 else 0)
  for i,x in enumerate([274,640,1006]):
   u=m(7.72+i*.51,8.53+i*.51)
   food(x,567,i)
   y=265-105*u
   go(x,y,.87+.16*hit(8.51+i*.51,.22),.035*q)
   rr(-105,-60,210,120,20,cherry,EDGE,5)
   label(-21,1,'$',82,W)
   path([(27,-4),(55,-36),(84,-4),(67,-4),(67,33),(44,33),(44,-4)],W,None);end()
  end()
 elif t<11.58:
  store();desk(488)
  roast(823,466,1.54)
  back(90,438+11*q,2.96)
  tag(878,584,1.09)
 elif t<13.74:
  rays(640,360,'097f94','00b899',-.09*t)
  for i in range(4):
   x=190+i*298
   yr=['2009','2015','2020','TODAY'][i]
   go(x,338,max(.001,pop(11.57+i*.29,.29)))
   label(0,-162,str(yr),47,W,nav,5)
   roast(0,15,.75,0,False);end()
  line(71,474,74+1134*m(11.64,12.8),474,W,10)
  for j in range(4):
   if t>11.61+j*.29:dot(190+j*298,474,15,gold,EDGE,4)
  tag(640,590,1.17*pop(12.36),a=0)
 elif t<15.56:
  store()
  boy(343,301+5*q,155,'read',.43,'talk',.06*q)
  paper(879,489-89*m(13.76,14.21),.95,.024*q)
  go(561,526+5*q+31*(1-m(13.76,14.21)),1.55,-.15)
  tube([(-9,-8),(2,-12,15,-5)],14,W,UV,3);end()
 elif t<17.40:
  rays(640,390,'42277f','543aac',.08*t)
  paper(640,361,1.28+.19*m(15.55,17.52),-.082)
  for i in range(7):
   u=(t*.74+.15*i)%1;bill(1240-u*1360,440+120*sin(6*u+i),.8,.5*sin(t*6+i))
 elif t<20.1:
  rays(620,360,'92184c','e93354',t*.08)
  for i in range(22):
   y=((i*117+t*482)%1000)-160
   bill((i*497)%1280,y,.72+.32*sin(i),i+t*2)
  rr(151,122,978,480,45,'210f39ea',W,5)
  label(640,197,'REPORTED POTENTIAL LOSS',41,W)
  punch(640,346,'$30M' if t<18.52 else '$30M – $40M',122,gold,-.033,pop(17.42 if t<18.52 else 18.52))
  path([(551,463),(622,463),(622,435),(700,508),(622,573),(622,544),(551,544)],cherry,W,5)
  roast(821,520,.57,0,False)
 elif t<21.43:
  store();desk(494)
  boy(302,315+6*q,129,'ask',.43,'shock',-.1)
  roast(883,474,1.42)
  accent(530,182,-.94,1.37)
  tag(886,566,1.2)
 elif t<23.29:
  rays(631,380,'2877db','469dff',-.11*t)
  year(635,365,2019,2.1*pop(21.395))
  for j in range(6):shine(640+(-1)**j*445,123+j*93,22+17*sin(t*6+j))
 elif t<25.31:factory(t)
 elif t<27.19:
  store();desk(451);roast(372,435,1.58)
  tag(909,334,1.64, '$4.99',-.04)
  u=m(25.42,25.96)
  go(963,790-287*u,2.96,.1)
  tube([(0,194),(0,0)],29,W,UV,4);pulsera(0,47,1.57);puno(0,0,1,.14,True);end()
  if t>25.92:accent(1140,470,.6,1.15)
 elif t<28.47:
  store(False);desk(549)
  roast(354,546,1.12)
  boy(933,310+7*q,139,'think',.76,'talk',.08*q,flip=True)
  tag(375,619,.89)
 else:
  rays(653,325,'5034a4','7951d0',t*.086)
  boy(356,304+7*q,181,'think',.38,'talk',-.106+.034*q)
  punch(937,250,'A BAD',112,W,-.06,pop(28.65))
  punch(925,395,'DECISION?',92,gold,-.069,pop(29.01))
  if t>29.3:accent(664,164,-1.14,1.3)
def render(i,width):
 global T
 T=warp(i/30)
 s=cairo.ImageSurface(0,width,width*9//16);setup(s);c.scale(width/1280,width/1280)
 market(T);s.flush();return s
