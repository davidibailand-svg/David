import sys
import numpy as np, subprocess, wave
from scipy.signal import butter,sosfilt
R=44100
v=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(R),'-f','f32le','-']),np.float32)
rng=np.random.default_rng(248)
n=len(v)
def put(at,x,pan=0):
 a=round(at*R); b=min(a+len(x),n)
 if b>a: out[a:b]+=x[:b-a,None]*np.sqrt([1-pan,1+pan])
def time(d):return np.arange(round(d*R))/R
def tone(at,f,d,amp=.04,p=0,h=0,slow=False):
 t=time(d); a=2*np.pi*f*t
 y=np.sin(a)+h*(np.sin(2*a+.15)+.45*np.sin(3*a+.3)+.33*np.sin(4.01*a))
 env=np.minimum(1,t/(.024 if slow else .003))*np.exp(-t*(3.7 if slow else 5.4)/d)*np.minimum(1,(d-t)*60)
 put(at,y*env*amp,p)
def slide(at,f,g,d=.15,amp=.06,p=0,b=3):
 t=time(d);ph=2*np.pi*(g*t+(f-g)*d/b*(1-np.exp(-b*t/d)))
 put(at,amp*np.sin(ph)*np.minimum(1,400*t)*np.exp(-t/d*4.5)*np.minimum(1,(d-t)*70),p)
def dust(at,d,lo,hi,amp=.016,p=0,mode=0):
 t=time(d)
 x=sosfilt(butter(2,[lo,hi],fs=R,btype='bandpass',output='sos'),rng.normal(size=len(t)))
 env=[lambda: np.exp(-6*t/d),lambda: np.sin(np.pi*t/d)**2,lambda: np.exp(-2.8*t/d)*(.72+.24*np.sin(t*26)+.16*np.sin(t*45))][mode]()
 put(at,amp*x/(1e-8+np.std(x))*env*np.minimum(1,t*380)*np.minimum(1,40*(d-t)),p)
def hz(m):return 440*2**((m-69)/12)
out=np.zeros((n,2),np.float32)
C=[36,52,55,59,62]; A=[33,52,55,60,64]; F=[41,53,57,60,64]; G=[43,53,55,59,62]; D=[38,53,57,60,65]; E0=[40,52,56,59,62]
def play(a,b,bpm,chords,mood):
 dt=60/bpm
 for i,at in enumerate(np.arange(a,b,dt*4)):
  co=chords[i%len(chords)]
  def key(pos,mid,d,vol,pan,h=.23):
   start=at+dt*pos
   if start<b-.09:tone(start,hz(mid),min(b-start,d*dt),vol,pan,h,mood=='soft')
  if mood=='soft':
   key(0,co[0]+12,4,.031,-.18)
   for j in range(1,4):key(j*.10,co[j],3.68,.013,.28)
   for j,idx in enumerate([[2,4,3,1],[1,3,2,4],[1,3,4,3],[2,1,2,1]][i%4]):
    key([0,.75,1.5,2.5][j],co[idx]+12,3,.021,-.35,.1)
   continue
  big=mood=='ring'
  for j in ([0,1.5,2,3.5] if big else [0,2]):
   key(j,co[0]+(7 if j==2 else 0),1.26,.044,-.03,.44)
   if at+dt*j<b-.16:slide(at+j*dt,137,58,.21,.052 if big else .025)
  for j in ([.5,1.75,2.5,3] if i%2 else [.5,1,2.5]):
   for k in range(1,4):key(j+.012*k,co[k]+(0 if big else 12),.72,.012,.43,.27)
  for j in range(8):
   when=at+j*.5*dt
   if when<b-.13:
    dust(when,.065,6400,11200,.004 if j%2 else .002,-.28)
    if j in (2,6):dust(when,.135,850,4800,.015 if big else .007,.24)
  mel=[[4,3,2,1],[2,3,4],[1,2,3,2],[3,2],[4,3,1],[2,3,1,2],[3,4,2],[2,1]][i%8]
  for j,k in enumerate(mel):key([0,.75,1.5,3][j],co[k]+12,.87,.023,-.38,.24)
def zipfx(at,d=.32):
 dust(at-d*.65,d,280,1600,.018,-.35,1);dust(at-d*.46,d,170,790,.02,.39,1)
def hit(at,s=1):
 slide(at,187,44,.37,.17*s);dust(at,.31,85,660,.063*s);dust(at+.03,.18,1550,6750,.014*s,.2)
def bell(at,f,g=.05,d=.45):
 for ratio,r in [(1,1),(2.008,.45),(3.19,.22)]:tone(at,f*ratio,d,g*r,.15,.06)
def cut(x,a,b):
 return x[round(a*R):round(b*R)]
def fade(x,dt=.006):
 y=x.copy();k=round(dt*R)
 f=np.linspace(0,1,k)[:,None];y[:k]*=f;y[-k:]*=f[::-1];return y
def say(s,a,b,vol=1):
 put(s,fade(cut(v,a,b))*vol*1.37)
