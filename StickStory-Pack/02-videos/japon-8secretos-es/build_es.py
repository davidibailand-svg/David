#!/usr/bin/env python3
"""What If one currency ES (LatAm): align 4 MiniMax files, join into one VO, build ES<->EN warp anchors."""
import json, re, subprocess, os
R='/home/user/stickstory/StickStory-Pack'; V=f'{R}/02-videos/japon-8secretos-es'; G='/home/user/stickstory/guion_japon_8secretos'
ENG=f'{R}/00-setup/engine'; ENV=f'{R}/02-videos/japon-8secretos'
ES=[p for k in (1,2) for p in open(f'{G}/guion_8secretos_japon_ES_minimax_parte{k}.txt').read().split('\n') if p.strip()]
def fi(sub):
    return next(i for i,x in enumerate(ES) if x.startswith(sub))
RANGES=[(0,fi('Hagamos la cuenta con calma')),(fi('Lo interesante del bento'),27),(28,fi('Tsumitate significa')-1),(fi('Tsumitate significa'),fi('A mi parecer, la palabra')-1),(fi('A mi parecer, la palabra'),len(ES)-1)]
print('ranges',RANGES,len(ES))
tokES=lambda l: re.findall(r"[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", l)
def silences(a):
    log=subprocess.run(['ffmpeg','-hide_banner','-i',a,'-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
    return [(a+b)/2 for a,b in zip(st,en)]
def align_range(audio, lines, t0, t1, tag, depth=0):
    clip=f'{V}/vo/_c_{tag}.wav'; subprocess.run(['ffmpeg','-y','-v','error','-i',audio,'-ss',str(t0),'-to',str(t1),clip],check=True)
    tf=f'{V}/vo/_c_{tag}.txt'; open(tf,'w').write('\n'.join(lines)+'\n'); jf=f'{V}/vo/_c_{tag}.json'
    if os.path.exists(jf): os.remove(jf)
    r=subprocess.run(['python3','-I',f'{R}/00-setup/tools/voice/es_align.py',clip,tf,jf],capture_output=True,text=True)
    if os.path.exists(jf) and 'aligned' in r.stdout:
        return [{'word':w['word'],'start':w['start']+t0,'end':w['end']+t0} for w in json.load(open(jf))]
    if len(lines)<2 or depth>6:
        ws=[w for l in lines for w in tokES(l)]; tot=sum(len(w)+1 for w in ws); t=t0+0.15; span=(t1-t0)-0.3; out=[]
        for w in ws: d=span*(len(w)+1)/tot; out.append({'word':w,'start':t,'end':t+d*0.9}); t+=d
        print(f'  fallback proportional {tag} ({len(ws)} words)',flush=True); return out
    m=len(lines)//2; frac=sum(len(l) for l in lines[:m])/sum(len(l) for l in lines); guess=t0+(t1-t0)*frac
    c=[x for x in silences(audio) if t0+2<x<t1-2]; cut=min(c,key=lambda x:abs(x-guess)) if c else guess
    print(f'  split {tag} at {cut:.1f} (guess {guess:.1f})',flush=True)
    return align_range(audio,lines[:m],t0,cut,tag+'a',depth+1)+align_range(audio,lines[m:],cut,t1,tag+'b',depth+1)
FW=[]
for n,(a,b) in enumerate(RANGES,1):
    src=f'{V}/src/a{n}.mp3'; jf=f'{V}/vo/file{n}.json'; lines=ES[a:b+1]
    if not os.path.exists(jf):
        D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
        json.dump(align_range(src,lines,0,D,f'f{n}'),open(jf,'w')); print('file',n,'aligned',flush=True)
    W=json.load(open(jf)); li=[]
    for j in range(a,b+1): li+=[j]*len(tokES(ES[j]))
    assert len(li)==len(W),(n,len(li),len(W))
    for w,l in zip(W,li): FW.append({'w':w['word'],'fs':w['start'],'fe':w['end'],'p':l,'f':n})
# one continuous VO: cut each file around its words, 0.6 s gap between files
segs=[]; off=0.0; words=[]
for n in range(1,len(RANGES)+1):
    ws=[w for w in FW if w['f']==n]; c0=max(0,ws[0]['fs']-0.2); c1=ws[-1]['fe']+0.4
    seg=f'{V}/vo/seg{n}.wav'; subprocess.run(['ffmpeg','-y','-v','error','-i',f'{V}/src/a{n}.mp3','-ss',str(c0),'-to',str(c1),'-ar','48000','-ac','1',seg],check=True)
    for w in ws: words.append({'w':w['w'],'s':round(w['fs']-c0+off,3),'e':round(w['fe']-c0+off,3),'p':w['p']})
    segs.append(seg); off+=c1-c0
    if n<len(RANGES):
        gap=f'{V}/vo/gap.wav'; subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-t','0.6','-i','anullsrc=r=48000:cl=mono',gap],check=True); segs.append(gap); off+=0.6
open(f'{V}/vo/list.txt','w').write(''.join(f"file '{p}'\n" for p in segs))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',f'{V}/vo/list.txt','-c','copy',f'{V}/vo_es.wav'],check=True)
# warp anchors ES->EN: paragraph starts/ends + sentence starts when counts match
enw=json.load(open(f'{ENV}/words.json')); entxt=[l for l in open(f'{ENV}/script.txt').read().split('\n') if l.strip()]
tokEN=lambda l:[w for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", l.replace('(',' ').replace(')',' ')) if w.strip('.-')]
ENP=[]; k=0
for l in entxt: n=len(tokEN(l)); ENP.append(enw[k:k+n]); k+=n
print('EN tokens',k,'of',len(enw))
sc=lambda t,tok:[len(tok(x)) for x in re.split(r'(?<=[.!?…])\s+',t.strip()) if x.strip()]
xs=[0.0]; ys=[0.0]; ns=0
for p in range(len(ES)):
    e=ENP[p]; s=[w for w in words if w['p']==p]; pts=[(s[0]['s'],e[0]['start'])]
    ce,cs=sc(entxt[p],tokEN),sc(ES[p],tokES)
    if len(ce)==len(cs) and sum(ce)==len(e) and sum(cs)==len(s):
        ie=is_=0
        for q in range(len(ce)-1):
            ie+=ce[q]; is_+=cs[q]; pts.append((s[is_]['s'],e[ie]['start'])); ns+=1
    pts.append((s[-1]['e'],e[-1]['end']))
    for a,b in pts:
        if a>xs[-1]+0.05 and b>ys[-1]+0.05: xs.append(round(a,3)); ys.append(round(b,3))
DUR=round(off+1.2,2); EN_END=json.load(open(f'{ENG}/src/videos/japon/../japon/japon_shots.json'))['end']
xs.append(DUR); ys.append(max(ys[-1]+0.5,EN_END))
split=round(min(w['s'] for w in words if w['p']==28)-0.35,2)
json.dump({'es':xs,'en':ys,'dur':DUR,'split':split},open(f'{ENG}/src/videos/japon/warp_es.json','w'))
os.makedirs(f'{ENG}/public/japon',exist_ok=True); subprocess.run(['cp',f'{V}/vo_es.wav',f'{ENG}/public/japon/vo_es.wav'],check=True)
json.dump(words,open(f'{V}/words_es.json','w'))
print(f'ES {off:.1f}s, dur {DUR}, split {split}, anchors {len(xs)}, sentence anchors {ns}')
