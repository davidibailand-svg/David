# Version ES (LatAm): reutiliza las tomas EN con tiempos nuevos (mapa.txt), textos (textos.txt) y tomas nuevas (nuevas.py)
import os
D_=os.path.dirname(os.path.abspath(__file__));_rd=lambda f:open(os.path.join(D_,f)).read()
_src=_rd('base1.py')
_i=_src.index("CUTS=[30.12]");_src=_src[:_i]
def _p(s,L):
 for a,b in L:
  assert a in s,('PARCHE',a);s=s.replace(a,b)
 return s
_src=_p(_src,[("round(18*m(","round(20*m("),("[5,57,575,5750]","[2,26,260,2600]"),("n=min(3,max(0,int((t-96.35)","n=min(2,max(0,int((t-96.35)"),("sign=('FOR','SALE')","sign=('SE','VENDE')"),("go(860,y,1.1);path([(0,120)","go(960,y,1.1);path([(0,120)"),("'$16'+',000'*(1+n) if t>96.3 else '$16,000'","'$7,500'+',000'*n"),("int(4000*m(99.6","int(5000*m(99.6"),("'$4',-.05);plate(380,610,'4,000'","'$1.50',-.05);plate(380,610,'5,000'"),("('$4',gold,170)","('$1',gold,170)"),("'START A',46,purple);label(0,-152,'BUSINESS'","'START A',46,purple);label(0,-152,'NEGOCIO'"),("shop(640,640,1.7,0,'BUSINESS')","shop(640,640,1.7,0,'NEGOCIO')"),
 ("def talk():return float(min(.95,_e[min(len(_e)-1,int(T*30))]))","TE=0\ndef talk():return float(min(.95,_e[min(len(_e)-1,int(TE*30))]))"),("('acct',150),('star',400),('james',650),('acct2',900),('acct',1140)","('ana',150),('acct',400),('james',650),('mia',900),('acct2',1140)")])
exec(compile(_src,'base1','exec'))
_b=''.join(_rd(f+'.py')+'\n' for f in('base2','parte_b','parte_c','parte_d','base3','parte_e','parte_f','parte_g')).replace('SC=[];SFX.clear()\n','')
_b=_p(_b,[("ic(n,x,y-14,.62*k*(1+","ic(n,x,y-(4 if n=='term' else 14),(.44 if n=='term' else .62)*k*(1+"),("plate(900,480,'COST TO MAKE'","plate(900,510,'COST TO MAKE'"),
 ("stampx(640,330,'NO CASHIERS',104,242.8)","stampx(640,615,'NO CASHIERS',84,242.8,cherry,-.04)"),("path([(-6,-150),(0,-190)],None,EDGE,5);rr(-120,-120,240,220,16,gold","rr(-120,-120,240,220,16,gold"),("f'{n} DAYS'","f'{n} DÍAS'"),
 ("punch(320,330,'PROFIT',120","punch(290,340,'PROFIT',120"),("(491.6,3,'CARD')","(491.6,3,'TARJETA')"),("fly(5,560,360,900,360","fly(5,700,360,930,360"),("punch(990,340,'$1B+',170,gold,-.04,pop(463.0))","punch(1000,290,'+$1,000',124,gold,-.03,pop(463.0));punch(1000,420,'MILLONES',84,W,-.03,pop(463.2))"),
 ("plate(560,640,'CASH = OXYGEN',58","plate(480,650,'CASH = OXYGEN',50"),("punch(640,150,'$15 A WEEK',120","punch(640,104,'$15 A WEEK',120"),("bag(880,520,1.9*pop(533.0)","bag(880,570,1.55*pop(533.0)"),("n=1.30*m(196.9","n=.50*m(196.9"),("n=5750*m(","n=2600*m("),("n=int(2130*m(299.3,300.8));label(640,310,f'≈ {n:,}'","n=int(2600*m(299.3,300.8));label(640,310,f'{n:,}'"),
 ("n=int(82*m(305.2,306.4));[taco(100+(i%14)*84,470+(i//14)*42,.24)","n=int(100*m(305.2,306.4));[taco(70+(i%20)*60,482+(i//20)*46,.2)"),("i<82 else sea","i<100 else sea"),("if t>329.6:punch(800,640,'CLEAN MARGIN',84,'9ff0c8',-.02,pop(329.9))","if t>332.6:punch(800,640,'CLEAN MARGIN',84,'9ff0c8',-.02,pop(332.7))"),
 ("[coin(960+(j%2)*120,480-j*70,62*pop(248.8+j*.12),'$',sea) for j in range(4)]","coin(985,370,108*pop(248.8),'$',sea)"),
 ("'$15',22,purple","'$5.50',17,purple"),("f'${15*n}'","f'${5.5*n:.0f}'"),("n=4.8*m(582.0,583.4);punch(640,430,f'${n:.1f} BILLION',130","n=4800*m(582.0,583.4);punch(640,430,f'${n:,.0f} MILLONES',112"),
 ("punch(640,470,'COSTS',130,W,-.03,pop(266.4))","punch(640,470,'VARIABLES',130,W,-.03,pop(266.4))"),("'VARIABLE',150","'COSTS',150"),("punch(640,280,'FIXED',150,W,0,pop(279.75));punch(640,440,'COSTS',130","punch(640,280,'COSTS',150,W,0,pop(279.75));punch(640,440,'FIXED',130"),
 ("bg(nightstreet);rr(330,60,620,560,10,'7a3f8a'","bg(playa);rr(330,60,620,560,10,'e8875a'"),("bg(office2);[who(['acct','acct2'][i%2],130+i*170","bg(planta);[who(['worker','ana','worker','mia'][i%4],130+i*170"),
 ("punch(960,280,'CASH',120,W,-.03,pop(410.55));punch(960,420,'FLOW',120","punch(1000,280,'FLUJO DE',104,W,-.03,pop(410.55));punch(1000,420,'EFECTIVO',104"),
 ("punch(890,280,'WHAT',120","punch(890,280,'¿QUÉ',120"),("shop(640,640,2.0,0,'BUSINESS')","shop(640,640,2.0,0,'NEGOCIO')"),("'MONTH 1',.5" if False else "'YEAR 5'","'YEAR 5'"),
 ("label(241+j*134,70,q,34,W) for j,q in enumerate('SMTWTFS')","label(241+j*134,70,q,34,W) for j,q in enumerate('DLMMJVS')"),("(180,cherry,'')" if False else "'SALES',46,gold,None,1)","'SALES',46,gold,None,1)")])
