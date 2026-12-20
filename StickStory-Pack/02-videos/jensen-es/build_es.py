#!/usr/bin/env python3
"""Jensen ES dub: align 4 Spanish VO files (paragraph ranges), join, and build sentence-anchored ES->EN warp."""
import json, re, subprocess, os
R='/home/user/stickstory/StickStory-Pack'; V=f'{R}/02-videos/jensen-es'; EN=f'{R}/02-videos/jensen-en'; G='/home/user/stickstory/guion_born'
U='/root/.claude/uploads/57f7ead9-6778-5921-b310-67281666be11'
SRC=[f'{U}/f55f4a4f-MiniMax_2026-12-07_18_16_59_finanzas_espa_ol.mp3',f'{U}/1a2625e9-MiniMax_2026-12-07_18_18_08_finanzas_espa_ol.mp3',f'{U}/d30e53e9-MiniMax_2026-12-07_18_19_58_finanzas_espa_ol.mp3',f'{U}/48a5daf2-MiniMax_2026-12-07_18_20_47_finanzas_espa_ol.mp3']
RANGES=[(0,13),(14,22),(23,34),(35,48)]
ES=[p for k in (1,2) for p in open(f'{G}/guion_jensen_ES_elevenlabs_v2_parte{k}.txt').read().split('\n') if p.strip()]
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
        print(f'  fallback proportional {tag} ({len(ws)} words)'); return out
    m=len(lines)//2; frac=sum(len(l) for l in lines[:m])/sum(len(l) for l in lines); guess=t0+(t1-t0)*frac
    c=[x for x in silences(audio) if t0+2<x<t1-2]; cut=min(c,key=lambda x:abs(x-guess)) if c else guess
    print(f'  split {tag} at {cut:.1f} (guess {guess:.1f})')
    return align_range(audio,lines[:m],t0,cut,tag+'a',depth+1)+align_range(audio,lines[m:],cut,t1,tag+'b',depth+1)
words=[]; segs=[]; off=0.0
for n,(src,(a,b)) in enumerate(zip(SRC,RANGES),1):
    jf=f'{V}/vo/file{n}.json'; lines=ES[a:b+1]
    if not os.path.exists(jf):
        D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
        json.dump(align_range(src,lines,0,D,f'f{n}'),open(jf,'w'))
    W=json.load(open(jf)); li=[]
    for j in range(a,b+1): li+=[j]*len(tokES(ES[j]))
    assert len(li)==len(W),(n,len(li),len(W))
    c0=max(0,W[0]['start']-0.2); c1=W[-1]['end']+0.4
    seg=f'{V}/vo/seg{n}.wav'; subprocess.run(['ffmpeg','-y','-v','error','-i',src,'-ss',str(c0),'-to',str(c1),'-ar','48000','-ac','1',seg],check=True)
    for w,l in zip(W,li): words.append({'w':w['word'],'s':round(w['start']-c0+off,3),'e':round(w['end']-c0+off,3),'p':l})
    segs.append(seg); off+=c1-c0
    if n<4:  # 0.6 s breath between files
        gap=f'{V}/vo/gap.wav'; subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-t','0.6','-i','anullsrc=r=48000:cl=mono',gap],check=True); segs.append(gap); off+=0.6
open(f'{V}/vo/list.txt','w').write(''.join(f"file '{p}'\n" for p in segs))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',f'{V}/vo/list.txt','-c','copy',f'{V}/vo_es.wav'],check=True)
json.dump(words,open(f'{V}/words_es.json','w'))
# ---- EN words per paragraph
enw=json.load(open(f'{EN}/words.json')); paras=json.load(open(f'{EN}/paras.json'))
ENP=[[w for w in enw if p['s']-0.01<=w['s']<=p['e']+0.01] for p in paras]
ESP=[[w for w in words if w['p']==i] for i in range(49)]
def sent_bounds(ws):  # indices of first word of each sentence
    b=[0]
    for i,w in enumerate(ws[:-1]):
        pass
    return b
# sentence segmentation from text: count words per sentence
def sent_counts(text, tok):
    ss=[x for x in re.split(r'(?<=[.!?…])\s+', text.strip()) if x.strip()]
    return [len(tok(x)) for x in ss]
entxt=[p for k in (1,2) for p in open(f'{EN}/script{k}.txt').read().split('\n') if p.strip()]
tokEN=lambda l:[w.rstrip('.-') for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", l.replace('(',' ').replace(')',' ')) if w.rstrip('.-')]
xs=[0.0]; ys=[0.0]; nsent=0
for i in range(49):
    e,s=ENP[i],ESP[i]
    ce,cs=sent_counts(entxt[i],tokEN),sent_counts(ES[i],tokES)
    pts=[(s[0]['s'],e[0]['s'])]
    if len(ce)==len(cs) and sum(ce)==len(e) and sum(cs)==len(s):
        ie=is_=0
        for k in range(len(ce)-1):
            ie+=ce[k]; is_+=cs[k]; pts.append((s[is_]['s'],e[ie]['s'])); nsent+=1
    pts.append((s[-1]['e'],e[-1]['e']))
    for a,b in pts:
        if a>xs[-1]+0.05 and b>ys[-1]+0.05: xs.append(round(a,3)); ys.append(round(b,3))
DUR=round(off+1.5,2); xs.append(DUR); ys.append(max(ys[-1]+1.0,861.4))
json.dump({'es':xs,'en':ys,'dur':DUR},open(f'{R}/00-setup/engine/src/videos/born/jensen/warp_es.json','w'))
subprocess.run(['cp',f'{V}/vo_es.wav',f'{R}/00-setup/engine/public/born/jensen/vo_es.wav'],check=True)
print('ES total',round(off,2),'s; anchors',len(xs),'sentence anchors',nsent)
