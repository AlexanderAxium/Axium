"use client";

/*
 * Prototype (2026-12-11): a home hero in the spirit of parallelhq.com. Centered headline and, under
 * it, a horizontal strip of real case covers that drifts on its own and bends through a glass lens on
 * the LEFT edge as the cards leave the screen. Not a copy: the lens is our own shader (vertical
 * stretch, horizontal smear, split color and a ripple), tinted with Axium blue over the night
 * background. The DOM cards stay as the real links (focus, clicks, no-WebGL and reduced motion);
 * WebGL only paints them.
 */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { display } from "~/components/axium/hero-3d";
import { usePauseOffscreen } from "~/hooks/usePauseOffscreen";
import { usePrefetchOnIntent } from "~/hooks/usePrefetchOnIntent";
import { useTranslation } from "~/hooks/useTranslation";

type Case = { slug: string; name: string; tag: string; src: string };

const CASES: Case[] = [
  {
    slug: "aurore",
    name: "Aurore",
    tag: "Marca y tienda · Perfumería",
    src: "/images/proyects/aurore/aurore-portada-laptop.jpg",
  },
  {
    slug: "rematch",
    name: "Rematch",
    tag: "SaaS · Deportes",
    src: "/images/proyects/rematch/rematch-portada-noche-v2.jpg",
  },
  {
    slug: "capptura",
    name: "Capptura",
    tag: "Web y reservas · Fotografía",
    src: "/images/proyects/capptura/capptura-portada-horizontal.jpg",
  },
  {
    slug: "vendiq",
    name: "Vendiq",
    tag: "SaaS · E-commerce",
    src: "/images/proyects/vendiq/vendiq-portada-laptop.jpg",
  },
  {
    slug: "cesaracosta",
    name: "Academia César Acosta",
    tag: "Web · Academia de tenis",
    src: "/images/proyects/cesaracosta/cesaracosta-portada.jpg",
  },
  {
    slug: "toliveagain",
    name: "To Live Again",
    tag: "Web · ONG",
    src: "/images/proyects/toliveagain/tla-portada.jpg",
  },
  {
    slug: "sportt",
    name: "Sportt",
    tag: "Tienda online · Deportes",
    src: "/images/proyects/sportt/sportt-portada-celular.jpg",
  },
  {
    slug: "lumiolearn",
    name: "Lumio",
    tag: "SaaS · Educación",
    src: "/images/proyects/lumiolearn/lumio-portada-silueta.jpg",
  },
  {
    slug: "jcpingenieros",
    name: "JCP Ingenieros",
    tag: "Web · Ingeniería",
    src: "/images/proyects/jcpingenieros/jcp-portada-monitor.jpg",
  },
  {
    slug: "bookit",
    name: "Bookit",
    tag: "SaaS · Citas",
    src: "/images/proyects/bookit/bk-celular-silla.jpg",
  },
  {
    slug: "ambientalpe",
    name: "AmbientalPE",
    tag: "Sistema · Medio ambiente",
    src: "/images/proyects/ambientalpe/ambientalpe-portada-celular.jpg",
  },
  {
    slug: "blendet",
    name: "Blendet",
    tag: "Web y reservas · Belleza",
    src: "/images/proyects/blendet/blendet-portada-celular.jpg",
  },
  {
    slug: "alyer",
    name: "Alyer",
    tag: "Marca · Fabricación metálica",
    src: "/images/proyects/alyer/al-portada-poster.jpg",
  },
  {
    slug: "lifetoursfl",
    name: "Travel Life",
    tag: "Web · Turismo",
    src: "/images/proyects/lifetoursfl/travellife-portada-piscina.jpg",
  },
  {
    slug: "anjsports",
    name: "ANJ Sports",
    tag: "Tienda online · Tenis de mesa",
    src: "/images/proyects/anjsports/anj-portada-celulares.jpg",
  },
  {
    slug: "qintitec",
    name: "Qintitec",
    tag: "Web · Fintech",
    src: "/images/proyects/qintitec/qintitec-portada.jpg",
  },
];

