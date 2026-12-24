/**
 * Reads the Markdown body of a blog article (src/locales/{es,en,pt}/blog.json) and says what each part is, so
 * the page can draw it (2026-12-24). The text is written as plain Markdown and never names a component: a run of
 * «**Title.** text» becomes rows, a paragraph that ends in the link of a case becomes a card, and so on.
 * The structured data (blog/[slug]/page.tsx) reads the same body, so its format cannot change on its own.
 */

/** `number` only when the author numbered it («**1. Qué hace.** …» or an ordered list) */
export type Lead = { number?: string; title: string; text: string };

export type CaseExample = {
  name: string;
  sector: string;
  text: string;
  slug: string;
  link: string;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "leads"; items: Lead[] }
  | { type: "trio"; items: Lead[] }
  | { type: "cases"; items: CaseExample[] }
  | { type: "jumps"; items: { href: string; title: string; text: string }[] }
  | { type: "versus"; items: { title: string; points: string[] }[] };

export type Faq = { q: string; a: string };
export type Section = {
  id: string;
  title: string;
  blocks: Block[];
  /** only the section of frequently asked questions */
  faqs?: Faq[];
};
export type Article = {
  intro: Block[];
  sections: Section[];
  /** the last section of a guide («Cuéntanos tu caso»): it is drawn as the closing call to action */
  closing?: { title: string; text: string };
  minutes: number;
};

/** «## Title {#anchor}»: the anchor is optional and lets other pages link to that part of the guide */
const HEADING = /^(#{2,3}) (.+?)(?:\s*\{#([\w-]+)\})?$/;
const IMAGE = /^!\[([^\]]*)\]\((\/[^)\s]+)\)$/;
const LIST_ITEM = /^(- |\d+\. )/;
const LEAD = /^\*\*([^*]+?)[.:]\*\*\s+(.+)$/s;
const QUESTION = /^\*\*([^*]+\?)\*\*\s+(.+)$/s;
const CASE =
  /^\*\*([^*]+?)\.\*\*\s+(.+?)\s*\[([^\]]+)\]\(\/casos-de-exito\/([\w-]+)\)$/s;
