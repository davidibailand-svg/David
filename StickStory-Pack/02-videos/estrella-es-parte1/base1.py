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
CAST={
 'star':dict(hair='star',top=('231e28','362f39','251e29'),pant=(CRIMSON,SCARLET,'cf0734'),shoe=SCARLET,collar='15101a',long=False,trous=False),
 'david':dict(hair='david',top=('1f3468','2f4a8c','1b2c5a'),pant=('1b2c5a','263f7a','1b2c5a'),shoe='2a2233',collar='ffffff',long=True,trous=True),
 'james':dict(hair='james',top=('d98f14','f5b638','cf8410'),pant=('2f4f7d','3f679f','2c4a75'),shoe='7a4a2a',collar='b87410',long=False,trous=True),
 'acct':dict(hair='acct',top=('cfe0f5','f3f8ff','c3d6ee'),pant=('3a3550','4d4768','35304a'),shoe='2a2233',collar='ffffff',long=True,trous=True),
}
CAST['buyer']=dict(CAST['david'],hair='buyer',top=('3a3f4d','565d70','2f3440'),pant=('2f3440','444a5a','2f3440'))
CAST['worker']=dict(hair='worker',top=('e0701a','ff9a33','d8640f'),pant=('2f4f7d','3f679f','2c4a75'),shoe='7a5a2a',collar='b8560c',long=False,trous=True)
CAST['mia']=dict(hair='mia',top=('8a3fb0','b768dc','7d36a2'),pant=('2b2f55','3d4275','2b2f55'),shoe='d0468f',collar='6d2d90',long=False,trous=True)
CAST['ana']=dict(CAST['mia'],hair='ana',top=('1f8f7a','38c4a8','1a806d'),collar='14705f')
CAST['acct2']=dict(CAST['acct'],hair='acct2',top=('b9e3d2','e2f7ee','a9d8c5'))
ST=CAST['star']
def cast(n):
 global ST
 ST=CAST[n]
def pelo_alt(v,esp):
 h=ST['hair'];go(-8*v,0)
 if h=='david':
  if esp:path([(-101,20),(-122,-60,-84,-112,0,-116),(84,-112,122,-60,101,20),(80,60,40,74,0,74),(-40,74,-80,60,-101,20)],grad(0,-116,0,70,'f7f7fb','c5c6d4'),INK,4.5)
  else:
   path([(-100,14),(-124,-38,-98,-106,-26,-116),(38,-130,104,-100,108,-34),(110,-4,104,10,98,16),(94,-12,86,-32,70,-46),(20,-34,-30,-50,-58,-72),(-66,-42,-88,-24,-100,14)],grad(0,-122,0,10,'ffffff','d5d6e2','b4b6c8'),INK,4.5)
   for q in ([(-52,-78),(-10,-112,52,-106,88,-60)],[(-30,-66),(16,-88,58,-76,80,-52)],[(-84,-30),(-92,-62,-74,-88,-56,-98)]):path(q,None,'9fa1b6',3.4)
 elif h=='worker':
  path([(-100,18),(-110,-20,-96,-40,-90,-44),(90,-44),(98,-36,108,-16,99,18),(90,4,88,-10,84,-22),(-84,-22),(-90,-8,-92,6,-100,18)],'3a2a20',INK,3.6)
  path([(-104,-36),(-106,-116,-46,-134,0,-134),(50,-134,106,-116,104,-36),(-104,-36)],grad(0,-134,0,-36,'ffe25a','f2b61f'),INK,4.5);path([(-128,-34),(-60,-56,60,-56,134,-34),(60,-22,-60,-22,-128,-34)],'f2b61f',INK,4.5);path([(-16,-134),(-18,-90,-14,-52),(14,-52),(18,-90,16,-134),(-16,-134)],'ffd23a',INK,4)
 elif h in('mia','ana'):
  f=('7a2f1c','4f1c10') if h=='mia' else ('2a2230','15101a')
  if esp:path([(-104,110),(-130,-60,-84,-118,0,-118),(84,-118,130,-60,104,110),(0,130,-104,110)],grad(0,-116,0,90,*f),INK,4.5)
  else:
   for sg in(-1,1):path([(sg*70,-70),(sg*128,-40,sg*124,60,sg*104,118),(sg*84,128,sg*66,112,sg*74,60),(sg*94,20,sg*88,-20,sg*70,-70)],grad(0,-60,0,120,*f),INK,4.5)
   path([(-102,0),(-126,-64,-80,-118,0,-118),(80,-118,126,-64,102,0),(96,-30,70,-52,40,-62),(0,-40,-50,-34,-84,-38),(-94,-24,-98,-12,-102,0)],grad(0,-116,0,0,*f),INK,4.5);path([(-60,-88),(-20,-108,30,-104,60,-84)],None,'ffffff44',6)
 elif h=='buyer':
  path([(-101,16),(-124,-44,-92,-112,-10,-116),(76,-120,122,-56,101,16),(94,-10,90,-34,76,-54),(30,-66,-30,-64,-72,-54),(-90,-34,-94,-8,-101,16)],grad(0,-114,0,20,'4a3d38','241c1a'),INK,4.5);[path([(-40+j*36,-108),(-46+j*36,-84,-40+j*36,-66)],None,'6a5a52',3) for j in range(4)]
 elif h=='james':
  path([(-100,18),(-110,-20,-96,-40,-90,-44),(90,-44),(98,-36,108,-16,99,18),(90,4,88,-10,84,-22),(-84,-22),(-90,-8,-92,6,-100,18)],'5b3a24',INK,3.6)
  path([(-101,-34),(-106,-108,-46,-128,0,-128),(50,-128,106,-106,101,-34),(50,-50,-50,-50,-101,-34)],grad(0,-128,0,-34,'a4a9b8','747a8c'),INK,4.5)
  path([(0,-127),(-14,-90,-14,-66,-10,-47)],None,'5b6072',3);dot(0,-128,7,'8d93a5',INK,3)
  if not esp:path([(-34,-42),(30,-66,122,-58,158,-28),(110,-24,30,-22,-34,-42)],'5f6577',INK,4.5)
 else:
  f=('6b4024','4a2a17') if h=='acct' else ('d08a3a','a96420')
  path([(-101,24),(-128,-44,-92,-112,-10,-114),(76,-118,124,-50,101,24),(94,-6,92,-30,78,-50),(36,-36,2,-56,-10,-76),(-26,-44,-66,-36,-84,-34),(-92,-14,-94,6,-101,24)],grad(0,-114,0,20,*f),INK,4.5)
 end()
def ropa(esp):
 h=ST['hair']
 if h=='star' or esp:return
 if h in('david','acct','acct2','buyer'):
  path([(-24,104),(24,104),(2,186),(-24,104)],W,EDGE,2.6)
  path([(-8,112),(8,112),(5,124),(11,170),(0,184),(-11,170),(-5,124),(-8,112)],'d3202f' if h=='david' else ('c99a2a' if h=='buyer' else '3b6fc4'),EDGE,2.4)
 if h in('david','buyer'):
  path([(-26,103),(-46,112,-40,150,-6,196),(-20,150,-20,130,-14,116),(-26,103)],'182750',EDGE,2.4)
  path([(26,103),(46,112,40,150,6,196),(20,150,20,130,14,116),(26,103)],'182750',EDGE,2.4)
  dot(2,214,4,'101b3a');rr(30,150,20,6,2,W)
 if h=='worker':
  for sg in(-1,1):path([(sg*38,106),(sg*40,170),(sg*42,254)],None,EDGE,20);path([(sg*38,106),(sg*40,170),(sg*42,254)],None,'e8ff5a',13)
  line(-58,210,58,210,EDGE,20);line(-58,210,58,210,'f4f6ff',13)
 if h=='james':
  tube([(-32,112),(-38,150)],9,'12857f',EDGE,2.4);tube([(32,112),(38,150)],9,'12857f',EDGE,2.4)
  path([(-46,148),(46,148),(56,262),(20,270,-24,270,-56,262),(-46,148)],grad(0,148,0,266,'27b5ab','14857e'),EDGE,3.4)
  rr(-26,200,52,34,7,'0f7a73',EDGE,2.4)