_b=_p(_b,[("'ONE','MONDAY',56","'UN','LUNES',72"),("shop(320,560,1.3,2,'CHEAP')","shop(320,560,1.3,2,'BARATO')"),("'COPY %d'%(j+1)","'COPIA %d'%(j+1)"),
 ("bg(sunset);water(500,220)","bg(tarde);water(500,220)"),("else:bg(sunset);rr(360,150,560,320","else:bg(tarde);rr(360,150,560,320"),("label(640,350,'BUSINESS',58,gold)","label(640,350,'RAÍCES',58,gold)"),
 ("plate(660,180,'RENT',54,W,None,pop(751.5));plate(660,620,'+ ROYALTIES',50,gold,None,pop(752.5))","plate(660,620,'+ ROYALTIES',50,gold,None,pop(751.5));plate(660,180,'RENT',54,W,None,pop(752.5))"),
 (".7*pop(794.8),'– 25¢'",".7*pop(797.3),'– 25¢'"),("rr(-240,-50,480,96,10,gold,EDGE,7);label(0,-2,'OWNED OR LEASED LAND',28","rr(-340,-50,680,96,10,gold,EDGE,7);label(0,-2,'OWNED OR LEASED LAND',40"),("plate(x,540,w,34,W,None,k)","plate(x,540,w,29,W,None,k)"),("1.8,.05,'LOAN','ff9aa8'","1.8,.05,'$','ff9aa8'"),("punch(400,650,'RAZORS',64","plate(640,80,'GILLETTE',56,W,None,pop(636.7));punch(400,650,'RAZORS',64")])
