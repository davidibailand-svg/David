# revisar.py <out_prefix> <a> <b> : one big thumbnail per shot at 45% and 88% of its length
import sys,escena
from PIL import Image,ImageDraw
o,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[];p=510.0
for i,(e,f) in enumerate(escena.SC):
    e=min(e,1065.0); L.append((f.__name__,p,e)); p=e
Q=[(n,s+(e-s)*q) for n,s,e in L[a:b] for q in ((.4,.9) if e-s>2.6 else (.8,))]
W,H=512,288
for k in range(0,len(Q),20):
    g=Q[k:k+20];S=Image.new('RGB',(W*4,H*((len(g)+3)//4)))
    for i,(n,t) in enumerate(g):
        s=escena.render(round((t-510)*30),1024);im=Image.frombuffer('RGB',(1024,576),s.get_data(),'raw','BGRX',0,1).resize((W,H));ImageDraw.Draw(im).text((4,4),f'{n} {t:.1f}',fill='red');S.paste(im,(i%4*W,i//4*H))
    S.save(f'{o}_{k//20}.jpg',quality=88)
print(len(L),len(Q))
