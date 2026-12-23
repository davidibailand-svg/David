import wave,numpy as np,json
def rd(f):
    w=wave.open(f);x=np.frombuffer(w.readframes(10**9),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768;return x,w.getframerate()
m,r=rd('mix_raw.wav');v,rv=rd('voz.wav');v=np.interp(np.arange(len(m))/r,np.arange(len(v))/rv,v)*1.4;f=m-v
rms=lambda x:np.sqrt(np.mean(x**2))+1e-9
W=json.load(open('../negocios18/words.json'));bad=[]
for w in W:
    if w['start']>509.5:break
    a,b=int(w['start']*r),int(w['end']*r);q=20*np.log10(rms(f[a:b])/rms(v[a:b]))
    if q>-7:bad.append((round(float(q),1),w['word'],round(w['start'],1)))
print(len(bad),sorted(bad,reverse=True)[:12],'fx-voice dB',round(float(20*np.log10(rms(f)/rms(v))),1))
