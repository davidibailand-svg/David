# Mezcla ES parte 2: efectos EN re-mapeados + efectos propios de las tomas nuevas
import sys,numpy as np
import escena
S=open('musica_en.py').read()
exec(S[:S.index("import escena\n")].replace("out=np.zeros((round(34.4*R),2),np.float32);n=len(out)\n",""))
def inv(at):
 for e0,fn,A,e1 in escena.SEG:
  if fn[:2]=='n_':continue
  n0=A[0][1];n1=escena.mapt([e0,fn,A,e1],e1-.02)
  if n0-.02<=at<n1:
   ts=np.linspace(e0,e1,400);return float(np.interp(at,[escena.mapt([e0,fn,A,e1],q) for q in ts],ts))
us=0;des=[]
for at,name,g,p,d in escena.SFX:
 if at<602.6:continue
 q=inv(at)
 if q is None:des.append(at);continue
 us+=1
 if name=='hit':hit(q,g)
 else:fx(q,name,g,p,d)
print('usados',us,'descartados',[a for a in des ])
prev=-9
for k,s_ in enumerate(escena.SEG[1:]):
 a_=s_[0]
 if a_-prev>1.6:fx(max(0,a_-.12),['whoosh','swoosh_up','whip','whoosh'][k%4],[.12,.07,.11,.1][k%4],(.4,-.4,0)[k%3]);prev=a_
N='''32.75 pop_soft .16
34.5 pop_soft .2 -.3
34.8 stamp .16 -.3
35.2 pop_soft .2 .3
35.5 stamp .16 .3
75.0 pop_soft .16
75.9 soda_pour .1 -.3 1
76.6 soda_pour .1 0 1
77.4 chime .1
108.0 pop_soft .16
110.8 clunk .16 -.4
111.8 clunk .16
112.9 clunk .16 .4
114.0 clunk .16
114.5 clunk .16 .4
114.8 hit .5
142.4 pop_soft .16
159.3 pop_soft .16
160.3 pop_soft .16
161.8 pop_soft .16 -.4
162.05 pop_soft .16
162.3 pop_soft .16 .4
163.0 pop_soft .14
164.2 hit .4
215.4 pop_soft .18
217.2 pop_soft .16
219.2 clunk .2 .2
219.4 stamp .18
244.0 pop_soft .16
244.9 pop_soft .16
246.15 click .14 -.4
246.3 click .14 -.2
246.45 click .14
246.6 click .14 .2
246.75 click .14 .4
246.95 hit .5
276.2 pop_soft .14 -.2
276.5 pop_soft .14
276.8 pop_soft .14 .2
278.0 pop_soft .16
279.9 stamp .18
310.4 riser .08 0 1.1
311.9 pop_soft .14
312.2 pop_soft .12 -.2
312.5 pop_soft .12 .2
314.2 pop_soft .18
316.0 pop_soft .16 .3
316.9 error .1 .3
318.1 hit .45
318.7 clunk .12 -.3
318.85 clunk .12
319.0 clunk .12 .3
319.6 pop_soft .16
321.4 pop_soft .16
321.9 coin_drop .12
322.9 coin_drop .1 .2
324.0 pop_soft .18
326.7 bill_count .12 0 1.2
328.0 hit .35
329.4 hit .4
329.8 pop_soft .16
373.3 paper_slap .16 .3
373.9 pop_soft .16
376.4 pop_soft .16
377.1 pop_soft .18
425.4 pop_soft .16
426.1 error .1
439.3 pop_soft .16
439.6 chime .09
440.2 womp .09 0 .8
464.2 pop_soft .16
468.2 clunk .16 -.3
468.7 coin_drop .13 -.3
469.6 clunk .16 .3
469.9 tick .16 .3
470.3 tick .14 .3
494.0 pop_soft .16
494.6 clunk .18 .2'''
for l in N.split('\n'):
 p=l.split();a=float(p[0])
 if p[1]=='crowd':crowd(a,1.8,.02)
 elif p[1]=='hit':hit(a,float(p[2]))
 else:fx(a,p[1],float(p[2]),float(p[3]) if len(p)>3 else 0,float(p[4]) if len(p)>4 else None)
exec(S[S.index("# automatic ducking"):].replace("out=out[510*R:]*.88","out=out*.88"))