def pelo(vista,espalda,viento):
 if ST['hair']!='star':return pelo_alt(vista,espalda)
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
 vista=max(-.44,min(.44,vista))  # never a one-eyed profile: both eyes always visible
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
 if ST['hair'] in('acct','acct2'):
  for q in ([1] if perfil else [-1,1]):dot(35*q,6,29,'bfe6ff44',UV,5)
  if not perfil:line(-7,4,7,4,UV,5)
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
 path([(-68,246),(-50,209,-62,181,-61,132),(-62,103,-34,106,-24,106),(24,106),(63,104,64,124,63,151),(59,189,56,208,72,236),(82,267,53,253,28,255),(-19,262,-42,245,-68,254)],grad(-56,128,55,254,*ST['top']),EDGE,4)
 path([(-62,239),(-54,214,-32,226,9,193),(-7,218,-34,222,-62,239)],'10081855',None)
 path([(35,227),(56,207,53,192),(49,217,66,236),(47,219,35,227)],'10081855',None)
 if not espalda:
  go(30 if lateral else 0,0)
  path([(-29,106),(-27,126,26,130,29,106),(17,103),(8,113,-17,110,-17,103)],ST['collar'],INK,2.5)
  if ST['hair']!='star':ropa(espalda)
  elif not lateral:dibujo_estrella(20,144,14.8)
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
 if ST['long']:
  tube(pts,33,ST['top'][1],EDGE,3.6)
  c.save();go(d[0]-22*cos(theta),d[1]-22*sin(theta),1,theta);rr(-5,-18,12,36,3,W,EDGE,2.6);end();c.restore()
 else:
  tube(pts,26,PALE,UV,3.6)
  tube([(x,y-2) for x,y in (a,u)]+[(b[0],b[1]-2,v[0],v[1]-2),(d[0],d[1]-2)],21,W,None)
 x,y=a;u,v=b
 go(x,y,1,atan2(v-y,u-x))
 ln=min(hypot(u-x,v-y)*.78,62)
 path([(-14,-18),(4,-25,ln-14,-25,ln,-28),(ln+6,-16,ln+5,20,ln,28),(ln-17,24,-2,24,-14,16),(-21,11,-21,-11,-14,-18)],ST['top'][1] if ST['long'] else grad(0,-22,3,25,*ST['top']),None if ST['long'] else EDGE,3.6)
 if not ST['long']:path([(ln,-26),(ln-6,-2,ln,25)],None,INK,2.6);path([(9,-20),(ln-12,-16,ln-2,-9),(ln-3,-21)],'10081855',None)
 end()
 if dx*s<0 and dy<0:
  if ST['long']:
   e=(d[0]-18*cos(theta),d[1]-18*sin(theta));tube([b,e],33,ST['top'][1],EDGE,3.6)
  else:
   tube([b,d],26,PALE,UV,3.6)
   tube([(b[0],b[1]-2),(d[0],d[1]-2)],21,W,None)
 if reloj and ST['hair'] in('star','james'):pulsera(d[0]-31*cos(theta),d[1]-31*sin(theta),theta)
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
 path([(-22,16),(-23,-12,-23,-27,-10,-27),(3,-20,13,-26,21,-17),(32,-6,54,-9,57,15)],ST['shoe'],EDGE,3.8)
 path([(-22,9),(-4,4,0,0,9,-8),(12,-3),(11,4,3,7,3,10)],W,None)
 path([(20,10),(23,-3,38,-8,53,4),(56,12)],'fff9ff',EDGE,2.5)
 path([(-23,10),(7,15,40,10,56,8),(58,21),(26,26,-8,27,-24,22)],W,EDGE,3.5)
 for j in range(2):tube([(1+j*8,-14+j*5),(14+j*8,-18+j*5)],3.2,W,EDGE,1.3)
 end();end()
def pierna(h,k,p,s,angle,lateral,far):
 if ST['trous']:
  tube([h,k,p],47,ST['pant'][1],EDGE,3.7);tube([(h[0]+9*s,h[1]),(k[0]+9*s,k[1]),(p[0]+9*s,p[1]-6)],8,ST['pant'][0],None)
  tenis(p,1 if lateral else s,angle,lateral);return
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
 path([(-59,224),(59,224),(56,260),(16,274),(-6,267),(-53,262)],ST['pant'][1],None)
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
 bk=blink(1.61,15.33,17.72,21.52,24.88,27.56,31.42,19.46,35.16,40.85,46.4,50.34,*[31.9+2.83*j for j in range(368)])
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
def aisle(logo_=True):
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
 if logo_:rr(400,42,480,148,7,W,nav,6);logo(640,112,1.12)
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

# ======================= 0:30 - 2:00  new scenes (real voice time) =======================
OFF=510.0;frames=16653
_v=wave.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'voz.wav'));_x=np.frombuffer(_v.readframes(10**9),np.int16).astype(float)
_h=_v.getframerate()*_v.getnchannels()//30;_e=np.array([np.sqrt(np.mean(_x[i*_h:(i+1)*_h]**2)) for i in range(len(_x)//_h)]);_e=np.convolve(_e/np.percentile(_e,97),[.25,.5,.25],'same')
def talk():return float(min(.95,_e[min(len(_e)-1,int(T*30))]))
teal='12a69b';sand='ffd9a0';brick='b5532f'
_bg={}
def bg(fn,blur=0):
 global c
 q=(fn.__name__,blur)
 if q not in _bg:
  old=c;s=cairo.ImageSurface(0,1920,1080);setup(s);c.scale(1.5,1.5);fn();s.flush();c=old
  if blur:
   im=Image.frombuffer('RGB',(1920,1080),s.get_data(),'raw','BGRX',0,1).filter(ImageFilter.GaussianBlur(blur))
   s=cairo.ImageSurface.create_for_data(bytearray(im.convert('RGBA').tobytes('raw','BGRA')),0,1920,1080)
  _bg[q]=s
 c.save();c.scale(1/1.5,1/1.5);c.set_source_surface(_bg[q]);c.paint();c.restore()
def skyday():
 box(0,0,1280,720,grad(0,0,0,560,'1f9df0','8fd8ff','eefaff'))
 for i,(x,y,z) in enumerate([(160,120,1),(560,70,.7),(980,150,1.1),(1200,60,.7)]):
  for dx,dy,q in [(-60,10,42),(0,-10,58),(62,8,44),(20,20,60)]:ell(x+dx*z,y+dy*z,q*z,q*.62*z,W)
def city():
 skyday()
 for i in range(14):
  h=130+((i*83)%170);x=i*98-30
  box(x,470-h,92,h+20,['7fa9e0','93b9ea','6d98d3'][i%3])
  for a in range(3):
   for b in range(int(h/34)):box(x+14+a*26,482-h+b*34,14,18,'cfe6ff')
 box(0,470,1280,90,'dfe3ee');line(0,470,1280,470,'8d96b5',5)
 box(0,560,1280,160,'53506f');line(0,560,1280,560,EDGE,6)
 for j in range(7):line(j*213,648,j*213+110,648,'ffe9a8',9)
