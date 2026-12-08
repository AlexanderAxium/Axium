"""
Convierte los textos revisados de ~/Documents/AXIUM-SAC/01-marca/seo/paginas/*.md en
src/data/paginas-texto.json, que dibuja PaginaTexto (2026-12-07, SEO-107/108/113/114/116/117/118/128).

El texto se copia tal cual: solo se unen las líneas partidas del archivo. Lo que va antes de «---» son los
campos (URL, meta, H1...) y notas internas que no se publican. Uso:

    python3 scripts/paginas-texto.py
"""

import json
import os
import re

ORIGEN = os.path.expanduser("~/Documents/AXIUM-SAC/01-marca/seo/paginas/")
DESTINO = os.path.join(os.path.dirname(__file__), "..", "src", "data", "paginas-texto.json")
CASOS = os.path.join(os.path.dirname(__file__), "..", "src", "data", "cases")
ORDEN = os.path.join(os.path.dirname(__file__), "..", "src", "lib", "case-translations.ts")

ARCHIVOS = [
    "automatizacion-de-procesos",
    "chatbot-whatsapp",
    "sistema-de-ventas-e-inventario",
    "facturacion-electronica",
    "sistema-de-reservas",
    "plataforma-e-learning",
    "integraciones",
    "industria-deporte",
    "industria-salud",
    "industria-industrial",
    "industria-transporte",
    "industria-educacion",
]

LISTA = re.compile(r"^(- |\d+\. )")


def campos(cabecera):
    c = {}
    for linea in cabecera.splitlines():
        m = re.match(r"^\| ([^|]+?) \| (.*) \|$", linea)
        if m and m.group(1) != "Campo":
            c[m.group(1).strip()] = m.group(2).replace("\\|", "|").strip()
    return c


def bloques(texto):
    """Párrafos y listas; las líneas partidas de un párrafo o de un punto se unen."""
    out = []
    for bloque in re.split(r"\n\s*\n", texto.strip()):
        lineas = [l.rstrip() for l in bloque.split("\n") if l.strip()]
        if not lineas:
            continue
        if LISTA.match(lineas[0]):
            items = []
            for l in lineas:
                if LISTA.match(l):
                    items.append(l.strip())
                else:
                    items[-1] += " " + l.strip()
            out.append(
                {
                    "tipo": "lista",
                    "ordenada": bool(re.match(r"^\d", items[0])),
                    "items": [LISTA.sub("", i) for i in items],
                }
            )
        else:
            texto_p = " ".join(l.strip() for l in lineas)
            # marcadores de material que no existe (pantallas por tomar): no se publican
            if re.fullmatch(r"\[[^\]]+\]", texto_p):
                continue
            out.append({"tipo": "p", "texto": texto_p})
    return out


def orden_casos():
    """CASE_ORDER de case-translations.ts: los casos se muestran siempre en ese orden (prioridad de Alexander)."""
    t = open(ORDEN).read()
    bloque = t[t.index("const CASE_ORDER") :]
    bloque = bloque[: bloque.index("];")]
    return re.findall(r'"([a-z0-9-]+)"', bloque)


CASE_ORDER = orden_casos()


def portada(slug):
    p = os.path.join(CASOS, f"{slug}.json")
    if os.path.exists(p):
        return json.load(open(p)).get("image")
    return None


def convertir(nombre):
    t = open(os.path.join(ORIGEN, nombre + ".md")).read()
    cab, cuerpo = t.split("\n---\n", 1)
    c = campos(cab)
    secciones = re.split(r"^## ", cuerpo, flags=re.M)[1:]
    pagina = {
        "ruta": c["URL"],
        "meta": {"titulo": c["Título (meta)"], "descripcion": c["Descripción (meta)"]},
        "h1": c["H1"],
        "subtitulo": c.get("Subtítulo", ""),
        "serviceType": (re.search(r"serviceType «([^»]+)»", c.get("Datos estructurados", "")) or [None, None])[1],
        "enlaces": [
            e.split(" (")[0].strip()
            for e in c.get("Enlaces a", "").split("·")
            if e.strip().startswith("/") and "cuando exista" not in e
        ],
        "secciones": [],
        "faqs": [],
    }
    for s in secciones:
        titulo, _, resto = s.partition("\n")
        titulo = titulo.strip()
        if titulo == "Héroe":
            for clave, campo in (("Entrada", "entrada"), ("Botón", "boton")):
                m = re.search(rf"\*\*{clave}:\*\*\s*(.+?)(?:\n\s*\n|\Z)", resto, re.S)
                if m:
                    pagina[campo] = re.sub(r"\s*\(WhatsApp\)$", "", " ".join(m.group(1).split()))
            continue
        if titulo == "Cierre":
            cierre = {}
            for clave, campo in (("Título", "titulo"), ("Texto", "texto"), ("Botón", "boton")):
                m = re.search(rf"\*\*{clave}:\*\*\s*(.+?)(?=\n\*\*|\Z)", resto, re.S)
                if m:
                    cierre[campo] = " ".join(m.group(1).split())
            pagina["cierre"] = cierre
            continue
        if titulo == "Preguntas frecuentes":
            for b in bloques(resto):
                m = re.match(r"^\*\*(¿.+?\?)\*\*\s*(.+)$", b.get("texto", ""), re.S)
                if m:
                    pagina["faqs"].append({"q": m.group(1), "a": m.group(2)})
            continue
        bs = bloques(resto)
        # una sección de casos: cada párrafo es «**Nombre.** texto → /casos-de-exito/slug»
        casos = []
        for b in bs:
            m = re.match(r"^\*\*(.+?)\.\*\*\s*(.+?)\s*→\s*/casos-de-exito/([\w-]+)$", b.get("texto", ""))
            if not m:
                casos = []
                break
            casos.append(
                {"nombre": m.group(1), "texto": m.group(2), "slug": m.group(3), "portada": portada(m.group(3))}
            )
        if casos:
            # una lista de casos va en CASE_ORDER; una lista por rubro («Para qué negocios») conserva su orden
            if titulo == "Casos":
                casos.sort(key=lambda c: CASE_ORDER.index(c["slug"]) if c["slug"] in CASE_ORDER else 999)
            pagina["secciones"].append({"titulo": titulo, "casos": casos})
        else:
            pagina["secciones"].append({"titulo": titulo, "bloques": bs})
    return pagina


datos = {n: convertir(n) for n in ARCHIVOS}
with open(DESTINO, "w") as f:
    json.dump(datos, f, ensure_ascii=False, indent=2)
    f.write("\n")
for n, p in datos.items():
    palabras = len(json.dumps(p, ensure_ascii=False).split())
    print(n, p["ruta"], "| secciones", len(p["secciones"]), "| faqs", len(p["faqs"]), "| enlaces", p["enlaces"])
