import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content", "insights");

export type InsightMeta = {
  slug: string;
  title: string;
  series: string;
  topic: string;
  date: string;
  excerpt: string;
  linkedin?: string;
};

export function getAllInsights(): InsightMeta[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(contentDir, file), "utf8");
      const { data } = matter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        series: String(data.series ?? ""),
        topic: String(data.topic ?? ""),
        date: String(data.date ?? ""),
        excerpt: String(data.excerpt ?? ""),
        linkedin: data.linkedin ? String(data.linkedin) : undefined,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsight(slug: string): { meta: InsightMeta; content: string } | null {
  const file = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: String(data.title ?? slug),
      series: String(data.series ?? ""),
      topic: String(data.topic ?? ""),
      date: String(data.date ?? ""),
      excerpt: String(data.excerpt ?? ""),
      linkedin: data.linkedin ? String(data.linkedin) : undefined,
    },
    content,
  };
}