def study():
 box(0,0,1280,720,grad(0,0,0,720,'8a4a2c','6b3420'))
 for sx in (0,1):
  x0=30+sx*830
  rr(x0,40,390,470,8,'4e2414',EDGE,6)
  for r_ in range(4):
   x=x0+16;y=54+r_*114
   box(x0+12,y,366,100,'35160c')
   k=0
   while x<x0+350:
    w=16+((k*37+r_*13+sx*7)%17);h=66+((k*23+r_*31)%28)
    box(x,y+100-h,w,h,['c8372d','e8a53a','2f7f8c','4d5fa8','7fa650','b56a3a','efe0b8'][(k*3+r_+sx)%7],EDGE,2);x+=w+2;k+=1
 rr(478,70,324,330,6,'f3c887',EDGE,7);box(492,84,296,302,grad(0,84,0,386,'7fd0ff','fff0c8'))
 for i in (0,1):ell(570+i*140,386,130,62,'7fae5a')
 box(492,300,296,86,'8fbd66');line(640,84,640,386,'f3c887',10);line(492,232,788,232,'f3c887',10)
 box(0,520,1280,200,grad(0,520,0,720,'c97a3c','8e4a20'));line(0,520,1280,520,EDGE,7)
 path([(960,520),(1020,520),(1000,486),(980,486),(960,520)],'c99a3a',EDGE,4);line(990,486,990,430,EDGE,8);path([(930,430),(1050,430),(1020,366),(960,366),(930,430)],'2f8f5a',EDGE,5)
def sunset():
 box(0,0,1280,720,grad(0,0,0,560,'6a3fa0','f0657a','ffb75e','ffe3a0'));dot(300,400,92,'fff3c0')
 for i in range(15):
  h=60+((i*71)%120);x=i*92-20
  if 5<i<8:continue
  box(x,520-h,86,h,'7a3a68')
  for a in range(3):
   for b in range(int(h/30)):
    if (a+b*2+i)%3:box(x+13+a*24,530-h+b*30,11,14,'ffd98a')
 poly([(620,520),(636,190),(664,190),(680,520)],'5b2a5a');line(650,190,650,96,'5b2a5a',7)
 path([(576,168),(724,168),(700,214),(600,214),(576,168)],'8a4478','4a1f4c',5)
 for j in range(6):box(592+j*20,182,12,13,'ffe39a')
 poly([(612,168),(688,168),(668,146),(632,146)],'5b2a5a')
 box(0,520,1280,200,grad(0,520,0,720,'c65a78','4b3a86'))
 for i in range(26):line((i*173)%1280,540+(i*41)%170,(i*173)%1280+60+(i*17)%60,540+(i*41)%170,'ffd9a066',4)
 for sx in (0,1):box(sx*1010,560,270,160,'4a2a52');line(sx*1010,560,sx*1010+270,560,EDGE,6)
def lot():
 skyday();box(0,450,1280,270,'b8b3b0');line(0,450,1280,450,EDGE,5)
 for i in range(9):line(i*170-40,720,i*130+110,470,'ffffffaa',6)
 for i,k in enumerate(['e8564a','4a90e2','f2b63a','6bbf7a','a06bd0']):
  go(70+i*280,452,.8);rr(-90,-46,190,46,14,k,EDGE,5);path([(-58,-46),(-36,-84),(48,-84),(72,-46),(-58,-46)],'cfefff',EDGE,5)
  for d in(-48,56):dot(d,0,18,EDGE);dot(d,0,8,'cccccc')
  end()
 for i in range(17):
  x=i*80;y=94+14*sin(i*.9);poly([(x,y),(x+44,y+3),(x+22,y+48)],['ed1648','fffefd','ffce32','39bafb'][i%4])
 path([(x*80+20,94+14*sin(x*.9)) for x in range(17)],None,EDGE,3)
def tower(x,y,s,name='COSTCO',n=7,col='4f7fd0',lit=0):
 go(x,y,s);h=n*78+120
 rr(-170,-h,340,h,8,grad(-170,0,170,0,col,'9cc4ff',col),EDGE,7)
 for r_ in range(n):
  for a in range(5):box(-146+a*61,-h+112+r_*78,46,48,'fff1b0' if lit and (a*7+r_*3)%4 else 'dff1ff',EDGE,3)
 rr(-34,-66,68,66,4,'33406e',EDGE,5);line(0,-66,0,0,'9cc4ff',4)
 rr(-196,-h+14,392,78,9,W,EDGE,6);label(0,-h+53,name,56 if len(name)<9 else 44,nav);end()
def shop(x,y,s,i=0,name=None,open_=1):
 k=[('ed1648','BAKERY','ffd9a0'),('0fa08f','BOOKS','ffe9c9'),('f39a1f','LAUNDRY','d9efff'),('5b63d6','BARBER','ffe0e6'),('d0468f','FLOWERS','e9ffd9'),('2f8fd0','HARDWARE','fff1c4')][i%6]
 go(x,y,s);rr(-130,-250,260,250,6,k[2],EDGE,6);rr(-146,-272,292,34,6,brick,EDGE,5)
 rr(-104,-232,208,44,6,W,EDGE,4);label(0,-210,name or k[1],27 if len(name or k[1])<9 else 21,nav)
 box(-108,-120,110,84,'9be4ff' if open_ else '55607e',EDGE,5);line(-90,-60,-50,-108,'ffffffaa',7)
 rr(28,-126,74,126,4,'7a4526',EDGE,5);dot(90,-60,5,gold)
 for j in range(7):path([(-140+j*40,-176),(-100+j*40,-176),(-96+j*40+(j-3)*1.2,-130),(-120+j*40,-112,-146+j*41,-130),(-140+j*40,-176)],k[0] if j%2==0 else W,EDGE,4)
 end()
def truck(x,y,s,roll=0,who=None,face='win',sign=None,awn=1):
 go(x,y+2*sin(T*22)*(1 if roll else 0),s)
 path([(168,-46),(168,-214),(262,-214),(330,-122),(344,-46),(168,-46)],teal,EDGE,7);path([(190,-128),(190,-194),(252,-194),(300,-128),(190,-128)],'c9f4ff',EDGE,5)
 rr(-300,-316,470,270,18,teal,EDGE,7);box(-296,-112,462,62,'fff3d6')
 box(-236,-240,300,122,'4a2415',EDGE,6)
 for j in range(4):line(-214+j*52,-222,-214+j*52,-196,'d8dbe6',5);dot(-214+j*52,-190,12,'9aa0b4',EDGE,3)
 if who:
  c.save();c.rectangle(-233,-330,294,209);c.clip();old=ST;cast(who);boy(-86,-176,42,'hip',.3,face,.05*sin(T*6));globals().__setitem__('ST',old);c.restore()
 rr(-254,-124,336,20,6,W,EDGE,5)
 if awn:
  for j in range(6):path([(-250+j*54,-268),(-196+j*54,-268),(-190+j*54+(j-3)*2,-222),(-222+j*54,-204,-256+j*54,-222),(-250+j*54,-268)],cherry if j%2==0 else W,EDGE,4)
 rr(-306,-60,656,20,6,'33304a',EDGE,4)
 for dx in(-190,234):
  dot(dx,-34,46,'2a2636',EDGE,5);dot(dx,-34,22,'d9dbe8',EDGE,4);go(dx,-34,1,roll);line(-16,0,16,0,nav,5);line(0,-16,0,16,nav,5);end()
 if sign:go(106,-160,1,-.08);rr(-54,-34,108,68,6,gold,EDGE,4);label(0,-12,sign[0],23,cherry);label(0,14,sign[1],23,cherry);end()
 end()