// baked texture of one card: the cover (3:2) with rounded corners and its caption underneath
const TEX_W = 720;
const TEX_IMG_H = 480;
const TEX_H = 480; // image only, no caption (Alexander: the cards carry no text)
const RATIO = TEX_H / TEX_W;
const PAD = 70; // room above and below the cards for the vertical stretch of the lens

const optimized = (src: string) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=750&q=75`;

const VERT = `attribute vec2 a;uniform vec4 rect;uniform vec2 res;varying vec2 vUv;
void main(){vUv=a;vec2 p=rect.xy+a*rect.zw;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}`;

const CARD_FRAG = `precision mediump float;uniform sampler2D img;uniform float alpha;varying vec2 vUv;
void main(){gl_FragColor=texture2D(img,vUv)*alpha;}`;

// the lens: strongest at the left edge, gone at `zone` px
// the lens: a curved glass on BOTH edges, strongest at the border and gone `zone` px inside
const LENS_FRAG = `precision highp float;
uniform sampler2D tex;uniform vec2 res;uniform float dpr,zone,yb,t,amt;varying vec2 vUv;
vec4 smp(vec2 p){return texture2D(tex,vec2(p.x/res.x,1.-p.y/res.y));}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y*dpr-gl_FragCoord.y)/dpr;
  float eL=1.-smoothstep(0.,zone,p.x);
  float eR=1.-smoothstep(0.,zone,res.x-p.x);
  float e=max(eL,eR);
  if(e<=0.){gl_FragColor=smp(p);return;}
  float sg=eL>eR?1.:-1.;
  float d=eL>eR?p.x:res.x-p.x;
  e*=amt;
  e=e*e*(3.-2.*e); // a second ease: the bend starts softly instead of at a visible line
  float e2=e*e;
  float S=1.+.5*e2;
  float shift=sg*e2*zone*.3;
  float wave=sin(p.y*.028-t*1.1)*e2*5.;
  float blur=e2*30.;
  float ca=sg*e2*2.5;
  vec4 acc=vec4(0.);
  for(int i=0;i<16;i++){
    float f=float(i)/15.-.5;
    float qx=p.x+shift+wave+f*blur;
    float dy=p.y-yb;
    vec4 g=smp(vec2(qx,yb+dy/S));
    float r=smp(vec2(qx+ca,yb+dy/S)).r;
    float b=smp(vec2(qx-ca,yb+dy/S)).b;
    acc+=vec4(r,g.g,b,max(g.a,max(r,b)));
  }
  vec4 c=acc/16.;
  c.rgb=mix(c.rgb,vec3(.0,.45,.81)*c.a,.24*e2);
  float glint=exp(-pow((d-zone*.5)/22.,2.))*.045;
  c.rgb+=vec3(.75,.9,1.)*glint*c.a;
  c*=smoothstep(0.,zone*.32,d);
  gl_FragColor=c;
}`;

function hasRealGpu(): WebGLRenderingContext | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    premultipliedAlpha: true,
    antialias: false,
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = info
    ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
    : "";
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return null;
  return gl;
}

function compile(gl: WebGLRenderingContext, vs: string, fs: string) {
  const make = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) throw new Error("shader");
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram();
  if (!prog) throw new Error("program");
  gl.attachShader(prog, make(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, make(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  return prog;
}

function bake(img: HTMLImageElement, _c: Case) {
  const cv = document.createElement("canvas");
  cv.width = TEX_W;
  cv.height = TEX_H;
  const ctx = cv.getContext("2d");
  if (!ctx) return cv;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, TEX_W, TEX_IMG_H, 26);
  ctx.clip();
  const s = Math.max(TEX_W / img.naturalWidth, TEX_IMG_H / img.naturalHeight);
  const w = img.naturalWidth * s;
  const h = img.naturalHeight * s;
  ctx.drawImage(img, (TEX_W - w) / 2, (TEX_IMG_H - h) / 2, w, h);
  ctx.restore();
  return cv;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function LensStrip() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const canvasHolder = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [gl, setGl] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const box = wrap.current;
    const list = track.current;
    const holder = canvasHolder.current;
    if (!box || !list || !holder) return;
    const items = [...list.children] as HTMLLIElement[];
    const anchors = items.map(
      (li) => li.firstElementChild as HTMLAnchorElement
    );

    let W = 0;
    let cardW = 0;
    let cardH = 0;
    let gap = 0;
    let loop = 0;
    let offset = 0;
    let speed = 0;
    let target = 1;
    let hovered = -1;
    const lift = CASES.map(() => 0);
    let dragging = false;
    let dragX = 0;
    let dragV = 0;
    let moved = 0;
    let visible = true;
    let loaded = 0;
    let shown = false;
    // Once WebGL paints the strip, the DOM cards are invisible and only serve hit-testing (hover, click,
    // focus). Writing 16 transforms every frame cost ~80 % of an idle phone's main thread in style
    // recalculation (measured 2026-12-12), so they follow only while the pointer or focus is on the strip.
    let interactive = false;

    const measure = () => {
      W = box.clientWidth;
      cardW =
        W < 640
          ? Math.round(W * 0.7)
          : Math.round(Math.min(320, Math.max(230, W * 0.2)));
      cardH = Math.round(cardW * RATIO);
      gap = W < 640 ? 14 : 22;
      loop = CASES.length * (cardW + gap);
      box.style.height = `${cardH}px`;
      for (const li of items) {
        li.style.width = `${cardW}px`;
      }
    };
    measure();

    const xOf = (i: number) => {
      const step = cardW + gap;
      const raw = (((i * step - offset) % loop) + loop) % loop;
      return raw - step;
    };

    // WebGL, only with a real GPU
    let ctx: WebGLRenderingContext | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let cardProg: WebGLProgram | null = null;
    let lensProg: WebGLProgram | null = null;
    let fbo: WebGLFramebuffer | null = null;
    let fboTex: WebGLTexture | null = null;
    const textures: (WebGLTexture | null)[] = CASES.map(() => null);
    let dpr = 1;
    let zone = 0;

    const sizeCanvas = () => {
      if (!ctx || !canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const h = cardH + PAD * 2;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.cssText = `position:absolute;left:0;top:${-PAD}px;width:${W}px;height:${h}px;pointer-events:none;transition:opacity .6s ease;opacity:${shown ? 1 : 0}`;
      // on a phone the two lenses must not meet: narrow and softer, the middle card stays clean
      zone = W < 640 ? W * 0.14 : Math.min(360, W * 0.23);
      if (fboTex) ctx.deleteTexture(fboTex);
      if (fbo) ctx.deleteFramebuffer(fbo);
      fboTex = ctx.createTexture();
      ctx.bindTexture(ctx.TEXTURE_2D, fboTex);
      ctx.texImage2D(
        ctx.TEXTURE_2D,
        0,
        ctx.RGBA,
        canvas.width,
        canvas.height,
        0,
        ctx.RGBA,
        ctx.UNSIGNED_BYTE,
        null
      );
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
      fbo = ctx.createFramebuffer();
      ctx.bindFramebuffer(ctx.FRAMEBUFFER, fbo);
      ctx.framebufferTexture2D(
        ctx.FRAMEBUFFER,
        ctx.COLOR_ATTACHMENT0,
        ctx.TEXTURE_2D,
        fboTex,
        0
      );
      ctx.bindFramebuffer(ctx.FRAMEBUFFER, null);
    };

    const g = hasRealGpu();
    if (g) {
      try {
        ctx = g;
        canvas = g.canvas as HTMLCanvasElement;
        cardProg = compile(g, VERT, CARD_FRAG);
        lensProg = compile(g, VERT, LENS_FRAG);
        const buf = g.createBuffer();
        g.bindBuffer(g.ARRAY_BUFFER, buf);
        g.bufferData(
          g.ARRAY_BUFFER,
          new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]),
          g.STATIC_DRAW
        );
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        holder.appendChild(canvas);
        sizeCanvas();
        document.fonts.ready.then(() => {
          items.forEach((li, i) => {
            const img = li.querySelector("img");
            const c = CASES[i];
            if (!img || !c) return;
            const upload = () => {
              if (!ctx) return;
              const tex = ctx.createTexture();
              ctx.bindTexture(ctx.TEXTURE_2D, tex);
              ctx.texImage2D(
                ctx.TEXTURE_2D,
                0,
                ctx.RGBA,
                ctx.RGBA,
                ctx.UNSIGNED_BYTE,
                bake(img, c)
              );
              ctx.texParameteri(
                ctx.TEXTURE_2D,
                ctx.TEXTURE_MIN_FILTER,
                ctx.LINEAR
              );
              ctx.texParameteri(
                ctx.TEXTURE_2D,
                ctx.TEXTURE_WRAP_S,
                ctx.CLAMP_TO_EDGE
              );
              ctx.texParameteri(
                ctx.TEXTURE_2D,
                ctx.TEXTURE_WRAP_T,
                ctx.CLAMP_TO_EDGE
              );
              textures[i] = tex;
              loaded++;
            };
            if (img.complete && img.naturalWidth) upload();
            else img.addEventListener("load", upload, { once: true });
          });
        });
      } catch {
        ctx = null;
        canvas?.remove();
        setGl(false);
      }
    }

    const draw = (time: number) => {
      if (!ctx || !canvas || !cardProg || !lensProg) return;
      const cssH = cardH + PAD * 2;
      ctx.bindFramebuffer(ctx.FRAMEBUFFER, fbo);
      ctx.viewport(0, 0, canvas.width, canvas.height);
      ctx.clearColor(0, 0, 0, 0);
      ctx.clear(ctx.COLOR_BUFFER_BIT);
      ctx.enable(ctx.BLEND);
      ctx.blendFunc(ctx.ONE, ctx.ONE_MINUS_SRC_ALPHA);
      ctx.useProgram(cardProg);
      const aCard = ctx.getAttribLocation(cardProg, "a");
      ctx.enableVertexAttribArray(aCard);
      ctx.vertexAttribPointer(aCard, 2, ctx.FLOAT, false, 0, 0);
      ctx.uniform2f(ctx.getUniformLocation(cardProg, "res"), W, cssH);
      ctx.uniform1f(ctx.getUniformLocation(cardProg, "alpha"), 1);
      const rect = ctx.getUniformLocation(cardProg, "rect");
      for (let i = 0; i < CASES.length; i++) {
        const tex = textures[i];
        const x = xOf(i);
        if (!tex || x > W || x + cardW < 0) continue;
        const l = lift[i] ?? 0;
        const grow = l * 0.03;
        ctx.bindTexture(ctx.TEXTURE_2D, tex);
        ctx.uniform4f(
          rect,
          x - (cardW * grow) / 2,
          PAD - l * 8 - (cardH * grow) / 2,
          cardW * (1 + grow),
          cardH * (1 + grow)
        );
        ctx.drawArrays(ctx.TRIANGLES, 0, 6);
      }
      ctx.bindFramebuffer(ctx.FRAMEBUFFER, null);
      ctx.viewport(0, 0, canvas.width, canvas.height);
      ctx.clear(ctx.COLOR_BUFFER_BIT);
      ctx.useProgram(lensProg);
      const aLens = ctx.getAttribLocation(lensProg, "a");
      ctx.enableVertexAttribArray(aLens);
      ctx.vertexAttribPointer(aLens, 2, ctx.FLOAT, false, 0, 0);
      ctx.uniform4f(ctx.getUniformLocation(lensProg, "rect"), 0, 0, W, cssH);
      ctx.uniform2f(ctx.getUniformLocation(lensProg, "res"), W, cssH);
      ctx.uniform1f(ctx.getUniformLocation(lensProg, "dpr"), dpr);
      ctx.uniform1f(ctx.getUniformLocation(lensProg, "zone"), zone);
      ctx.uniform1f(ctx.getUniformLocation(lensProg, "amt"), W < 640 ? 0.6 : 1);
      ctx.uniform1f(
        ctx.getUniformLocation(lensProg, "yb"),
        PAD + (cardH * TEX_IMG_H) / TEX_H / 2
      );
      ctx.uniform1f(ctx.getUniformLocation(lensProg, "t"), time / 1000);
      ctx.bindTexture(ctx.TEXTURE_2D, fboTex);
      ctx.drawArrays(ctx.TRIANGLES, 0, 6);
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // offscreen the loop stops entirely; the observer below restarts it
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragging) {
        speed += (target - speed) * Math.min(1, dt * 3);
        offset += speed * 42 * dt + dragV;
        dragV *= 0.92;
        if (Math.abs(dragV) < 0.05) dragV = 0;
      }
      for (let i = 0; i < CASES.length; i++) {
        const want = i === hovered ? 1 : 0;
        lift[i] =
          (lift[i] ?? 0) + (want - (lift[i] ?? 0)) * Math.min(1, dt * 10);
        const li = items[i];
        if (li && (!shown || interactive))
          li.style.transform = `translate3d(${xOf(i)}px,0,0)`;
      }
      draw(now);
      // the WebGL strip takes over only once every card is painted: until then the DOM cards stay
      if (!shown && ctx && canvas && loaded === CASES.length) {
        shown = true;
        canvas.style.opacity = "1";
        setGl(true);
      }
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([en]) => {
      visible = !!en?.isIntersecting && !document.hidden;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(box);

    const onResize = () => {
      measure();
      sizeCanvas();
    };
    window.addEventListener("resize", onResize);

    const sync = () => {
      items.forEach((li, i) => {
        li.style.transform = `translate3d(${xOf(i)}px,0,0)`;
      });
    };
    const enter = () => {
      target = 0.12;
      interactive = true;
      sync();
    };
    const leave = () => {
      target = 1;
      hovered = -1;
      // only keyboard focus keeps the strip interactive: a mouse press also focuses the link
      const el = document.activeElement;
      if (!(el && box.contains(el) && el.matches(":focus-visible")))
        interactive = false;
    };
    const focusIn = () => {
      interactive = true;
      sync();
    };
    const focusOut = (e: FocusEvent) => {
      if (!box.contains(e.relatedTarget as Node | null)) interactive = false;
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      dragX = e.clientX;
      dragV = 0;
      moved = 0;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      moved += Math.abs(dx);
      offset -= dx;
      dragV = -dx;
    };
    const up = () => {
      dragging = false;
    };
    const blockClickAfterDrag = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    box.addEventListener("pointerenter", enter);
    box.addEventListener("pointerleave", leave);
    box.addEventListener("focusin", focusIn);
    box.addEventListener("focusout", focusOut);
    box.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    box.addEventListener("click", blockClickAfterDrag, true);
    const hoverHandlers = anchors.map((a, i) => {
      const on = () => {
        hovered = i;
      };
      a.addEventListener("pointerenter", on);
      a.addEventListener("focus", on);
      return [a, on] as const;
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("focusin", focusIn);
      box.removeEventListener("focusout", focusOut);
      box.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      box.removeEventListener("click", blockClickAfterDrag, true);
      for (const [a, on] of hoverHandlers) {
        a.removeEventListener("pointerenter", on);
        a.removeEventListener("focus", on);
      }
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
      canvas?.remove();
    };
  }, [reduced]);

  // reduced motion: a plain row you scroll by hand, no drift and no lens
  if (reduced) {
    return (
      <ul className="flex snap-x gap-4 overflow-x-auto px-5 pb-2 lg:px-10">
        {CASES.map((c) => (
          <li
            key={c.slug}
            className="w-[64vw] shrink-0 snap-start sm:w-[300px]"
          >
            <CardLink c={c} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      ref={wrap}
      // the height and the first positions come from CSS, so the strip takes its place before any
      // JavaScript runs (it used to measure 0 px until then and the headline slid down on load)
      className="lens-strip relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <div ref={canvasHolder} aria-hidden="true" />
      <ul
        ref={track}
        className="absolute inset-0"
        style={{
          // the DOM cards (before WebGL, or without it): a soft fade on both edges
          maskImage:
            "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",
        }}
      >
        {CASES.map((c, i) => (
          <li
            key={c.slug}
            className="absolute top-0 left-0 will-change-transform"
            style={{
              width: "var(--cw)",
              transform: `translate3d(calc((var(--cw) + var(--gap)) * ${i - 1}),0,0)`,
            }}
          >
            <CardLink c={c} hidden={gl} first={i >= 1 && i <= 4} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArrowCircle() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 shrink-0 transition-transform duration-500 group-hover:rotate-45"
    >
      <path
        d="M9.45 14.55l5.1-5.1m0 0h-4.46m4.46 0v4.46M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// primary CTA with a light that runs around its border (the Povio "Let's talk" idea, in Axium blue)
function HeroButtons({ light = false }: { light?: boolean }) {
  const { t } = useTranslation("landing");
  // /portafolio pulls the full case list (~300 KB): fetch it on intent, not on first paint
  const intent = usePrefetchOnIntent();
  return (
    <div className="flex w-full max-w-[340px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={() =>
          document
            .getElementById("contacto")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className={`cta-shine ${light ? "cta-dark" : ""} group inline-flex min-h-[52px] items-center justify-center gap-3 px-7 text-[16px] font-medium sm:min-h-[56px]`}
      >
        <span className="relative">{t("home.hero.cta")}</span>
        <span className="relative">
          <ArrowCircle />
        </span>
      </button>
      <Link
        href="/portafolio"
        {...intent("/portafolio")}
        className={`inline-flex min-h-[52px] items-center justify-center rounded-full border px-7 text-[16px] font-medium transition-colors sm:min-h-[56px] ${light ? "border-[#0A1020]/15 text-[#0A1020]/80 hover:border-[#0A1020]/40 hover:text-[#0A1020]" : "border-white/20 text-white/85 hover:border-white/50 hover:text-white"}`}
      >
        {t("home.hero.ctaSecondary")}
      </Link>
    </div>
  );
}

function CardLink({
  c,
  hidden = false,
  first = false,
}: {
  c: Case;
  hidden?: boolean;
  /** one of the cards in view on load: fetched first, the rest after (the LCP is one of these) */
  first?: boolean;
}) {
  const intent = usePrefetchOnIntent();
  const href = `/casos-de-exito/${c.slug}`;
  return (
    <Link
      href={href}
      {...intent(href)}
      draggable={false}
      className="block rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-[#7ECFC3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#041034]"
    >
      <span
        className={`block transition-opacity duration-500 ${hidden ? "opacity-0" : ""}`}
      >
        <img
          src={optimized(c.src)}
          alt={`${c.name}: ${c.tag}`}
          draggable={false}
          loading="eager"
          fetchPriority={first ? "high" : "low"}
          className="aspect-[3/2] w-full rounded-[14px] bg-[#7f8aa3]/15 object-cover"
        />
        <span style={display} className="sr-only">
          {c.name}
        </span>
        <span className="sr-only">{c.tag}</span>
      </span>
    </Link>
  );
}

// light version: white pill, a faint blue light that runs slowly around the border
const CTA_CSS = `
@property --cta-angle{syntax:"<angle>";inherits:false;initial-value:0deg}
@property --cta-pct{syntax:"<percentage>";inherits:false;initial-value:6%}
.cta-shine{--fill:#fff;--hl:rgba(0,114,207,.55);position:relative;isolation:isolate;overflow:hidden;border-radius:999px;border:1.5px solid transparent;color:#0a1020;
background:linear-gradient(var(--fill),var(--fill)) padding-box,conic-gradient(from var(--cta-angle),rgba(255,255,255,.35),var(--hl) var(--cta-pct),#7ecfc3 calc(var(--cta-pct)*2),var(--hl) calc(var(--cta-pct)*3),rgba(255,255,255,.35) calc(var(--cta-pct)*4)) border-box;
box-shadow:0 0 0 1px rgba(255,255,255,.08),0 8px 30px -12px rgba(0,114,207,.45);
animation:cta-spin 6s linear infinite;
transition:--cta-pct .8s cubic-bezier(.25,1,.5,1),box-shadow .5s,background-color .3s}
.cta-shine::after{content:"";position:absolute;inset:0;margin:auto;width:100%;aspect-ratio:1;background:linear-gradient(-50deg,transparent,rgba(0,114,207,.10),transparent);mask-image:radial-gradient(circle at center bottom,transparent 40%,#000);z-index:-1;pointer-events:none;animation:cta-shimmer 6s linear infinite}
.cta-shine:hover,.cta-shine:focus-visible{--cta-pct:14%;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 10px 36px -10px rgba(0,114,207,.6)}
.cta-shine:focus-visible{outline:2px solid #7ecfc3;outline-offset:4px}
.cta-dark{--fill:#0a1020;color:#fff;box-shadow:0 10px 30px -14px rgba(10,16,32,.55)}
.cta-dark:hover,.cta-dark:focus-visible{box-shadow:0 12px 36px -12px rgba(0,114,207,.55)}
.lens-strip{--cw:70vw;--gap:14px;height:calc(var(--cw) * 2 / 3)}
@media (min-width:640px){.lens-strip{--cw:clamp(230px,20vw,320px);--gap:22px}}
@keyframes cta-spin{to{--cta-angle:360deg}}
@keyframes cta-shimmer{to{rotate:360deg}}
[data-offscreen] .cta-shine,[data-offscreen] .cta-shine::after{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.cta-shine,.cta-shine::after{animation:none}}
`;

// two tones to compare (2026-12-12): almost black, and light. The night blue one was dropped.
const BG = {
  black:
    "radial-gradient(60% 45% at 50% 30%, rgba(0,114,207,0.16) 0%, rgba(0,60,130,0.07) 45%, transparent 75%), radial-gradient(40% 30% at 50% 100%, rgba(0,114,207,0.08) 0%, transparent 70%), #04050a",
  light:
    "radial-gradient(60% 45% at 50% 28%, rgba(0,114,207,0.10) 0%, rgba(126,207,195,0.06) 45%, transparent 75%), linear-gradient(180deg, #f7f9fc 0%, #eef2f8 100%)",
};

export function HeroLensStrip({
  tone = "black",
}: { tone?: "black" | "light" }) {
  const { t } = useTranslation("landing");
  const light = tone === "light";
  const section = useRef<HTMLElement>(null);
  usePauseOffscreen(section);
  return (
    <section
      ref={section}
      data-nav-theme={light ? "light" : "dark"}
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
      style={{ background: BG[tone] }}
    >
      <style>{CTA_CSS}</style>
      {!light && (
        <span
          aria-hidden="true"
          className="grano-hero pointer-events-none absolute inset-0 -z-[5]"
        />
      )}
      <div className="container-section flex flex-1 flex-col items-center justify-end px-5 pt-24 pb-10 text-center sm:justify-center sm:pb-9 lg:pt-28">
        <h1
          style={display}
          className={`max-w-[16ch] text-balance text-[clamp(36px,10vw,48px)] leading-[1.02] tracking-[-0.035em] sm:text-[64px] xl:text-[78px] ${light ? "text-[#0A1020]" : "text-white"}`}
        >
          {t("home.hero.title")}
        </h1>
        {/* on a phone the long paragraph pushed the work off the screen: one short line instead */}
        <p
          className={`mt-4 text-[17px] leading-[1.45] sm:hidden ${light ? "text-[#0A1020]/70" : "text-white/75"}`}
        >
          {t("home.hero.subtitle")}
        </p>
        <p
          className={`mt-4 hidden max-w-[52ch] text-[16px] leading-[1.6] sm:block md:text-[17px] ${light ? "text-[#0A1020]/65" : "text-white/65"}`}
        >
          {t("home.hero.description")}
        </p>
        <div className="mt-7 flex w-full justify-center">
          <HeroButtons light={light} />
        </div>
      </div>
      <div className="pb-[6svh]">
        <LensStrip />
      </div>
    </section>
  );
}