out=np.zeros((round(34.4*R),2),np.float32);n=len(out)
n=len(v);out=np.zeros((n,2),np.float32)
WARP=[(0,0),(1.36,1.32),(2.62,2.70),(3.66,4.02),(6.10,6.13),(7.50,7.64),(10.42,10.38),(11.50,11.58),(13.60,13.74),(15.20,15.56),(17.15,17.40),(17.86,17.52),(18.42,18.52),(20.30,20.10),(20.92,21.395),(22.30,23.29),(25.20,25.31),(27.36,27.19),(28.72,28.47),(28.97,28.65),(29.25,29.01),(30.1,30)]
def E(t):return float(np.interp(t,[y for x,y in WARP],[x for x,y in WARP]))  # template time -> English voice time
for at in [1.32,2.7,4.02,6.13,7.64,10.38,11.58,13.74,15.56,17.52,20.1,21.395,23.29,25.31,27.19,28.47]:zipfx(E(at))
for at in [4.05,17.53,18.54,21.43,23.53,28.7,29.05]:hit(E(at),.5)
hit(0,.4)
for j in range(3):
 bell(E(4.15)+.096*j,hz([76,79,84][j]))
 slide(E(7.77+.51*j),220+j*60,435+j*112,.43,.061)
for j in range(9):dust(E(6.22+j*.143),.11,2200,7900,.016)
for j in range(4):bell(E(11.62+j*.29),hz(67+3*j),.03)
for j in range(8):dust(E(13.89)+j*.047,.092,2200,5900,.014)
slide(E(20.24),508,148,.44,.06)
dust(E(23.66),1.6,80,240,.026,0,1)
bell(E(24.72),1175,.045)
bell(E(26),987,.052);bell(E(26)+.115,1318,.049)
tone(E(28.65),146,.4,.083,0,.45)
tone(E(29.01),110,.8,.082,0,.56)

# ---------- 0:30 - 2:00 : real foley samples + synth ----------
import os
F_='/home/user/stickstory/StickStory-Pack/00-setup/engine/public/'
_c={}
def smp(name):
 if name not in _c:
  p=F_+('sfx_foley/' if os.path.exists(F_+'sfx_foley/'+name+'.wav') else 'sfx/')+name+'.wav'
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(R),'-f','f32le','-']),np.float32);_c[name]=x/np.max(np.abs(x))
 return _c[name]
def fx(at,name,g=.2,p=0,d=None,sp=1):
 x=smp(name)
 if sp!=1:x=np.interp(np.arange(0,len(x),sp),np.arange(len(x)),x)
 if d:x=x[:int(d*R)].copy();k=int(.06*R);x[-k:]*=np.linspace(1,0,k)
 put(at,x*g,p)
for k,at in enumerate([30.12,32.6,34.25,37.42,39.72,41.9,44.15,47.08,49.75,52.72,57.12,58.45,63.0,65.6,66.95,67.8,68.8,72.45,75.8,78.45,80.45,82.9,84.4,88.25,89.98,92.12,95.95,97.95,99.55,103.62,106.65,109.62,111.5,113.7,116.12,118.18]):
 fx(at-.12,'whoosh' if k%3 else 'whip',.13,(-.4,.4,0)[k%3])
P=lambda *ts:[fx(q,'pop_soft',.22,(-.3,.3)[i%2]) for i,q in enumerate(ts)]
hit(30.2,.55)
fx(31.45,'typewriter',.13,.2,1.1);fx(31.6,'paper_flip',.14,-.3);fx(32.05,'paper_flip',.12,.3)
fx(32.7,'bill_count',.16,.2);fx(33.4,'money_rustle',.18,-.2)
fx(34.52,'beep_print',.18,.2,.35)
slide(36.42,900,160,.5,.05);hit(36.95,1.15);fx(36.95,'clunk',.3);fx(37.12,'clunk',.12)
def crowd(a,d,g):
 dust(a,d,500,2600,g,0,1);[dust(a+rng.random()*d*.9,.05,900,4200,g*1.3,rng.random()-.5) for _ in range(int(d*26))]