def taco(x,y,s,a=0):
 go(x,y,s,a)
 for i in range(6):dot(-82+i*33,-54-26*sin((i+.5)/6*pi),25,['6cc23f','a34a1c','e23b2e'][i%3],'4a2412',4)
 path([(-128,34),(-128,-86,128,-86,128,34),(0,48,-128,34)],grad(0,-60,0,40,'ffe07a','f7b733','dd8c1f'),'6b3a10',6)
 for q,w in[(-60,0),(10,-18),(64,8),(-14,16)]:dot(q,w,6,'d9861f')
 path([(-96,-6),(-70,-44,-22,-50)],None,'fff2b8',7);end()
def bulb(x,y,s,on=1):
 go(x,y,s)
 if on:glow(0,-20,190,'ffe45caa')
 path([(-30,54),(-34,20,-74,0,-74,-46),(-74,-92,-40,-120,0,-120),(40,-120,74,-92,74,-46),(74,0,34,20,30,54),(-30,54)],'ffe14d' if on else 'c9c6da',EDGE,6)
 path([(-22,20),(-26,-34),(-8,-14),(0,-40),(8,-14),(26,-34),(22,20)],None,'b86a00' if on else '7f7a99',5)
 for j in range(3):rr(-32,54+j*15,64,14,6,'8f93a8',EDGE,4)
 if on:
  for j in range(9):
   go(0,-46,1,-pi*.0+j*pi/4.5+T*.5);line(96,0,124,0,gold,9);end()
 end()
def stampx(x,y,txt,size,t0,col=cherry,a=-.13):
 if T<t0:return
 u=clamp((T-t0)/.13);go(x,y,2.1-1.1*u,a);w=len(txt)*size*.76+56
 rr(-w/2,-size*.86,w,size*1.72,14,'fffefdee',col,9);label(0,2,txt,size,col);end()
def mark(x,y,s,ok,t0):
 if T<t0:return
 go(x,y,s*pop(t0));dot(0,0,44,sea if ok else cherry,EDGE,6)
 if ok:path([(-20,2),(-5,18),(22,-16)],None,W,11)
 else:line(-15,-15,15,15,W,11);line(15,-15,-15,15,W,11)
 end()
def plate(x,y,txt,size=46,col=W,tc=None,s=1,a=0):
 go(x,y,max(.001,s),a);w=len(txt)*size*.72+56;rr(-w/2+5,-size*.82+8,w,size*1.64,14,'1a103c55');rr(-w/2,-size*.82,w,size*1.64,14,col,EDGE,5);label(0,1,txt,size,tc or purple);end()
def register(x,y,s,op=0):
 go(x,y,s)
 rr(-190,-6+0,380,92,10,'3c3f66',EDGE,7);rr(-172,8+46*op,344,74,8,'c9cde0',EDGE,6);rr(-34,36+46*op,68,14,6,'5a5f80',EDGE,3)
 if op>.3:
  for j in range(4):rr(-150+j*78,-2+40*op,66,24,3,'31bb7a',EDGE,3)
 path([(-170,-6),(-140,-170),(140,-170),(170,-6),(-170,-6)],'e04a5f',EDGE,7);rr(-116,-262,232,98,10,'2c2f4f',EDGE,6)
 for r_ in range(3):
  for a in range(5):rr(-112+a*46,-146+r_*42,36,30,6,['fff3d6','ffd15c','8fe3ff'][r_],EDGE,3)
 end()
def fly(n,x0,y0,x1,y1,sp=.8,arc=180,s=.6):
 for i in range(n):
  u=(T*sp+i/n)%1;bill(x0+(x1-x0)*u,y0+(y1-y0)*u-arc*sin(pi*u),s*min(1,6*u,6*(1-u))+.001,.5*sin(T*5+i*2))
def ghost(fn,mode,al=1):
 c.push_group();fn();g=c.pop_group();c.save()
 if mode=='dark':c.set_source_rgba(*color('2a1246'));c.mask(g)
 else:c.set_source(g);c.paint_with_alpha(al)
 c.restore()
def who(n,*a,**k):
 cast(n);boy(*a,**k);cast('star')
# ---- shots ----
def a1(t):
 bg(city);u=m(30.1,30.5);cam(640,380-60*m(30.2,31.4),1+.1*m(30.1,31.4))
 go(640,600,1,0,max(.02,pop(30.14,.4)));tower(0,0,.98,n=6);end()
 for i,(x,w) in enumerate([(260,'acct'),(330,'star'),(940,'acct2'),(1020,'james')]):who(w,x,505+3*sin(9*t+i),17,'walk',.4,'smug',step=sin(9*t+i),flip=i>1)
 end()
def a2(t):
 box(0,0,1280,720,grad(0,0,0,720,'dfe9ff','a9bfe8'))
 for i in range(5):box(40+i*250,40,200,240,'bfe4ff','6c86bd',6)
 for i,(x,w,f) in enumerate([(210,'acct','shock'),(640,'acct2','talk'),(1070,'acct','talk')]):
  who(w,x,268+5*sin(5*t+i),98,'think' if i==1 else 'ask',[.4,0,.4][i],f,.05*sin(4*t+i),flip=i==2)
 desk(520)
 for i,x in enumerate([210,640,1070]):
  rr(x-120,430,240,150,10,'33395f',EDGE,6);box(x-106,444,212,120,'eafff5');
  for j in range(4):line(x-90,466+j*24,x-90+(60+((i*3+j)*37)%110),466+j*24,'9fb4d8',8)
  path([(x+20,470),(x+44,500),(x+60,488),(x+92,540)],None,cherry,7)
 for i in range(5):
  u=(t*.9+i*.2)%1;go(200+i*220+60*sin(t*3+i),700-760*u,.5,.6*sin(t*4+i));rr(-60,-76,120,152,5,W,EDGE,5)
  for j in range(5):line(-40,-46+j*22,40,-46+j*22,'9fb4d8',6)
  end()
def a3(t):
 rays(640,300,'92184c','d92e58',t*.1)
 box(-10,470,1300,56,'3b3a5c',EDGE,6)
 for i in range(14):dot((i*104-t*430)%1400-60,498,15,'8f93b0',EDGE,4)
 box(-10,526,1300,200,'241c3f')
 for i in range(5):
  x=(i*420-t*430)%2100-250;roast(x,408,.92,0,True)
  for j in range(2):
   u=(t*1.5+i*.3+j*.5)%1;bill(x+30+120*u*(1 if j else -1),320-330*u,.62*min(1,5*u)+.001,t*3+i+j)
 punch(640,632,'– $   – $   – $',88,'ff8a9d',0)
def a4(t):
 store();box(0,470,1280,250,'2f3354',EDGE,6);rr(180,500,920,60,8,'171a30',EDGE,5)
 x=640-260*(1-m(34.3,34.62));roast(x,430,1.25)
 h=.5+.5*sin(t*40)
 for j in range(3):line(430+j*8,530,850-j*8,530,'ff304f%02x'%int(120+110*h),12-3*j)
 poly([(470,530),(810,530),(x+150,300),(x-150,300)],'ff304f22')
 go(1010,250,1.25*pop(34.5));rr(-140,-70,280,140,14,'10251c',EDGE,7);label(0,0,'$4.99',68,'5dff9b');end()
 who('acct',240,238+4*sin(6*t),92,'point',.5,'smug')
