import json,re,subprocess,os,sys
A='vo.wav'; T=[p.strip() for p in open('script.txt').read().split('\n') if p.strip()]
AL='../../00-setup/tools/voice/align.py'
tok=lambda l:[w.rstrip('.-') for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*",l.replace('(',' ').replace(')',' ')) if w.rstrip('.-')]
def sil():
    log=subprocess.run(['ffmpeg','-hide_banner','-i',A,'-af','silencedetect=noise=-38dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
    return [(a+b)/2 for a,b in zip(st,en)]
S=sil(); D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',A]))
def run(lines,t0,t1,tag,depth=0):
    clip=f'seg/{tag}.wav'; subprocess.run(['ffmpeg','-y','-v','error','-i',A,'-ss',str(t0),'-to',str(t1),clip],check=True)
    open(f'seg/{tag}.txt','w').write('\n'.join(lines)+'\n'); subprocess.run(['cp','spoken.json','seg/spoken.json'])
    r=subprocess.run(['python3',AL,clip,f'seg/{tag}.txt',f'seg/{tag}.json'],capture_output=True,text=True)
    if 'aligned' in r.stdout: return [{'word':w['word'],'start':w['start']+t0,'end':w['end']+t0} for w in json.load(open(f'seg/{tag}.json'))]
    if len(lines)<2 or depth>6:
        ws=[w for l in lines for w in tok(l)]; tot=sum(len(w)+1 for w in ws); t=t0+0.1; sp=(t1-t0)-0.2; out=[]
        for w in ws: d=sp*(len(w)+1)/tot; out.append({'word':w,'start':t,'end':t+d*0.9}); t+=d
        print('FALLBACK',tag,len(ws),r.stdout.strip()[:120]); return out
    m=len(lines)//2; frac=sum(len(l) for l in lines[:m])/sum(len(l) for l in lines); g=t0+(t1-t0)*frac
    c=[x for x in S if t0+2<x<t1-2]; cut=min(c,key=lambda x:abs(x-g)) if c else g
    return run(lines[:m],t0,cut,tag+'a',depth+1)+run(lines[m:],cut,t1,tag+'b',depth+1)
W=run(T,0,D,'f'); json.dump(W,open('words.json','w')); print(len(W),'words')
