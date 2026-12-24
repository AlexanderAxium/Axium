import { notFound } from "next/navigation";
import { JsonLd } from "~/components/StructuredData";
import { nombreDeRuta } from "~/components/axium/pagina-texto";
import {
  BLOG_SLUGS,
  type BlogSlug,
  blogCover,
  fechaIso,
} from "~/data/blog-data";
import { ANCLA_SERVICIO } from "~/data/servicios-del-caso";
import {
  type IdServicio,
  PAGINAS_SERVICIO,
  rutaServicio,
} from "~/data/servicios-paginas";
import type { TextoPorIdioma } from "~/lib/alt";
import { casosPublicados } from "~/lib/casos-servidor";
import { SITIO, metaPagina, resumen } from "~/lib/seo";
import { migas } from "~/lib/structured-data";
import blog from "~/locales/es/blog.json";
import BlogPostContent from "./BlogPostContent";

// el texto del artículo en español: lo que lee Google (la web cambia de idioma en el navegador)
const POSTS = blog.posts as Record<
  string,
  {
    title: string;
    tituloSeo?: string;
    excerpt: string;
    date: string;
    categoria?: string;
    body: string;
    /** the pages this article leads to (SEO-109): services first, then other articles */
    enlaces?: string[];
  }
>;

/** The cover of each case the article shows as a card, by slug. The cases are heavy: only the path travels. */
function coversOf(body: string): Record<string, string> {
  return Object.fromEntries(
    casosPublicados().flatMap(({ slug, imagen }) =>
      imagen && body.includes(`(/casos-de-exito/${slug})`)
        ? [[slug, imagen]]
        : []
    )
  );
}

/** The service pages of the article, with the name of each page as the text of its link */
function servicesOf(links: string[]): { href: string; name: TextoPorIdioma }[] {
  return links
    .filter((href) => !href.startsWith("/blog/"))
    .map((href) => {
      const id = (Object.keys(PAGINAS_SERVICIO) as IdServicio[]).find(
        (s) => rutaServicio(s) === href
      );
      const name = nombreDeRuta(href);
      return {
        href,
        name: id ? ANCLA_SERVICIO[id] : { es: name, en: name, pt: name },
      };
    });
}

/** Three articles to read next: the ones this one links to, then the rest in the order of the blog */
function nextOf(slug: string, links: string[]): string[] {
  const linked = links.flatMap((href) =>
    href.startsWith("/blog/") ? [href.slice(6)] : []
  );
  return [...new Set([...linked, ...BLOG_SLUGS])]
    .filter((s) => s !== slug)
    .slice(0, 3);
}

/**
 * Las preguntas frecuentes de una guía, para su FAQPage (2026-12-07, SEO-110): los párrafos que empiezan con
 * «**¿…?**» bajo el subtítulo «## Preguntas frecuentes», hasta el subtítulo siguiente.
 */
function preguntasDe(body: string) {
  const bloques = body.split("\n\n");
  const desde = bloques.findIndex((b) => /^## Preguntas frecuentes/i.test(b));
  if (desde < 0) return [];
  const out: { q: string; a: string }[] = [];
  for (const b of bloques.slice(desde + 1)) {
    if (b.startsWith("## ")) break;
    const m = b.match(/^\*\*(¿.+?\?)\*\*\s*(.+)$/s);
    if (m?.[1] && m[2])
      out.push({
        q: m[1],
        a: m[2]
          .replace(/\*\*/g, "")
          .replace(/\[([^\]]+)\]\((?:\/|https:\/\/)[^)\s]*\)/g, "$1"),
      });
  }
  return out;
}

/**
 * Los ejemplos de una guía que enseña casos (SEO-137, 2026-12-08): cada «**Nombre, rubro.**» seguido, más
 * abajo, de su enlace «[…](/casos-de-exito/slug)». Sale como ItemList, en el orden del texto.
 */
function ejemplosDe(body: string, covers: Record<string, string>) {
  const bloques = body.split("\n\n");
  const out: { nombre: string; url: string; imagen?: string }[] = [];
  let nombre: string | null = null;
  let imagen: string | undefined;
  for (const b of bloques) {
    const n = b.match(/^\*\*([^*]+?)\.\*\*/);
    if (n?.[1]) {
      nombre = n[1];
      imagen = undefined;
      // a short example closes its own paragraph with the link to the case
      const own = b.match(/\]\((\/casos-de-exito\/[\w-]+)\)$/);
      if (own?.[1]) {
        out.push({
          nombre,
          url: own[1],
          imagen: covers[own[1].replace("/casos-de-exito/", "")],
        });
        nombre = null;
      }
      continue;
    }
    const img = b.match(/^!\[[^\]]*\]\((\/[^)\s]+)\)$/);
    if (img?.[1]) imagen = img[1];
    const caso = b.match(/^\[[^\]]+\]\((\/casos-de-exito\/[\w-]+)\)$/);
    if (caso?.[1] && nombre) {
      out.push({ nombre, url: caso[1], imagen });
      nombre = null;
    }
  }
  return out;
}

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!BLOG_SLUGS.includes(slug as (typeof BLOG_SLUGS)[number])) {
    return { title: "Blog" };
  }
  const post = POSTS[slug];
  return metaPagina({
    // el del buscador, si el titular pasa de los ~60 caracteres que muestra Google
    titulo: post?.tituloSeo ?? post?.title ?? "Blog",
    descripcion: resumen(post?.excerpt ?? ""),
    ruta: `/blog/${slug}`,
    imagen: blogCover(slug as BlogSlug),
    tipo: "article",
    publicado: post ? fechaIso(post.date) : undefined,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!BLOG_SLUGS.includes(slug as (typeof BLOG_SLUGS)[number])) {
    notFound();
  }
  const post = POSTS[slug];
  const esquema = post && {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITIO}${blogCover(slug as BlogSlug)}`,
    datePublished: fechaIso(post.date),
    inLanguage: "es-PE",
    mainEntityOfPage: `${SITIO}/blog/${slug}`,
    author: { "@type": "Organization", name: "Axium", url: SITIO },
    publisher: {
      "@type": "Organization",
      name: "Axium",
      logo: { "@type": "ImageObject", url: `${SITIO}/icon-512.png` },
    },
  };
  const faqs = post ? preguntasDe(post.body) : [];
  const faqPage = faqs.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const covers = coversOf(post?.body ?? "");
  const links = post?.enlaces ?? [];
  const ejemplos = post ? ejemplosDe(post.body, covers) : [];
  const itemList = post &&
    ejemplos.length > 0 && {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: post.title,
      numberOfItems: ejemplos.length,
      itemListElement: ejemplos.map((e, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: e.nombre,
        url: `${SITIO}${e.url}`,
        ...(e.imagen ? { image: `${SITIO}${e.imagen}` } : {}),
      })),
    };
  return (
    <>
      {esquema && (
        <JsonLd
          datos={[
            esquema,
            ...(faqPage ? [faqPage] : []),
            ...(itemList ? [itemList] : []),
            migas([
              ["Inicio", "/"],
              ["Blog", "/blog"],
              [post.title, `/blog/${slug}`],
            ]),
          ]}
        />
      )}
      <BlogPostContent
        slug={slug}
        dateIso={post && fechaIso(post.date)}
        covers={covers}
        services={servicesOf(links)}
        next={nextOf(slug, links)}
      />
    </>
  );
}
