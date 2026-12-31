import { marked } from "marked";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  cover?: string;
  readingMinutes: number;
  html: string;
}

const files = import.meta.glob("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

// Strip quotes only when they wrap the whole value, so `"Quoted": rest` stays intact.
function unquote(value: string): string {
  const q = value[0];
  if ((q === '"' || q === "'") && value.length > 1 && value.endsWith(q)) {
    return value.slice(1, -1).replace(new RegExp(`\\\\${q}`, "g"), q);
  }
  return value;
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = unquote(line.slice(idx + 1).trim());
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
}

function parseTags(value?: string): string[] {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((t) => unquote(t.trim()))
    .filter(Boolean);
}

export const posts: BlogPost[] = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    const { data, body } = parseFrontmatter(raw);
    const words = body.trim().split(/\s+/).length;
    return {
      slug,
      title: data.title || slug,
      date: data.date || "1970-01-01",
      excerpt: data.excerpt || "",
      author: data.author || "NeuraFlow",
      tags: parseTags(data.tags),
      cover: data.cover || undefined,
      readingMinutes: Math.max(1, Math.round(words / 220)),
      html: marked.parse(body, { async: false }) as string,
      draft: data.draft === "true",
    };
  })
  .filter((p) => !p.draft)
  .map(({ draft: _draft, ...p }) => p)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