crowd(37.6,2.0,.028);fx(37.8,'chime',.14)
for j in range(9):fx(39.95+j*.2,'tick',.11,.25,.2)
bell(41.1,1568,.05)
fx(42.95,'stamp',.3);fx(43.56,'marker',.22);fx(43.82,'chime',.1)
slide(44.7,320,760,.5,.04);fx(45.74,'clunk',.28);bell(45.85,1175,.05);bell(45.95,1568,.05);P(45.95)
for j in range(9):dust(47.2+j*.35,.05,180,900,.03,(-.2,.2)[j%2])
for j in range(4):fx(48.0+j*.28,'pop_soft',.2,-.4+.27*j,None,.9+.1*j);bell(48.02+.28*j,hz(76+[0,3,7,12][j]),.03)
slide(49.85,300,520,1.0,.03)
for j in range(5):dust(51.2+j*.31,.05,180,900,.03,(-.2,.2)[j%2])
bell(51.7,1318,.04);bell(51.82,1046,.04)
for j in range(17):tone(52.86+j*.055,300+j*34,.07,.03,-.5+j*.06)
bell(53.9,1568,.045)
P(55.82,56.12);slide(57.2,110,70,1.0,.06)
for q in (60.0,60.84):fx(q,'chime',.13);P(q)
fx(61.5,'paper_slap',.22);fx(61.86,'stamp',.34);fx(63.08,'paper_slap',.2);fx(63.44,'error',.12)
P(66.35,66.42);fx(67.05,'city_night',.06,0,.7);P(67.05)
for j in range(5):fx(67.86+j*.14,'click',.16,.1)
P(69.0);crowd(68.9,1.2,.012)
fx(70.5,'marker',.11,.3);fx(71.9,'creak',.14,.3,.4);slide(72.0,260,1100,.4,.05)
for j in range(9):fx(72.8+j*.24,'click',.09,-.5+j*.12)
P(73.3);bell(74.95,1318,.05);bell(75.05,1760,.05)
fx(76.2,'riser',.12);hit(77.58,.7);fx(77.6,'chime',.18)
slide(78.96,1200,240,.22,.05);fx(79.18,'clunk',.24);P(79.2)
fx(81.2,'clunk',.1,.3);P(82.05);bell(82.1,1568,.035)
fx(83.0,'hiss',.12,0,1.2);P(83.0,83.3);[fx(83.25+j*.05,'pop_soft',.1,-.5+j*.14,None,1.2) for j in range(8)]
fx(85.1,'freeze',.13);fx(86.12,'stamp',.34);P(86.95,87.15,87.35)
for j in range(4):fx(88.6+j*.33,'pop_soft',.13,.5-j*.25,None,1.25)
tone(89.0,147,.6,.05,0,.5);P(90.4);fx(90.4,'error',.07)
for j in range(4):
 fx(92.72+j*.8,'pop_soft',.17,-.4+.25*j,None,.85+.08*j);bell(92.74+j*.8,hz(67+j*3),.035)
P(94.5,94.7)
for j in range(3):fx(96.35+j*.16,'click',.22,.1);bell(96.35+.16*j,hz(72+j*5),.045)
hit(96.8,.6)
fx(98.3,'paper_flip',.18,-.3);bell(98.35,1318,.035);fx(98.6,'hiss',.07,.3,.9)
for j in range(16):fx(99.62+j*.056,'click',.12,-.4+.05*j,None,1+.03*j)
bell(100.55,1568,.05);P(100.98,101.15)
fx(102.3,'kaching',.17);hit(102.33,.6);fx(102.5,'money_rustle',.14)
crowd(103.8,2.6,.03);P(105.2);hit(105.2,.35)
tone(106.9,196,.5,.04,0,.5);fx(107.6,'click',.3);bell(107.66,1318,.06);bell(107.76,1976,.05);P(107.72)
fx(108.83,'pop_soft',.18)
for j in range(4):slide(109.65+j*.5,240+60*(j%2),520,.3,.04,(-.3,.3)[j%2]);fx(109.98+j*.5,'clunk',.1,(-.3,.3)[j%2])
P(111.6,111.72);fx(111.75,'money_rustle',.16,-.4);hit(112.2,.5);P(112.52,112.7);fx(112.72,'womp',.07,.3,1.0)
P(113.75);hit(115.22,.6);fx(115.24,'chime',.15)
fx(116.25,'bill_count',.15,-.1);fx(117.93,'kaching',.24)
slide(118.92,420,180,.3,.05);fx(119.2,'pop_soft',.22);fx(119.36,'womp',.13)
for j in range(12):dust(119.4+j*.075,.04,300,1500,.012,.3)
import escena
prev=0
for k,(a_,f_) in enumerate(escena.SC[:-1]):
 if a_>120.2 and a_-prev>1.4:fx(a_-.12,['whoosh','whip','swoosh_up','whoosh'][k%4],[.12,.11,.07,.1][k%4],(-.4,.4,0)[k%3]);prev=a_
for at,name,g,p,d in escena.SFX:
 if name=='hit':hit(at,g)
 else:fx(at,name,g,p,d)
# automatic ducking: effects stay at least 9 dB under the voice while it speaks
h=int(.01*R);k=len(v)//h
ev=np.sqrt(np.mean((v[:k*h].reshape(k,h)*1.4)**2,1));ef=np.sqrt(np.mean(out[:k*h].mean(1).reshape(k,h)**2,1))+1e-7
ev=np.convolve(ev,np.ones(9)/9,'same');ef=np.convolve(ef,np.ones(5)/5,'same')
gd=np.where(ev>.03,np.minimum(1,ev*.35/ef),1.0)
gd=np.array([gd[max(0,q-4):q+5].min() for q in range(k)]);gd=np.convolve(gd,np.ones(7)/7,'same');gd[:4]=gd[4];gd[-4:]=gd[-5]
out[:k*h]*=np.repeat(gd,h)[:,None]
out[:len(v[:n])]+=v[:n,None]*1.4
print(np.max(abs(out)))
with wave.open(sys.argv[2],'wb') as f:
 f.setparams((2,2,R,0,'NONE',''));f.writeframes((fade(np.clip(out,-.98,.98),.04)*32767).astype('<i2').tobytes())