def a5(t):
 bg(city);cam(640,380,1.03+.05*m(35.6,37.4))
 sh=14*exp(-9*max(0,t-36.95))*sin(80*t) if t>36.95 else 0
 c.save();c.translate(560,612);c.scale(.8,.8);c.translate(-560,-600)
 rr(300,250,520,350,8,grad(300,0,820,0,'8f9bb8','dfe6f5','8f9bb8'),EDGE,8);rr(270,216,580,54,8,'6b7696',EDGE,7)
 for j in range(5):rr(326+j*100,286,48,300,8,'f4f7ff',EDGE,5)
 rr(400,150,320,76,10,W,EDGE,6);label(560,188,'COSTCO',58,nav)
 if t>36.4:
  y=130-900*(1-min(1,(t-36.4)/.55)**2)
  if t>36.95:y=130-60*abs(sin((t-36.95)*9))*exp(-5*(t-36.95))
  go(560+0*sh,y,1);path([(-120,14),(-84,-120),(84,-120),(120,14),(-120,14)],'2e2a45',EDGE,7);path([(-34,-120),(-34,-168,34,-168,34,-120)],None,EDGE,16);label(0,-48,'10 TONS',38,W);end()
 c.restore();end()
 boy(1060,372,96,'ask' if t>36.95 else 'hip',.3,'shock' if t>36.95 else 'smug',.05*sin(5*t),flip=True)
 if t>36.95:punch(1010,150,'SOLID',104,gold,-.06,pop(36.95))
def a6(t):
 rays(640,300,'e08a12','ffc33d',t*.13)
 for sx in(-1,1):
  go(640+sx*520,-20,1,sx*(.35+.12*sin(t*2)));poly([(-14,0),(14,0),(150,900),(-150,900)],'fff6c833');end()
 rr(500,470,280,250,8,W,EDGE,7);rr(230,560,270,170,8,'e4e8f5',EDGE,7);rr(780,600,270,130,8,'e4e8f5',EDGE,7);label(640,545,'1',96,cherry);label(365,630,'2',64,'8d93b0');label(915,656,'3',58,'8d93b0')
 go(640,470,.52*pop(37.42));rr(-250,-200,500,200,8,'7f8fb5',EDGE,9);rr(-280,-244,560,66,8,W,EDGE,8);label(0,-212,'COSTCO',58,nav)
 for j in range(4):box(-206+j*112,-150,76,90,'dff1ff',EDGE,6)
 end()
 path([(560,276),(640,300),(720,276),(700,330),(580,330),(560,276)],None,None);go(640,300-6*abs(sin(6*t)),1.05*pop(37.8));path([(-70,40),(-86,-36),(-40,-2),(0,-60),(40,-2),(86,-36),(70,40),(-70,40)],gold,EDGE,6);[dot(q,v,9,cherry,EDGE,3) for q,v in((-86,-40),(0,-66),(86,-40))];end()
 for i in range(15):
  x=i*92-6;y=690-30*abs(sin(t*7+i*1.7));dot(x,y,46,['2a1a4a','351f5a','241642'][i%3]);tube([(x-34,y+10),(x-44,y-66-10*sin(t*9+i))],15,'2a1a4a',None);tube([(x+34,y+10),(x+44,y-66-10*sin(t*9+i+1))],15,'2a1a4a',None)
 for i in range(34):
  y=(i*97+t*330)%760-20;go((i*211)%1280+20*sin(t*3+i),y,1,t*5+i);box(-9,-5,18,10,[cherry,W,'2f6bff',gold][i%4]);end()
 punch(640,96,'MOST ADMIRED',86,W,-.03,pop(37.53))
def a7(t):
 rays(860,360,'2b55c9','4f86ff',-.1*t)
 boy(250,318+6*sin(6*t),134,'point',.5,'win',-.05)
 go(850,384,1.02*pop(39.8,.4));rr(-34,-292,68,54,10,'c4cadc',EDGE,6);go(0,0,1,.62);rr(-20,-282,40,40,8,'c4cadc',EDGE,5);end();dot(0,0,236,'e9edf8',EDGE,9);dot(0,0,200,W,EDGE,5)
 u=m(39.9,41.7);c.move_to(0,0);c.arc(0,0,190,-pi/2,-pi/2+2*pi*max(.01,u));c.close_path();finish('ffce3299',None,1)
 for j in range(12):go(0,0,1,j*pi/6);line(0,-184,0,-162,EDGE,8);end()
 go(0,0,1,2*pi*u);line(0,16,0,-150,cherry,10);end();dot(0,0,14,EDGE)
 rr(-116,30,232,84,12,'fffefdee',EDGE,5);label(0,72,'%d MIN'%max(1,round(18*m(39.95,41.0))),50,purple);end()
def a8(t):
 store();desk(500);roast(640,452+4*sin(5*t),1.6)
 stampx(640,330,'MISTAKE',100,42.95)
 if t>43.55:
  u=m(43.55,43.8);line(330,420,330+620*u,420-190*u,EDGE,34);line(330,420,330+620*u,420-190*u,sea,22)
 if t>43.8:mark(1010,190,1.7,True,43.8)
def piece(x,y,w,col,seed,part):
 if part==0:rr(x,y,w,w,8,col,EDGE,5);return
 if seed&1:dot(x+w+4,y+w/2,17,col,EDGE,5);box(x+w-16,y+w/2-15,14,30,col)
 if seed&2:dot(x+w/2,y+w+4,17,col,EDGE,5);box(x+w/2-15,y+w-16,30,14,col)