const JUMP = /^\[([^\]]+)\]\((#[\w-]+)\):?\s*(.*)$/s;

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The text after «Title:» usually starts in lower case; on its own line it needs a capital */
const capitalize = (text: string) =>
  text.replace(/^(\[?)(\p{Ll})/u, (_, open, letter) => {
    return `${open}${letter.toUpperCase()}`;
  });

function readLead(text: string): Lead | null {
  const m = text.match(LEAD);
  if (!m?.[1] || !m[2]) return null;
  const numbered = m[1].match(/^(\d+)\. (.+)$/);
  return {
    number: numbered?.[1],
    title: numbered?.[2] ?? m[1],
    text: capitalize(m[2]),
  };
}

const cells = (row: string) =>
  row
    .slice(1, -1)
    .split("|")
    .map((c) => c.trim());

function readBlock(text: string): Block {
  const image = text.match(IMAGE);
  if (image?.[2]) return { type: "image", src: image[2], alt: image[1] ?? "" };

  const heading = text.match(HEADING);
  if (heading?.[2]) return { type: "h3", text: heading[2] };

  const lines = text.split("\n");
  if (
    lines.length > 2 &&
    lines.every((l) => l.startsWith("|")) &&
    /^\|[\s:|-]+\|$/.test(lines[1] ?? "")
  )
    return {
      type: "table",
      head: cells(lines[0] ?? ""),
      rows: lines.slice(2).map(cells),
    };

  if (lines.length > 1 && lines.every((l) => LIST_ITEM.test(l))) {
    const ordered = /^\d/.test(lines[0] ?? "");
    const items = lines.map((l) => l.replace(LIST_ITEM, ""));
    const jumps = items.map((i) => i.match(JUMP));
    if (jumps.every((j) => j !== null))
      return {
        type: "jumps",
        items: jumps.map((j) => ({
          title: j[1] ?? "",
          href: j[2] ?? "",
          text: capitalize(j[3] ?? ""),
        })),
      };
    const leads = items.map(readLead);
    if (leads.every((l) => l !== null))
      return {
        type: "leads",
        items: leads.map((l, i) =>
          ordered ? { ...l, number: String(i + 1) } : l
        ),
      };
    return { type: "list", ordered, items };
  }
  return { type: "p", text };
}

/** Joins the paragraphs that belong together: the case examples, and three or more «**Title.** text» in a row */
function groupParagraphs(blocks: Block[]): Block[] {
  const out: Block[] = [];
  let i = 0;
  while (i < blocks.length) {
    const cases: CaseExample[] = [];
    const leads: Lead[] = [];
    let j = i;
    for (; j < blocks.length; j++) {
      const block = blocks[j];
      const m = block?.type === "p" ? block.text.match(CASE) : null;
      if (!m?.[1] || !m[2] || !m[3] || !m[4]) break;
      const comma = m[1].indexOf(", ");
      cases.push({
        name: comma < 0 ? m[1] : m[1].slice(0, comma),
        sector: comma < 0 ? "" : m[1].slice(comma + 2),
        text: m[2],
        link: m[3],
        slug: m[4],
      });
    }
    if (cases.length > 0) {
      out.push({ type: "cases", items: cases });
      i = j;
      continue;
    }
    for (j = i; j < blocks.length; j++) {
      const block = blocks[j];
      const lead = block?.type === "p" ? readLead(block.text) : null;
      if (!lead) break;
      leads.push(lead);
    }
    if (leads.length >= 3) {
      const trio = leads.length === 3 && leads.every((l) => !l.number);
      out.push({ type: trio ? "trio" : "leads", items: leads });
      i = j;
      continue;
    }
    const block = blocks[i];
    if (block) out.push(block);
    i++;
  }
  return out;
}

/** Two subtitles in a row with nothing but a list of points each («conviene A cuando», «conviene B cuando») */
function groupVersus(blocks: Block[]): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const [a, b, c, d, next] = blocks.slice(i, i + 5);
    if (
      a?.type === "h3" &&
      b?.type === "list" &&
      !b.ordered &&
      c?.type === "h3" &&
      d?.type === "list" &&
      !d.ordered &&
      (!next || next.type === "h3")
    ) {
      out.push({
        type: "versus",
        items: [
          { title: a.text, points: b.items },
          { title: c.text, points: d.items },
        ],
      });
      i += 3;
      continue;
    }
    if (a) out.push(a);
  }
  return out;
}

const readBlocks = (raw: string[]) =>
  groupVersus(groupParagraphs(raw.map(readBlock)));

export function readArticle(body: string): Article {
  const raw = body.split("\n\n").filter(Boolean);
  const words = body.replace(/\]\([^)]*\)/g, "").split(/\s+/).length;
  const intro: string[] = [];
  const parts: { id: string; title: string; raw: string[] }[] = [];
  for (const text of raw) {
    const heading = text.match(HEADING);
    if (heading?.[1] === "##" && heading[2]) {
      parts.push({
        id: heading[3] ?? slugify(heading[2]),
        title: heading[2],
        raw: [],
      });
      continue;
    }
    (parts.at(-1)?.raw ?? intro).push(text);
  }

  const sections: Section[] = parts.map(({ id, title, raw: own }) => {
    const faqs = own.map((text) => text.match(QUESTION));
    if (own.length > 2 && faqs.every((m) => m !== null))
      return {
        id,
        title,
        blocks: [],
        faqs: faqs.map((m) => ({ q: m[1] ?? "", a: m[2] ?? "" })),
      };
    return { id, title, blocks: readBlocks(own) };
  });

  // The guides end with one short paragraph right after the questions: an invitation, not a chapter
  const last = sections.at(-1);
  const lastBlock = last?.blocks[0];
  const closing =
    last &&
    lastBlock?.type === "p" &&
    last.blocks.length === 1 &&
    sections.at(-2)?.faqs
      ? { title: last.title, text: lastBlock.text }
      : undefined;

  return {
    intro: readBlocks(intro),
    sections: closing ? sections.slice(0, -1) : sections,
    closing,
    minutes: Math.max(1, Math.round(words / 200)),
  };
}
