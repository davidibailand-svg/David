import json,subprocess,os,time,math
V='/home/user/stickstory/StickStory-Pack/02-videos/laziest7'; C=f'{V}/.chunks_Laziest7'
d=json.load(open('/home/user/stickstory/StickStory-Pack/00-setup/engine/src/videos/laziest_shots.json'))
P=d['parts']+[d['end']]
done=set()
while len(done)<4:
    for n in range(4):
        if n in done: continue
        a,b=P[n],P[n+1]; i0=int(a//60); i1=math.ceil(b/60)-1
        need=[f'{C}/part_{i:03d}.mp4' for i in range(i0,i1+1)]
        if n==3: need=[f'{V}/laziest_EN.mp4'] if os.path.exists(f'{V}/laziest_EN.mp4') else ['/nonexistent']
        if not all(os.path.exists(x) for x in need): continue
        time.sleep(20)
        out=f'/home/user/stickstory/laziest7_EN_parte{n+1}.mp4'
        if n==3:
            cmd=['ffmpeg','-y','-v','error','-ss',str(a),'-i',need[0],'-c:v','libx264','-crf','20','-preset','fast','-c:a','aac','-b:a','192k',out]
        else:
            lst=f'{V}/_l{n}.txt'; open(lst,'w').write(''.join(f"file '{x}'\n" for x in need))
            cmd=['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',lst,'-ss',str(a-i0*60),'-t',str(b-a),'-i' if False else '-ss','0']
            cmd=['ffmpeg','-y','-v','error','-ss',str(a-i0*60),'-t',str(b-a),'-f','concat','-safe','0','-i',lst,'-ss',str(a),'-t',str(b-a),'-i',f'{V}/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','20','-preset','fast','-c:a','aac','-b:a','192k',out]
        r=subprocess.run(cmd,capture_output=True,text=True)
        print('PART',n+1,'OK' if r.returncode==0 else r.stderr[-300:],flush=True); done.add(n)
    time.sleep(30)
