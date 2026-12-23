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
import escena
prev=509
for k,(a_,f_) in enumerate(escena.SC[:-1]):
 if a_>509 and a_-prev>1.4:fx(a_-.12,['whoosh','whip','swoosh_up','whoosh'][k%4],[.12,.11,.07,.1][k%4],(-.4,.4,0)[k%3]);prev=a_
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
out=out[510*R:]*.88
print(np.max(abs(out)))
with wave.open(sys.argv[2],'wb') as f:
 f.setparams((2,2,R,0,'NONE',''));f.writeframes((fade(np.clip(out,-.98,.98),.04)*32767).astype('<i2').tobytes())
