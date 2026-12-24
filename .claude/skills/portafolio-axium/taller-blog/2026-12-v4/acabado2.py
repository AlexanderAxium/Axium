"""Native finish, second round: brand colours, stock photos and the night-blue covers. usage: acabado2.py [slug|key ...]"""
import sys, os, json, numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
W,H=1800,1350
NAVY={"7":.55}  # how far the blacks go to the brand ink
G="crudos/%s-%d.png"; S="stock/alta/%s.jpg"
def ramp(d,c,w,s):  # 1 inside c±w, falls to 0 over s degrees
    x=np.abs((d-c+180)%360-180); return np.clip((w+s-x)/s,0,1)
def caja(shape,b,soft=.012):
    h,w=shape; X=np.linspace(0,1,w)[None]; Y=np.linspace(0,1,h)[:,None]*1.0
    return np.clip((X-b[0])/soft,0,1)*np.clip((b[2]-X)/soft,0,1)*np.clip((Y-b[1])/soft,0,1)*np.clip((b[3]-Y)/soft,0,1)
def tono(a,reglas):
    """Hue rules: (centre, width, soft, new centre, squeeze, sat, val, min sat). Works in float, so no steps."""
    mx=a.max(-1); mn=a.min(-1); c=mx-mn+1e-6; r,g,b=a[...,0],a[...,1],a[...,2]
    h=np.where(mx==r,((g-b)/c)%6,np.where(mx==g,(b-r)/c+2,(r-g)/c+4))*60; s=c/(mx+1e-6); out=a
    for cen,w,soft,new,q,ks,kv,smin,*box in reglas:
        m=ramp(h,cen,w,soft)*np.clip((s-smin)/.10,0,1)
        if box: m=m*caja(m.shape,box[0])
        dh=(h-cen+180)%360-180; nh=(new+dh*q)%360; ns=np.clip(s*ks,0,1); nv=np.clip(mx*kv,0,1)
        k=lambda n:(n+nh/60)%6
        f=lambda n: nv-nv*ns*np.clip(np.minimum(k(n),4-k(n)),0,1)
        n=np.stack([f(5),f(3),f(1)],-1); out=out*(1-m[...,None])+n*m[...,None]
    return out
E={
# generated in the first round, moved to brand hues
"1a":(G%("automatizacion-de-procesos-con-ia",2),(.52,.5,.96),1.0,1,[(20,38,14,210,.35,1.02,.98,.05)]),
"2":(G%("chatbot-de-whatsapp-api-plataforma-o-a-medida",1),(.5,.47,.94),1,1.04,[(140,46,12,172,.45,1.12,.98,.02),(110,48,8,211,.35,1.12,.95,.24,(.572,.28,.94,.70))]),
"3":(G%("ejemplos-de-software-a-medida",1),(.47,.5,.96),1.06,1.12,[(268,40,14,221,.4,1.2,1.02,.10)]),
# stock
"6":(S%"fachada-5-4k",(.42,.50,.74),1.12,1.12,None),
"7":(S%"app-22-4k",(.52,.5,.92),1.06,1.06,[(28,26,14,24,.6,.72,.95,.05)]),
"8":(S%"erp-0-4k",(.385,.5,.80),1.12,1.05,[(170,24,14,192,.6,1,1.05,.10)]),
"14":(S%"negocio-6-4k",(.540,.497,.56),1.0,1.02,None),
}
def uno(k):
    src,(cx,cy,z),g,sat,hue=E[k]; im=Image.open(src).convert("RGB"); w,h=im.size
    cw=min(w,h*W/H)*z; ch=cw*H/W; x=min(max(cx*w-cw/2,0),w-cw); y=min(max(cy*h-ch/2,0),h-ch)
    a=np.asarray(im.resize((W,H),Image.LANCZOS,box=(x,y,x+cw,y+ch))).astype(np.float32)/255
    if hue: a=tono(a,hue)
    a=np.power(np.clip(a,0,1),1/g); l=(a*[.2126,.7152,.0722]).sum(-1,keepdims=True); a=l+(a-l)*sat
    if k in NAVY: a=a+NAVY[k]*np.clip(1-l/.42,0,1)**2*np.array([.012,.045,.135],np.float32)
    a+=np.random.default_rng(7).normal(0,.0125,a.shape[:2]+(1,))
    f=f"prueba/{k}.jpg"; Image.fromarray((np.clip(a,0,1)*255).round().astype(np.uint8)).save(f,quality=84,progressive=True,optimize=True,subsampling=0)
    return k,(round(cw),round(ch)),os.path.getsize(f)//1024
ks=sys.argv[1:] or list(E)
with ThreadPoolExecutor(4) as e:
    for r in e.map(uno,ks): print(*r)
