import sys,math
from escena import *
import escena
from PIL import Image,ImageDraw
o=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]; n=len(ts); W_,H=480,270; S=Image.new('RGB',(W_*4,H*math.ceil(n/4)))
for i,t in enumerate(ts):
    s=render(round(t*30),960); im=Image.frombuffer('RGB',(960,540),s.get_data(),'raw','BGRX',0,1).resize((W_,H))
    ImageDraw.Draw(im).text((4,4),f'{t:.1f} {next(q for q in SEG if t<q[3])[1]}',fill='red'); S.paste(im,(i%4*W_,i//4*H))
S.save(o,quality=88)
if escena.FALTA:print(sorted(escena.FALTA))
