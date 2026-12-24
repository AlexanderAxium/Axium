"""Generate blog covers in parallel (2 workers: the account allows 5 images a minute). usage: generar.py N slug [slug ...]"""
import sys, subprocess, os, time
from concurrent.futures import ThreadPoolExecutor
W=os.path.dirname(os.path.abspath(__file__)); T=os.path.expanduser("~/.claude/skills/creator/herramientas/imagen/openai_imagen.py")
tipo=dict(l.split() for l in open(W+"/lista.txt")); n=sys.argv[1]; R=lambda f:open(f"{W}/{f}").read().strip()
def uno(a):
    i,s=a; time.sleep((i%2)*3); base=s.split("@")[0]; p=f"{W}/crudos/{s}.txt"
    open(p,"w").write("\n".join([R("_base.txt"),R(f"escenas/{s}.txt"),R(f"_{tipo[base]}.txt")])+"\n"); t=time.time()
    r=subprocess.run(["/usr/bin/python3",T,f"{W}/crudos/{s}.png",p,"--tam","2432x1824","--n",n,"--gasto",f"Axium blog · portada {s} (serie de color)"],capture_output=True,text=True)
    print(s,r.returncode,round(time.time()-t),"s",(r.stdout+r.stderr)[-160:].replace("\n"," "),flush=True)
with ThreadPoolExecutor(2) as e: list(e.map(uno,enumerate(sys.argv[2:])))
