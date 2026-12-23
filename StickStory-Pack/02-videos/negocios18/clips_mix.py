"""Bake clips to their slot length at 1080p30 and mix their own sound ~13 dB under the voice."""
import json,subprocess,re
from concurrent.futures import ThreadPoolExecutor
P='../../00-setup/engine/public/neg18/'; d=json.load(open('../../00-setup/engine/src/videos/neg18_shots.json'))
import os; os.makedirs('raw',exist_ok=True)
C=[s for s in d['shots'] if s['k']=='clip']
def bake(s):
    i=s['id']; raw=f'raw/{i}.mp4'
    if not os.path.exists(raw): os.rename(f'{P}{i}.mp4',raw)
    D=s['b']-s['a']; k=max(1.0,(D+0.12)/4.95)
    subprocess.run(['ffmpeg','-y','-v','error','-i',raw,'-an','-vf',f'setpts={k}*PTS,minterpolate=fps=30:mi_mode=blend,scale=1920:1080:flags=lanczos,unsharp=5:5:0.5','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p',f'{P}{i}.mp4'],check=True)
    v=float(re.search(r'mean_volume: ([-\d.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr).group(1))
    return i,k,max(-20,min(6,-37-v))
R=list(ThreadPoolExecutor(3).map(bake,C)); inp=['-i','vo.wav']; F=[]
for n,(s,(i,k,g)) in enumerate(zip(C,R),1):
    D=s['b']-s['a']; inp+=['-i',f'raw/{i}.mp4']; ms=round(s['a']*1000)
    F.append(f'[{n}:a]atempo={1/k:.4f},aresample=48000,atrim=0:{D:.3f},volume={g:.1f}dB,afade=t=in:d=0.15,afade=t=out:st={D-0.25:.3f}:d=0.25,adelay={ms}|{ms}[c{n}]')
fc=';'.join(F)+';[0:a]aresample=48000,aformat=channel_layouts=stereo,apad=pad_dur=2[v];[v]'+''.join(f'[c{n}]' for n in range(1,len(C)+1))+f'amix=inputs={len(C)+1}:normalize=0:duration=first,atrim=0:{d["end"]},loudnorm=I=-16:TP=-1.5:LRA=11[o]'
subprocess.run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',fc,'-map','[o]','-ar','48000','mix.wav'],check=True)
print([(i,round(k,2),round(g,1)) for i,k,g in R])
