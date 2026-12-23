import json,time,sys
from faster_whisper import WhisperModel
t=time.time();m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3);print('carga',round(time.time()-t,1));t=time.time()
seg,_=m.transcribe(__import__('numpy').fromfile('min.f32','float32'),language='es',word_timestamps=True,beam_size=5);W=[(w.word.strip(),round(w.start+300,2),round(w.end+300,2)) for s in seg for w in s.words]
print('60 s de audio en',round(time.time()-t,1),'s');json.dump(W,open('w.json','w'),ensure_ascii=False);print(' '.join(w[0] for w in W))
