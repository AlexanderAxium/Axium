"""Native finish of the chosen covers: crop, exposure, hue. usage: acabado.py -> finales/cover-<slug>.jpg and medidas.json"""
import json, numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
W,H=1800,1350
# slug: (version, crop (cx, cy, scale), gamma, saturation, hue rule)
E={
"automatizacion-de-procesos-con-ia":(2,(.52,.5,.96),1,1,None),
"chatbot-de-whatsapp-api-plataforma-o-a-medida":(1,(.5,.47,.94),1,1.04,None),
"ejemplos-de-software-a-medida":(1,(.47,.5,.96),1.04,1.1,None),
"cuanto-cuesta-un-software-a-medida-en-peru":(2,(.5,.5,1),1,1,None),
"software-a-medida-o-software-enlatado":(1,(.5,.5,1),1,1,None),
"como-elegir-una-empresa-de-desarrollo-de-software":(1,(.66,.44,.70),1.26,1.4,None),
"cuanto-cuesta-desarrollar-una-app-en-peru":(2,(.5,.5,1),1.08,1,None),
"cuanto-cuesta-un-erp-a-medida-en-peru":(1,(.46,.52,.90),1.06,1.06,None),
"cuanto-cuesta-un-chatbot-de-whatsapp-con-ia":(1,(.48,.49,.98),1.10,1,None),
"agentes-de-ia-en-produccion":(1,(.5,.5,1),1.05,1,None),
"facturacion-electronica-tienda-online":(1,(.5,.47,.92),1,1.03,None),
"antes-de-publicar-tu-web":(1,(.46,.5,.96),1.05,1,"chartreuse"),
"transformacion-digital":(1,(.47,.5,1),1.03,1,None),
"ia-en-el-negocio":(2,(.48,.5,.98),1.04,1,None),
}
def uno(kv):
    s,(v,(cx,cy,k),g,sat,hue)=kv
    im=Image.open(f"crudos/{s}-{v}.png").convert("RGB"); w,h=im.size; cw,ch=w*k,h*k
    x=min(max(cx*w-cw/2,0),w-cw); y=min(max(cy*h-ch/2,0),h-ch)
    im=im.resize((W,H),Image.LANCZOS,box=(x,y,x+cw,y+ch))
    a=np.asarray(im).astype(np.float32)/255
    if hue=="chartreuse":
        hsv=np.asarray(im.convert("HSV")).astype(np.float32); d=hsv[...,0]*360/255
        m=np.clip((d-52)/14,0,1)*np.clip((140-d)/30,0,1)*np.clip((hsv[...,1]-60)/60,0,1)
        b=hsv.copy(); b[...,0]=(d-13*m)*255/360; b[...,2]=np.clip(hsv[...,2]*(1+.10*m),0,255)
        c=np.asarray(Image.fromarray(b.astype(np.uint8),"HSV").convert("RGB")).astype(np.float32)/255
        a=a*(1-m[...,None])+c*m[...,None]
    a=np.power(np.clip(a,0,1),1/g)
    l=(a*[.2126,.7152,.0722]).sum(-1,keepdims=True); a=l+(a-l)*sat
    a+=np.random.default_rng(7).normal(0,.0125,a.shape[:2]+(1,))  # one grain for the whole series, and no banding
    o=Image.fromarray((np.clip(a,0,1)*255).round().astype(np.uint8)); f=f"finales/cover-{s}.jpg"
    o.save(f,quality=84,progressive=True,optimize=True,subsampling=0)
    t=np.asarray(o.resize((60,45))).reshape(-1,3).astype(float); lum=float((t@[.2126,.7152,.0722]).mean()/255); c=np.median(t,0).round().astype(int)
    import os; return s,{"tone":"claro" if lum>.42 else "oscuro","background":"#%02x%02x%02x"%tuple(c),"lum":round(lum,2),"kb":os.path.getsize(f)//1024}
with ThreadPoolExecutor(4) as e: r=dict(e.map(uno,E.items()))
json.dump(r,open("medidas.json","w"),indent=1)
for s,m in r.items(): print(f"{s:52s}",m)
