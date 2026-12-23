from rembg import remove,new_session
from PIL import Image
import numpy as np
from scipy import ndimage as nd
s=new_session('isnet-anime')
J=[('../ref2.png',(680,262,1330,742),'dv2'),('../ref1b.png',(330,40,1195,906),'dv1')]
S=Image.new('RGB',(1600,700),(255,0,200))
for k,(p,c,n) in enumerate(J):
    o=remove(Image.open(p).convert('RGB').crop(c),session=s);a=np.array(o);m=a[...,3];l,q=nd.label(m>110)
    if q:
        b=1+np.argmax(nd.sum(m>110,l,range(1,q+1)));z=nd.binary_dilation(l==b,iterations=2);a[...,3]=np.where(z,np.clip((m.astype(int)-50)*1.6,0,255),0)
    o=Image.fromarray(a);o.save(n+'.png');t=o.copy();t.thumbnail((790,690));S.paste(t,(k*800,0),t)
S.save('dv.png')