def a9(t):
 rays(640,360,'0a7f86','10b3a0',.08*t);cam(640,360,1+.1*m(45.7,47.1))
 rr(372,92,536,536,16,'0c3b4c',EDGE,8)
 P=['4f86ff','ffb03a','8d6bff','2fc98f','','ff7a5c','39bafb','f06aa8','9ad13f']
 for pt in (0,1):
  for i in range(9):
   if i!=4:piece(394+(i%3)*166,114+(i//3)*166,160,P[i],[3,3,2,3,0,2,1,1,0][i],pt)
 for i,q in [(0,'$'),(1,'%'),(2,'+'),(3,'÷'),(5,'='),(6,'×'),(7,'%'),(8,'$')]:label(474+(i%3)*166,194+(i//3)*166,q,62,'ffffff88')
 u=m(44.6,45.75);go(1130-490*u,150+210*u-170*sin(pi*u),1.5-.5*u,(1-u)*.9)
 rr(-80,-80,160,160,8,gold,EDGE,6);roast(0,12,.4,0,False);end()
 if t>45.75:
  g=1-m(45.75,46.5);rr(556,276,168,168,8,None,'ffffff%02x'%int(255*g),18)
  for j in range(8):shine(640+190*cos(j*pi/4+t),360+190*sin(j*pi/4+t),20+10*sin(t*8+j),gold)
 end()
 if t>45.76:punch(640,672,'THE WHOLE COMPANY',50,W,0,pop(45.76))
def a10(t):
 go(-((t-47)*150)%1280-1280,0);bg(city);end();go(-((t-47)*150)%1280,0);bg(city);end()
 w=sin(9*t);shadow(600,628,96);boy(600,352+8*abs(w),58,'walk',.7,'win',.03*w,step=w)
 for i in range(4):
  if t>48.0+i*.28:bulb(330+i*180,170+14*sin(3*t+i)-(30 if i%3 else 0),.62*pop(48.0+i*.28))
def shops():
 skyday();box(0,520,1280,200,'d8d3e6');line(0,520,1280,520,EDGE,6);box(0,600,1280,120,'53506f');line(0,600,1280,600,EDGE,5)
 for i in range(5):shop(132+i*254,560,.92,[0,3,2,5,1][i])
def a11(t):
 bg(shops,5);x=230+820*m(49.8,51.1);y=400+26*sin(4*t)
 c.save();c.arc(x,y,176,0,2*pi);c.clip();c.translate(x,y);c.scale(1.35,1.35);c.translate(-x,-y);bg(shops);c.restore()
 tube([(x+128,y+128),(x+250,y+250)],44,'8a4a2c',EDGE,6);dot(x,y,182,None,EDGE,34);dot(x,y,182,None,'dfe3f2',22);path([(x-120,y-70),(x-86,y-122,x-30,y-130)],None,'ffffffcc',14)
def a12(t):
 skyday();box(0,560,1280,160,'d8d3e6');line(0,560,1280,560,EDGE,6);cam(640-50+80*m(51.1,52.8),380,1.05+.05*m(51.1,52.8))
 shop(760,640,2.0,0,'CORNER STORE');line(280,640,280,210,EDGE,20);line(280,640,280,210,'59607f',11);dot(280,190,38,'ffef9e',EDGE,6)
 w=sin(10*t);boy(170+260*m(51.1,52.8),392+7*abs(w),52,'walk',.7,'smug',step=w);end()
def a13(t):
 box(0,0,1280,720,grad(0,0,0,720,'0b1030','18245c'))
 for i in range(9):line(0,i*84+20,1280,i*84+20,'2b3a7a',2);line(i*160,0,i*160,720,'2b3a7a',2)
 y=560
 for i in range(17):
  d=[-34,-20,26,-48,-30,18,-52,-26,30,-44,-36,22,-60,-30,-42,16,-58][i];n=y+d
  if t>52.85+i*.055:
   x=70+i*72;k='00e08a' if d<0 else cherry;line(x,min(y,n)-26,x,max(y,n)+22,k,5);rr(x-20,min(y,n),40,abs(d)+4,4,k,EDGE,3)
  y=n
 back(330,566+6*sin(5*t),1.55);punch(800,96,'STOCK MARKET',74,W,-.02,pop(53.4))
def dtalk(x,y,r_,pose,look,face='smug',**k):
 who('david',x,y,r_,pose,look,face,.04*sin(2.6*T),voice=talk(),**k)
def a14(t):
 bg(study,7 if t>55.8 else 0);cam(640-30*m(54.7,57),360,1+.06*m(54.7,57))
 dtalk(420,290,142,'point',.42);end()
 if t>55.8:plate(960,150,'ONE',74,gold,None,pop(55.82),-.05);plate(960,264,'CLARIFICATION',46,W,None,pop(56.09),-.05)
def a15(t):
 rays(640,330,'3a1f6b','4d2c8a',t*.05);cam(640,350,1+.16*m(57.1,58.5));dtalk(640,330,228,'hip',.12,'talk');end()
def a16(t):
 bg(study,9);dtalk(262,304,138,'point',.55)
 go(880,370,1,.0);rr(-300,-250,600,470,16,'2b1a10',EDGE,8);rr(-280,-230,560,430,10,'17624a',EDGE,5)
 for j,(w,q) in enumerate([('INFORMATION',59.91),('ANALYSIS',60.74)]):
  if t>q:label(50,-90+j*150,w,46,W);mark(-214,-90+j*150,.95,True,q+.1)
 end()
def a17(t):
 box(0,0,1280,720,grad(0,0,0,720,'c9402f','8a1f28'))
 for i in range(6):line(i*260-100,0,i*260-300,720,'ffffff14',50)
 go(620,380,1.08*pop(61.45,.3),-.05);rr(-330,-250,660,520,8,'1a103c44');rr(-340,-260,680,520,8,'fffbe8',EDGE,7);label(0,-180,'FINANCIAL',76,purple);label(0,-96,'ADVICE',76,purple)
 for j in range(6):line(-280,-26+j*42,280-(j%3)*70,-26+j*42,'b9b4cc',12)
 end();stampx(650,440,'NOT THIS',104,61.85)
def a18(t):
 bg(study,7);dtalk(370,300,150,'ask',.4,'talk')
 go(930,360,1.0*pop(63.05,.3),.05);rr(-210,-260,420,520,12,'fffbe8',EDGE,7);label(0,-206,'START A',46,purple);label(0,-152,'BUSINESS',46,purple);shop(0,190,1.12,3,'SOON');end()
 mark(1120,130,1.5,False,63.42)
def a19(t):
 bg(city,6);shadow(640,640,210);cam(640,400,1+.08*m(65.6,67));shop(640,640,1.7,0,'BUSINESS');end()
 for j,(x,k) in enumerate([(230,cherry),(1050,'2f6bff')]):
  go(x,360+12*sin(6*t+j),pop(66.3+j*.12),0);path([(-60,-24),(20,-24),(20,-60),(84,0),(20,60),(20,24),(-60,24),(-60,-24)] if j==0 else [(60,-24),(-20,-24),(-20,-60),(-84,0),(-20,60),(-20,24),(60,24),(60,-24)],k,EDGE,6);end()
 punch(640,96,'DEPENDS ON…',74,gold,-.02,pop(66.35))
def a20(t):
 if t<67.8:
  bg(sunset);cam(640,360,1.12-.1*m(66.95,67.8));end();plate(640,610,'ITS CITY',76,W,None,pop(67.03))
 elif t<68.8:
  rays(640,360,'1b7f63','25b487',t*.1);go(640,330,1.12*pop(67.8,.3),.05);rr(-190,-260,380,520,24,'34375c',EDGE,8);rr(-156,-226,312,96,10,'c9f2d2',EDGE,5);label(20,-178,str([5,57,575,5750][min(3,int((t-67.85)*7))]) if t>67.85 else '0',66,'174a36')
  for r_ in range(4):
   for a in range(4):rr(-156+a*82,-104+r_*86,66,68,10,cherry if a==3 else W,EDGE,4);label(-123+a*82,-70+r_*86,'789÷456×123–0.=+'[r_*4+a],36,W if a==3 else purple)
  end();plate(640,652,'ITS NUMBERS',56,W,None,pop(67.95))
 else:
  rays(640,300,'c9621a','ff9d2e',-t*.1)
  for i,(w,x) in enumerate([('acct2',250),('james',510),('star',780),('acct',1040)]):who(w,x,300-14*abs(sin(6*t+i)),98,['hip','ask','hip','ask'][i],.2,['win','win','smug','win'][i],.05*sin(5*t+i),flip=i>1)
  plate(640,640,'ITS PEOPLE',72,W,None,pop(69.0))
def a21(t):
 box(0,0,1280,720,grad(0,0,0,720,'f1d9a8','d9a868'))
 u=m(71.95,72.42);go(790,310-760*u*u,1,.3*u);rr(-420,-250,840,480,12,'7a4526',EDGE,8);rr(-396,-226,792,432,8,'1f5a48',EDGE,5)
 label(0,-160,'THEORY',74,'eafff2')
 line(-330,130,-330,-90,'eafff2cc',6);line(-330,130,-60,130,'eafff2cc',6);path([(-320,110),(-240,-60,-150,60,-70,-80)],None,'ffe08a',7);path([(-320,-70),(-200,80,-120,60,-70,110)],None,'ff9ab0',7)
 for j,q in enumerate(['E = p(q) – c(q)','ΔC / ΔQ','Σ (x – y)²']):label(170,-66+j*74,q,42,'eafff2cc')
 end();cast('star');boy(214,352+4*sin(2*t),132,'think',.4,'talk',.14+.06*sin(2*t))
 if t<71.9:
  for j in range(3):label(330+j*34,190-j*44-10*sin(3*t+j),'?',50+j*12,purple,W,6)
def road(u):
 x=130+1020*u;y=470+90*sin(u*2*pi*1.0+.4)-150*u;return x,y
def a22(t):
 box(0,0,1280,720,grad(0,0,0,720,'8fe06a','4fae52'))
 for i in range(16):ell((i*197)%1280,90+(i*131)%600,60,22,'ffffff18')
 u=m(72.75,74.95);pts=[road(i/60) for i in range(61)]
 path(pts,None,EDGE,92);path(pts,None,'6a6788',78)
 for i in range(0,60,3):line(*road(i/60),*road((i+1.3)/60),'fff3c1',7)
 for q,w,k in[(0,'START',sea),(1,'END',cherry)]:
  x,y=road(q);line(x,y+8,x,y-190,EDGE,14);line(x,y+8,x,y-190,W,7);go(x,y-160,1,.05*sin(5*t));path([(0,-34),(150 if q==0 else -150,-34),(130 if q==0 else -130,0),(150 if q==0 else -150,34),(0,34),(0,-34)],k,EDGE,5);label(70 if q==0 else -70,0,w,34,W);end()
 x,y=road(u);go(x,y-6*abs(sin(14*t)),.62);rr(-120,-190,240,190,14,gold,EDGE,8);label(0,-92,'?',150,purple);end()
 punch(640,86,'ONE BUSINESS',78,W,-.02,pop(73.3))
def a23(t):
 on=t>77.55;rays(640,340,'2b1a55' if not on else 'ff9f1a','3a2470' if not on else 'ffc14d',t*.08)
 f=lambda:who('james',640,312+5*sin(5*t),156,'hip',.25,'win' if on else 'smug',.03*sin(3*t))
 if on:
  f();plate(640,650,'JAMES',88,W,None,pop(77.6),-.03);accent(850,170,-.9,1.4)
 else:
  ghost(f,'dark');label(640,318,'?',150,W)
def a24(t):
 cam(640,350,1.16-.14*m(78.45,80.4));bg(sunset);end()
 if t>78.95:
  y=300-420*(1-min(1,(t-78.95)/.25)**2);go(860,y,1.1);path([(0,120),(-70,10,-70,-10,-70,-26),(-70,-74,-36,-100,0,-100),(36,-100,70,-74,70,-26),(70,-10,70,10,0,120)],cherry,EDGE,7);dot(0,-26,27,W,EDGE,5);end()
 if t>79.0:plate(640,580,'SAN ANTONIO, TEXAS',56,W,None,pop(79.05))
def a25(t):
 bg(lot);u=m(80.5,81.0);truck(860,640,1.12,0,None,sign=('FOR','SALE'));w=sin(10*t)
 who('james',300,300+5*sin(5*t),120,'think' if t<81.95 else 'point',.6,'talk' if t<81.95 else 'win',.03*sin(4*t))
 if t>82.0:plate(900,150,'USED FOOD TRUCK',52,gold,None,pop(82.03),-.04)
def a26(t):
 rays(640,380,'ef5a24','ff8f2e',t*.14)
 for i in range(8):q=i*pi/4+t*.7;taco(640+470*cos(q),370+250*sin(q),.62*pop(83.25+i*.05),.2*sin(4*t+i))
 taco(640,390+8*sin(7*t),2.0*pop(83.0,.35),-.04);punch(640,632,'TACOS!',104,gold,-.03,pop(83.29))
def a27(t):
 box(0,0,1280,720,'f4f1ff')
 for i in range(33):line(i*40,0,i*40,720,'dcd6f2',2);line(0,i*40,1280,i*40,'dcd6f2',2)
 f=lambda:who('james',420,300,136,'hip',.2,'smug' if t<85.1 else 'shock',.03*sin(4*t))
 ghost(f,'fade',1-.62*m(85.0,85.4))
 if t>85.1:
  c.save();c.set_dash([22,16],-t*40);path([(250,120),(590,120),(590,730),(250,730),(250,120)],None,purple,7);c.restore()
 stampx(420,520,'EXAMPLE',92,86.12,'2f6bff')
 for j,(q,k,y) in enumerate([('$4',gold,170),('100',sea,350),('$1,000',cherry,540)]):
  tt=86.95+j*.2
  if t>tt:go(930+(j%2)*90,y,pop(tt));dot(8,10,102,'1a103c33');dot(0,0,100,k,EDGE,7);label(0,0,q,[70,62,50][j],W if j else purple,EDGE,7) if j else label(0,0,q,74,purple);end()
def a28(t):
 if t<89.98:
  bg(lot,6);who('james',420,310,128,'ask',.4,'shock',.08*sin(9*t));truck(980,640,.86,0)
  for i,q in enumerate(['$','!','?','%','!','$']):
   u=(t*.75+i/6)%1;x=1220-640*u;y=80+60*(i%3)+230*u;go(x,y,min(1,5*u,4*(1-u))+.001,t*2+i);rr(-40,-40,80,80,14,[cherry,gold,'8d6bff'][i%3],EDGE,6);label(0,0,q,56,W);end()
 else:
  box(0,0,1280,720,grad(0,0,0,720,'2d5fc4','6fa8ff'));z=1.7-.7*m(89.98,90.9);cam(640,360,z)
  for i in range(18):
   x=110+(i%6)*212;y=232+(i//6)*226;shop(x,y+4*sin(6*t+i),.62,i)
   if (int(t*5)+i*5)%7==0:go(x+50,y-160,1);dot(0,0,30,cherry,EDGE,5);label(0,0,'!',42,W);end()
  end()
  if t>90.55:plate(640,352,'EVERY DAY',84,gold,None,pop(90.39),-.03)
def a29(t):
 box(0,0,1280,360,grad(0,0,0,360,'ffcf7a','ffb04d'));box(0,360,1280,360,grad(0,360,0,720,'5a6fd6','3b47a8'));line(0,360,1280,360,EDGE,9)
 u=clamp((t-92.3)/3.2)*4;k=int(min(3,u));f_=ease(min(1,(u-k)*1.7)) if u<4 else 1;x=250+(k+f_-0)*200 if u<4 else 1050;hop=70*abs(sin(pi*f_)) if u<4 else 0
 for l,(y,cc) in enumerate([(300,'8a4a1c'),(662,'cfd8ff')]):
  line(200,y,1130,y,cc,14)
  for j in range(5):dot(250+j*200,y,20,sea if j<=k+(f_>.9) else W,EDGE,5)
 truck(x,300-hop,.42,t*9);tower(x,662-hop*.8,.36,n=5)
 plate(150,52,'JAMES',36);plate(236,414,'REAL COMPANY',36)
 if t>94.5:punch(560,128,'SAME THING',60,W,-.03,pop(94.5));punch(560,490,'SAME THING',60,W,-.03,pop(94.7))
def a30(t):
 rays(640,360,'5a1fa0','7d36d1',t*.2);n=min(3,max(0,int((t-96.35)/.16)));q='$16'+',000'*(1+n) if t>96.3 else '$16,000'
 punch(640,330,q,min(170,1020/len(q)*1.25),gold,-.03,1+.12*hit(96.35+n*.16,.12));
 if t>96.79:punch(640,520,'MORE ZEROS',72,W,0,pop(96.79))
def year2(x,y,a_,b_,s):
 go(x,y,s,-.06);rr(-169,-93,338,204,16,'1c1446',EDGE,5);rr(-169,-107,338,207,14,W,EDGE,6);rr(-169,-109,338,61,11,cherry,EDGE,5)
 for dx in [-97,97]:rr(dx-12,-132,24,54,10,nav,EDGE,4)
 label(0,-78,a_,34,W);label(0,24,b_,104,purple);end()
def a31(t):
 if t<99.55:
  bg(city,5);truck(800,650,1.12,0,'james','win');year2(250,280,'MONTH','1',1.15*pop(98.3))
  cast('star');boy(330,506,44,'hip',.6,'win',.05*sin(6*t));who('acct2',220,512,44,'ask',.6,'win')
 elif t<100.88:
  rays(640,360,'0a7f86','10b3a0',.1*t);n=int(4000*m(99.6,100.5))
  for i in range(54):
   if i<54*m(99.6,100.5):taco(90+(i%9)*138,120+(i//9)*96,.42*(1+.1*sin(8*t+i)))
  rr(330,262,620,190,30,'210f39dd',W,6);label(640,322,f'{n:,}',96,gold);label(640,408,'TACOS',46,W)
 else:
  rays(640,300,'e08a12','ffb63d',t*.1);desk(500);taco(380,420,1.7,-.05);punch(710,360,'×',120,W,0);tag(970,372,1.35*pop(100.95),'$4',-.05);plate(380,610,'4,000',66,gold)
def a32(t):
 rays(640,360,'0b6b45','15a066',t*.16)
 for i in range(20):bill((i*497)%1280,((i*117+t*520)%1000)-140,.8+.3*sin(i),i+t*2)
 punch(640,360,'$16,000',210,gold,-.04,pop(102.33,.35))
def a33(t):
 rays(640,260,'d6336c','ff6f91',-t*.12)
 for i,(w,x) in enumerate([('acct',150),('star',400),('james',650),('acct2',900),('acct',1140)]):who(w,x,400-34*abs(sin(8*t+i*1.3)),86,'ask',.1,'win',.07*sin(7*t+i),flip=i>2)
 if t>105.1:punch(640,150,'INCREDIBLE!',118,gold,-.04,pop(105.19))
 for i in range(30):
  y=(i*97+t*330)%760-20;go((i*211)%1280,y,1,t*5+i);box(-9,-5,18,10,[cherry,W,'2f6bff',gold][i%4]);end()
def a34(t):
 on=t>107.6;box(0,0,1280,720,grad(0,0,0,720,'1c1140','2c1b63') if not on else grad(0,0,0,720,'3a56d8','6d8dff'))
 cast('star');boy(400,330+4*sin(4*t),150,'think' if not on else 'ask',.4,'talk' if not on else 'win',.04*sin(4*t));bulb(850,330,1.7*(1+.12*hit(107.65,.25)),on)
 if on:plate(850,620,'IDEA #1',70,gold,None,pop(107.7))
def a35(t):
 rays(640,340,'42277f','5a38ad',.07*t);cam(640,360,1+.07*m(108.7,109.7));cast('star');boy(640,330,190,'point',.2,'smug',.03*sin(4*t));end();plate(640,664,'THE MOST BASIC ONE',50,W,None,pop(108.83))
def a36(t):
 box(0,0,1280,720,grad(0,0,0,720,'ffe3a8','ffc46b'));who('acct',640,196,104,'ask',0,'shock',.09*sin(7*t));desk(500)
 q=(t-109.6)*1.9;k=int(q);f_=ease(q-k);sg=1 if k%2==0 else -1;x=250*sg*cos(pi*f_)
 L=[(640+x,430-90*sin(pi*f_),'IN',sea),(640-x,430+50*sin(pi*f_),'KEEP',cherry)]
 for X,Y,w,cc in sorted(L,key=lambda z:z[1]):go(X,Y+172,.98,.06*sin(9*t));rr(-110,-150,220,170,12,cc,EDGE,7);rr(-122,-166,244,40,8,cc,EDGE,6);label(0,-62,w,60,W,EDGE,8);end()
 for j in range(3):label([330,460,900][j],[190,90,150][j]-12*sin(5*t+j),'?',80,purple,W,8)
def a37(t):
 box(0,0,640,720,grad(0,0,640,720,'0fa37f','0a7a66'));box(640,0,640,720,grad(640,0,1280,720,'d92e58','a81c44'));
 if t>111.55:punch(320,190,'WHAT',70,W,0,pop(111.6));punch(320,278,'COMES IN',84,gold,0,pop(111.72))
 fly(6,-40,560,560,470,.9,120,.95)
 if t>112.15:go(640,250,pop(112.2));dot(0,0,82,W,EDGE,8);label(0,0,'≠',110,purple);end()
 if t>112.45:punch(960,190,'WHAT',70,W,0,pop(112.51));punch(960,278,'YOU KEEP',84,gold,0,pop(112.7));bill(960,520+8*sin(4*t),1.1*pop(112.7),-.1)
def a38(t):
 rays(640,360,'2b55c9','4f86ff',.1*t);punch(640,250,'$16,000',150,gold,-.03,pop(113.75))
 if t>115.05:punch(640,470,'= REVENUE',140,W,-.03,pop(115.2))
def a39(t):
 rays(640,320,'1668a8','2f8fd8',.08*t);desk(540);fly(7,-60,470,1340,470,.75,40,.95);register(640,440,1.45,m(117.3,117.55))
 go(640,440,1.45);label(0,-214,'$16,000',44,'5dff9b');end()
 who('james',1090,300,96,'hip',.5,'win',.04*sin(5*t),flip=True)
def a40(t):
 rays(640,340,'6b2140','8f2f55',-.08*t);u=m(118.9,119.3)
 who('james',470,226+4*sin(4*t),128,'ask',.3,'shock' if t>118.9 else 'talk',.06*sin(6*t))
 for sg in(-1,1):
  go(470+sg*76,566,1.25*max(.01,u),sg*.12);path([(-28,-6),(28,-6),(36,60),(0,84,-36,60),(-28,-6)],'fff6df',EDGE,6);line(-10,20,-14,50,'cfc3a8',5);line(12,20,14,52,'cfc3a8',5);end()
 if t>118.8:plate(960,250,'YOUR POCKET',56,W,None,pop(119.2),-.03)
 if t>119.35:
  fx=960+90*sin(3*t);fy=420+40*sin(5*t);w=abs(sin(26*t));go(fx,fy,1.6);ell(-15*w-4,-8,18*w+2,14,'e9dcc0',EDGE,3);ell(15*w+4,-8,18*w+2,14,'e9dcc0',EDGE,3);ell(0,0,5,14,'7a6a52',EDGE,3);end()
SC=[(31.35,a1),(32.6,a2),(34.25,a3),(35.5,a4),(37.42,a5),(39.72,a6),(41.9,a7),(44.15,a8),(47.08,a9),(49.75,a10),(51.1,a11),(52.72,a12),(54.66,a13),(57.12,a14),(58.45,a15),(61.45,a16),(63.0,a17),(65.6,a18),(66.95,a19),(70.3,a20),(72.45,a21),(75.8,a22),(78.45,a23),(80.45,a24),(82.9,a25),(84.4,a26),(88.25,a27),(92.12,a28),(95.95,a29),(97.95,a30),(102.0,a31),(103.62,a32),(106.65,a33),(108.72,a34),(109.62,a35),(111.5,a36),(113.7,a37),(116.12,a38),(118.18,a39),(120.3,a40)]
CUTS=[30.12]+[a for a,b in SC[:-1]]+[66.95,67.8,68.8,89.98,99.55,100.88]
D_=os.path.dirname(os.path.abspath(__file__))
for q_ in ('base2','parte_b','parte_c','parte_d','base3','parte_e','parte_f','parte_g'):
 p_=os.path.join(D_,q_+'.py')
 if os.path.exists(p_):exec(compile(open(p_).read(),q_,'exec'))
if SC:SC[-1]=(99999,SC[-1][1])
def render(i,width):
 global T
 t=i/30+OFF;T=warp(t) if t<30.12 else t
 s=cairo.ImageSurface(0,width,width*9//16);setup(s);c.scale(width/1280,width/1280);cast('star')
 if t<30.12:market(T)
 else:next(f for e,f in SC if t<e)(t)
 s.flush();return s