_b=_p(_b,[("plate(180,640,'1',60,W,None,1);plate(960,650,'TENS OF THOUSANDS',46,gold,None,pop(865.0));",""),
 ("plate(640,120,'PRICE = PROFIT × ?',62,W,None,pop(893.7))","None\n plate(640,120,'EE. UU.: MÁS DATOS PÚBLICOS',50,W,None,pop(890.9))"),
 ("plate(890,240,'QUIETER…',62","plate(960,240,'QUIETER…',48"),("plate(890,390,'MORE IMPORTANT',54","plate(960,390,'MORE IMPORTANT',48"),("tag(900,340,1.8*pop(884.3)","tag(960,340,1.6*pop(884.3)"),
 ("punch(930,300,'≈ 2/3',170","punch(975,300,'≈ 2/3',140"),("plate(930,450,'OF THE PROFIT',46","plate(975,450,'OF THE PROFIT',40"),("stampx(640,370,'A JOB',150","stampx(640,410,'A JOB',112"),("w,[54,34][j]","w,[54,29][j]"),
 ("plate(330,90,'HE STOPS',50","plate(330,90,'HE STOPS',42"),("plate(870,130,'IT STOPS',50","plate(880,130,'IT STOPS',42"),
 ("bg(city,5);truck(330,650,.95,0,'james','win');truck(950,650,.95,0,'ana','win');[bill((i*331)%1280,((i*137+t*300)%560)-60,.6,i+t*2) for i in range(12)]","bg(city,5);[bill((i*331)%1280,((i*137+t*300)%560)-60,.6,i+t*2) for i in range(12)];truck(330,650,.95,0,'james','win');truck(950,650,.95,0,'ana','win')"),
 ("'$80,000 A YEAR'","'$40,000 AL AÑO'"),("'$160,000'","'$80 MIL'"),("'$240,000'","'$120 MIL'"),("'$80,000','?',919.8","'$40,000','?',919.8"),
 ("(934.1,'SIGNED CONTRACTS'),","(934.1,'SIGNED CONTRACTS'),(934.8,'CUENTAS EN ORDEN'),"),("y=180+j*124","y=162+j*104"),
 ("plate(980,250,'THE MOST',52","plate(980,250,'LO',52"),("n=int(82*m(993.2,994.4));[taco(100+(i%14)*84,470+(i//14)*42,.24)","n=int(100*m(993.2,994.4));[taco(88+(i%17)*69,462+(i//17)*42,.22)"),
 ("tag(900,250,1.0,'$15',-.04);punch(965,400,'WORTH $500+',68","tag(930,250,1.25,'$5.50',-.04);punch(950,400,'≈ $280 AL AÑO',68")])
_cf=_b[_b.index(" for i in range(40):\n  y=(i*97+t*300)%760-20;go((i*211)%1280+20*sin(t*3+i)"):_b.index(" if t>1064.6:box(0,0,1280,720")]
_b=_b.replace(_cf,'').replace(" rays(640,420,'ff9f1a','ffd45c',.1*t)\n"," rays(640,420,'ff9f1a','ffd45c',.1*t)\n"+_cf)
exec(compile(_b,'partes','exec'))
exec(compile(_rd('nuevas.py')+'\n'+_rd('nuevas2.py'),'nuevas','exec'))
# ---- textos en español con autoajuste ----
TX={}
for l_ in _rd('textos.txt').split('\n'):
 if '=>' in l_:k_,v_=l_.split('=>');TX[k_]=v_
FALTA=set();ES_=set(TX.values())
def tr(s):
 if s in TX:return TX[s]
 if s not in ES_ and any(q.isalpha() for q in s):FALTA.add(s)
 return s
MAXW={'LOSS':118,'TICKET':90,'WEEK 1':150,'WEEK 2':150,'TARJETA':104,'ADD MONEY':172,'LOAN':140,'RESTAURANT':236,'PARTS':250,'YOU':176,'OWNED OR LEASED LAND':620,'HEY, JAMES!':286,'CALLING…':180,'WOULD YOU SELL?':400,'EXACT RECIPE':290,'MONDAY SHOPPING':290,'CLEAN THE GRIDDLE':290,'PROPANE OUT?':290,'RECIPES':200,'JOB CONTRACT':440,'“HUGE NUMBERS”':480,'BUSINESS A':176,'BUSINESS B':176,'MARGIN?':150,'CASH?':150,'WHO?':150,'PRICE?':150,'MOAT?':150,'COSTS?':150,'90% OFF':330,'FOR SALE':220,'SOLD':270,'60 DAYS':300}
PMAX={'$30M':850,'$30M – $40M':900,'PROFIT':440,'FLUJO DE':400,'EFECTIVO':440}
def _w(s,z):
 c.select_font_face('DejaVu Sans',0,1);c.set_font_size(z);return c.text_extents(s).width
