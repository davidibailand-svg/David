# Mezcla ES: reutiliza los efectos EN con tiempos re-mapeados + efectos propios de las tomas nuevas
import re,sys,numpy as np
import escena
S=open('musica_en.py').read()
i=S.index("WARP=[(0,0)");head=S[:i].replace("out=np.zeros((round(34.4*R),2),np.float32);n=len(out)\n","")
exec(head)
W_EN=[(a,b) for a,b in __import__('ast').literal_eval(re.search(r'^WARP=(\[.*\])',S,re.M).group(1))]
END={}
# cada toma ES -> intervalo EN que muestra
def inv(at):
 r=[]
 for e0,fn,A,e1 in escena.SEG:
  if fn[:2]=='n_':continue
  n0=A[0][1];n1=escena.mapt([e0,fn,A,e1],e1-.02)
  if fn!='market' and at<30.12 or fn=='market' and at>=30.12:continue
  if n0-.02<=at<n1:
   ts=np.linspace(e0,e1,400);r.append(float(np.interp(at,[escena.mapt([e0,fn,A,e1],q) for q in ts],ts)))
 return r[:1]
_put=put;_on=[True];cnt=[0,0]
def put(at,x,pan=0):
 if not _on[0]:return _put(at,x,pan)
 q=inv(at);cnt[bool(q)]+=1
 for a in q:_put(a,x,pan)
E=lambda t:t   # tiempo de plantilla
body=S[i:];body=body[body.index("def E(t)"):];body=re.sub(r'^def E\(t\).*\n','',body,flags=re.M)
body=re.sub(r'^for at in \[1\.32.*zipfx.*\n','',body,flags=re.M);body=re.sub(r'^for k,at in enumerate\(\[30\.12.*\n fx\(at-\.12.*\n','',body,flags=re.M)
body=body[:body.index("import escena\n")]
exec(body)
for at,name,g,p,d in escena.SFX:
 if name=='hit':hit(at,g)
 else:fx(at,name,g,p,d)
print('efectos: descartados',cnt[0],'usados',cnt[1])
_on[0]=False
prev=-9
for k,s_ in enumerate(escena.SEG[1:]):
 a_=s_[0]
 if a_-prev>1.6:fx(max(0,a_-.12),['whoosh','whip','swoosh_up','whoosh'][k%4],[.12,.11,.07,.1][k%4],(-.4,.4,0)[k%3]);prev=a_
N='''12.5 pop_soft .2 -.2
12.9 marker .08 .2 .8
14.6 pop_soft .2 .2
33.8 clunk .16
34.3 pop_soft .2
34.6 crowd
36.7 pop_soft .18
37.05 pop_soft .18
37.8 chime .1
38.8 click .2 -.3
39.4 pop_soft .2
39.9 beep_print .1 -.3 .3
63.8 pop_soft .2
64.0 clunk .14
85.0 coin_drop .16
85.6 coin_drop .12 .2
86.5 pop_soft .14 -.3
86.8 pop_soft .14
87.1 pop_soft .14 .3
221.5 creak .14
222.6 paper_flip .16 -.3
223.6 paper_flip .16 .3
336.4 hit .45
336.8 pop_soft .18
348.0 kaching .16
348.7 pop_soft .16
360.9 whir .1 -.2
362.5 pop_soft .2
369.1 pop_soft .18
369.3 clunk .12
423.0 pop_soft .16 -.2
423.35 pop_soft .16
423.7 pop_soft .16 .2
424.2 boing .08
458.8 footsteps .08 -.2 1.6
460.6 clunk .14 .3
461.1 pop_soft .18
461.95 marker .09 0 .4
462.25 marker .09 0 .4
462.55 marker .09 0 .4
462.85 marker .09 0 .4
464.1 clunk .22
464.8 womp .1 0 .9
465.9 pop_soft .16 .3
471.2 pop_soft .16 -.3
471.7 pop_soft .16 .3
577.5 clunk .16 -.3
578.7 clunk .16 .3
579.7 pop_soft .18
580.75 pop_soft .18
581.6 pop_soft .18'''
for l in N.split('\n'):
 p=l.split();a=float(p[0])
 if p[1]=='crowd':crowd(a,1.8,.02)
 elif p[1]=='hit':hit(a,float(p[2]))
 else:fx(a,p[1],float(p[2]),float(p[3]) if len(p)>3 else 0,float(p[4]) if len(p)>4 else None)
exec(S[S.index("# automatic ducking"):])
