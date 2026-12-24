import { JsonLd } from "~/components/StructuredData";
import { BLOG_SLUGS, fechaIso } from "~/data/blog-data";
import { esquemaBlog } from "~/lib/structured-data";
import blog from "~/locales/es/blog.json";
import BlogIndexContent from "./BlogIndexContent";

// la portada del blog es de cliente: sus datos estructurados van acá, en el servidor, con los
// títulos en español (los que lee Google); el título y la descripción, en el layout
const POSTS = blog.posts as Record<string, { title: string; date: string }>;

/** Newest first; articles of the same day keep the order of BLOG_SLUGS. */
const LIST = BLOG_SLUGS.map((slug) => ({
  slug,
  dateIso: fechaIso(POSTS[slug]?.date ?? ""),
})).sort((a, b) => (b.dateIso ?? "").localeCompare(a.dateIso ?? ""));

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        datos={esquemaBlog(
          LIST.map(({ slug, dateIso }) => ({
            slug,
            titulo: POSTS[slug]?.title ?? slug,
            fecha: dateIso,
          }))
        )}
      />
      <BlogIndexContent posts={LIST} />
    </>
  );
}
