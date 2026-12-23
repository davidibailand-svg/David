from manim import *
import json
T0=335.93
config.background_color="#12323B"
F="Anton";CR="#FFF4DC";VE="#4CC38A";NA="#F59E42";RO="#EF5B5B";AM="#FFD84D"
W=[]
for w,a,b in json.load(open('w.json')):
    if not 335.9<a<349.6: continue
    if w.startswith('.') and W: W[-1][0]+=','+w[1:];W[-1][2]=b-T0
    else: W.append([w,a-T0,b-T0])
FR=[];cur=[]
for w in W:
    cur.append(w)
    if w[0][-1] in ',.' or ' '.join(x[0] for x in cur)=="Con 5,000 tacos" or w[0]=='fijos' or w[0]=='ganancia': FR.append(cur);cur=[]
if cur: FR.append(cur)
def bill(c,s=1.):
    r=RoundedRectangle(corner_radius=.05*s,width=.54*s,height=.36*s,fill_color=c,fill_opacity=1,stroke_color=BLACK,stroke_width=2.2)
    return VGroup(r,Circle(radius=.09*s,fill_color=CR,fill_opacity=.9,stroke_color=BLACK,stroke_width=1.4).move_to(r))
class Clip(Scene):
    def hasta(self,t):
        d=t-self.time
        if d>1/60: self.wait(d)
    def construct(self):
        dv=ImageMobject('dv1.png').set(height=4.5);dv.to_corner(DL,buff=0).shift(RIGHT*.1);self.add(dv)
        caps=VGroup()
        for i,f in enumerate(FR):
            t=Text(' '.join(x[0] for x in f),font=F,font_size=40,color=CR);t.move_to([2.35,-3.3,0]);k=0;ini=f[0][1]-.05;fin=FR[i+1][0][1]-.05 if i+1<len(FR) else 99
            t.set_opacity(0);sl=[]
            for x in f: n=len(x[0]);sl.append((k,k+n,x[1],x[2]));k+=n
            def up(m,dt,sl=sl,ini=ini,fin=fin):
                n=self.time;v=ini<=n<fin
                for j,(a,b,s,e) in enumerate(sl):
                    nx=sl[j+1][2] if j+1<len(sl) else e+.1
                    m[a:b].set_fill(AM if s-.03<=n<nx-.03 else CR,opacity=1 if v else 0)
            t.add_updater(up);caps.add(t)
        self.add(caps)
        at=lambda s:next(x[1] for x in W if x[0].startswith(s))
        t5,t75,t25,t26,t24=[at(s) for s in('5,000','7,500','2,500','2,600','2,400')]
        # apertura
        big=Text("5,000 TACOS",font=F,font_size=104,color=AM).move_to([2.35,.75,0]);sub=Text("a $1.50 cada uno",font=F,font_size=46,color=CR).next_to(big,DOWN,buff=.35)
        self.hasta(t5-.05);self.play(FadeIn(big,scale=.5),run_time=.3);self.hasta(at('cuenta'));self.play(FadeIn(sub,shift=UP*.2),run_time=.3)
        self.hasta(t75-.35);self.play(FadeOut(big,shift=UP*.3),FadeOut(sub),run_time=.28)
        # libreta
        def fila(n,v,c,y):
            a=Text(n,font=F,font_size=25,color=CR).move_to([-6.6,y,0],aligned_edge=LEFT);b=Text(v,font=F,font_size=33,color=c).move_to([-2.6,y,0],aligned_edge=RIGHT);return VGroup(a,b)
        ys=[3.3,2.6,1.9,1.05]
        f1,f2,f3,f4=fila("Ventas","$7,500",VE,ys[0]),fila("Costos variables","−$2,500",NA,ys[1]),fila("Costos fijos","−$2,600",RO,ys[2]),fila("Ganancia*","$2,400",AM,ys[3])
        lin=Line([-6.6,1.48,0],[-2.6,1.48,0],color=CR,stroke_width=3)
        v=ValueTracker(0)
        num=Text("$0",font=F,font_size=84,color=VE).move_to([2.35,2.95,0])
        def un(m):
            n=int(round(v.get_value()/100)*100);c=AM if self.time>t24+.1 else CR
            m.become(Text(f"${n:,}",font=F,font_size=84,color=c).move_to([2.35,2.95,0]))
        num.add_updater(un)
        B=VGroup(*[bill(VE).move_to([2.35+(i//5-7)*.61,1.35-(i%5)*.5,0]) for i in range(75)])
        ley=Text("1 billete = $100",font=F,font_size=22,color=CR).move_to([2.35,-1.35,0]).set_opacity(.8)
        self.hasta(t75-.05);self.add(num)
        self.play(FadeIn(f1,shift=RIGHT*.3),v.animate.set_value(7500),LaggedStart(*[FadeIn(b,shift=DOWN*.3) for b in B],lag_ratio=.02),FadeIn(ley),run_time=1.35)
        def quita(g,c,f,t,val):
            self.hasta(t-.05);self.play(*[b[0].animate.set_fill(c) for b in g],FadeIn(f,shift=RIGHT*.3),run_time=.3)
            self.hasta(t+.6);self.play(v.animate.set_value(val),LaggedStart(*[b.animate.shift(DOWN*1.2+RIGHT*.4).rotate(-.6).set_opacity(0) for b in reversed(g)],lag_ratio=.03),run_time=1.1);self.remove(*g)
        quita(B[50:],NA,f2,t25,5000);quita(B[24:50],RO,f3,t26,2400)
        self.hasta(t24-.05);R=B[:24]
        self.play(Create(lin),FadeIn(f4,shift=RIGHT*.3),*[b.animate.scale(1.75).move_to([2.35+(i%8-3.5)*1.05,1.2-(i//8)*.8,0]) for i,b in enumerate(R)],*[b[0].animate.set_fill(AM) for b in []],run_time=.7)
        self.play(Indicate(f4[1],color=AM,scale_factor=1.25),run_time=.6)
        no=Text("*Antes de impuestos. Carlos es un ejemplo.",font=F,font_size=22,color=CR).move_to([2.35,-2.1,0]).set_opacity(.85)
        self.hasta(at('antes'));self.play(FadeIn(no),run_time=.3);self.hasta(14.2)
