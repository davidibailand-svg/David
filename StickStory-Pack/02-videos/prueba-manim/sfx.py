import numpy as np,wave,json
sr=48000;N=int(14.23*sr);o=np.zeros(N);r=np.random.default_rng(4)
def put(t,s,g):
    i=int(t*sr);s=s[:N-i];o[i:i+len(s)]+=g*s
def pop(f,d=.09): t=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*(f*t+f*1.2*t*t))*np.exp(-t*45)
def aire(d): 
    n=int(d*sr);x=np.convolve(r.normal(size=n),np.ones(14)/14,'same');return x*np.sin(np.pi*np.arange(n)/n)**2
put(.32,pop(420,.16),.16);put(2.1,pop(520),.09);put(3.45,aire(.35),.22)
for k in range(24): put(3.8+k*.05,pop(620+k*14,.05),.045)
for t0 in(5.66,7.94):
    put(t0,pop(300,.16),.13);put(t0+.62,aire(1.0),.3)
    for k in range(12): put(t0+.65+k*.075,pop(560-k*18,.05),.04)
put(10.52,aire(.5),.22)
for f,d in((784,0),(1047,.12),(1319,.24)): t=np.arange(int(.7*sr))/sr;put(11.25+d,np.sin(2*np.pi*f*t)*np.exp(-t*6),.07)
w=wave.open('sfx.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes());w.close()