_label,_tl,_plate,_punch,_stampx,_pl=label,tl,plate,punch,stampx,pl
def label(x,y,s,size,f,k=None,b=2,font='DejaVu Sans'):
 q=TX.get(s,s)
 if s in MAXW:size*=min(1,MAXW[s]/_w(q,size))
 elif q!=s and len(q)>len(s):size*=min(1,max(_w(s,size)*1.12,size*2.6)/max(1,_w(q,size)))
 tr(s);_label(x,y,q,size,f,k,b,font)
def tl(x,y,s,size,f):_tl(x,y,tr(s),size,f)
def _lim(x):return 2*min(x,1280-x)-26 if 60<x<1220 else 9999
def plate(x,y,txt,size=46,col=W,tc=None,s=1,a=0):
 q=tr(txt);L=_lim(x);w=len(q)*size*.72+56
 if w>L:size*=max(.3,(L-56)/(w-56))
 _plate(x,y,q,size,col,tc,s,a)
def punch(x,y,txt,size,col=W,a=-.045,s=1):
 q=tr(txt);L=min(PMAX.get(txt,9999),(_lim(x)-10)*.93);w=_w(q,size)+size*.12
 if w>L:size*=L/w
 _punch(x,y,q,size,col,a,s)
def stampx(x,y,txt,size,t0,col=cherry,a=-.13):
 q=tr(txt);L=_lim(x)-10;w=len(q)*size*.76+56
 if w>L:size*=max(.3,(L-56)/(w-56))
 _stampx(x,y,q,size,t0,col,a)
def pl(w,h,row,txt,val,t0,col='26386b',size=38):
 q=tr(txt);v=TX.get(val,val);L=w-125-(_w(v,size)+20 if v else 0);u=_w(q,size)
 _pl(w,h,row,q,v,t0,col,size*min(1,L/max(1,u)))
def pad(x,y,w,h,title=None,a=-.025,s=1,_o=pad):
 if title:
  q=TX.get(title,title);k=_w(q,40)
  if k>w-120:q=q
 _o(x,y,w,h,title,a,s)
_bars,_cal=bars,cal
def bars(x,y,w,h,f,txt,t0,tc=W,s=48):
 q=tr(txt);k=min(1,w*1.4/max(1,_w(q,s*.62))) if q else 1;_bars(x,y,w,h,f,q,t0,tc,s*k)
def cal(x,y,s,a_,b_,sz=104):
 q=tr(a_);k=min(1,158/_w(q,34));_h=globals()['label']
 globals()['label']=lambda X,Y,S,Z,*a,**kw:_h(X,Y,S,Z*k if Z==34 else Z,*a,**kw)
 try:_cal(x,y,s,q,b_,sz)
 finally:globals()['label']=_h
# ---- linea de tiempo ----
SEG=[]
for l_ in _rd('mapa.txt').split('\n'):
 l_=l_.split('#')[0].split()
 if not l_:continue
 e0,fn,n0=float(l_[0]),l_[1],float(l_[2]);A=[(e0,n0)]+[tuple(map(float,q.split('>'))) for q in l_[3:]]
 if fn[:2]=='n_':A=[(e0,e0)]
 assert all(p[0]<q[0] and p[1]<=q[1] for p,q in zip(A,A[1:])),l_
 SEG.append([e0,fn,A])
DUR=len(_x)/_v.getframerate();frames=int(DUR*30)
for j,s_ in enumerate(SEG):s_.append(SEG[j+1][0] if j+1<len(SEG) else DUR+1)
def mapt(s_,t):
 A=s_[2]
 if t>=A[-1][0]:return A[-1][1]+t-A[-1][0] if s_[1]!='market' or len(A)<2 else A[-1][1]+(t-A[-1][0])*.5
 return float(np.interp(t,[p[0] for p in A],[p[1] for p in A]))
def render(i,width):
 global T,TE
 TE=i/30;s_=next(q for q in SEG if TE<q[3]);T=mapt(s_,TE)
 s=cairo.ImageSurface(0,width,width*9//16);setup(s);c.scale(width/1280,width/1280);cast('star')
 globals()[s_[1]](T);s.flush();return s
