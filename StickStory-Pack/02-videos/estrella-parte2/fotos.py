import sys,math
from escena import render
from PIL import Image,ImageDraw
o=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]; n=len(ts); W,H=480,270; S=Image.new('RGB',(W*4,H*math.ceil(n/4)))
for i,t in enumerate(ts):
    try:
        s=render(round((t-510)*30),960); im=Image.frombuffer('RGB',(960,540),s.get_data(),'raw','BGRX',0,1).resize((W,H))
        ImageDraw.Draw(im).text((4,4),str(t),fill='red'); S.paste(im,(i%4*W,i//4*H))
    except Exception as e: print(t,type(e).__name__,e)
S.save(o,quality=88)
