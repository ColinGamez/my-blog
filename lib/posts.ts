import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  publishedAt: string;
  tags: string[];
  description: string;
  image?: string;
}

export interface Post extends PostMeta {
  content: string;
  htmlContent: string;
}

const postsDirectory = path.join(process.cwd(), "content", "posts");

function formatJPDate(dateStr: string): string {
  const plainDateMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (plainDateMatch) {
    return `${plainDateMatch[1]}年${plainDateMatch[2]}月${plainDateMatch[3]}日`;
  }

  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;

  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hasTime = /[T\s]\d{2}:\d{2}/.test(dateStr);

  if (!hasTime) {
    return `${year}年${String(month).padStart(2, "0")}月${String(day).padStart(2, "0")}日`;
  }

  const hours = d.getHours();
  const minutes = d.getMinutes();

  return `${year}年${String(month).padStart(2, "0")}月${String(day).padStart(2, "0")}日 ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function getSortTimestamp(dateStr: string): number {
  const timestamp = Date.parse(dateStr);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function getYearMonth(dateStr: string): { year: string; month: string } | null {
  const match = dateStr.match(/^(\d{4})-(\d{2})/);
  if (!match) return null;
  return { year: match[1], month: match[2] };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  const files = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".md"));
  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const filePath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data } = matter(fileContents);
    return {
      slug,
      title: data.title || slug,
      date: data.date ? formatJPDate(data.date) : "",
      publishedAt: data.date || "",
      tags: data.tags || [],
      description: data.description || "",
      image: data.image,
    };
  });
  return posts.sort((a, b) => {
    return getSortTimestamp(b.publishedAt) - getSortTimestamp(a.publishedAt);
  });
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeStringify)
    .process(content);

  return {
    slug,
    title: data.title || slug,
    date: data.date ? formatJPDate(data.date) : "",
    publishedAt: data.date || "",
    tags: data.tags || [],
    description: data.description || "",
    image: data.image,
    content,
    htmlContent: String(result),
  };
}

export function getAllTags(): { tag: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    }
  }
  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}

export function getArchiveMonths(): { year: string; month: string; count: number }[] {
  const posts = getAllPosts();
  const monthMap = new Map<string, number>();
  for (const post of posts) {
    const yearMonth = getYearMonth(post.publishedAt);
    if (yearMonth) {
      const key = `${yearMonth.year}-${yearMonth.month}`;
      monthMap.set(key, (monthMap.get(key) || 0) + 1);
    }
  }
  return Array.from(monthMap.entries())
    .map(([key, count]) => {
      const [year, month] = key.split("-");
      return { year, month, count };
    })
    .sort((a, b) => `${b.year}-${b.month}`.localeCompare(`${a.year}-${a.month}`));
}

export function getPostsByMonth(year: string, month: string): PostMeta[] {
  return getAllPosts().filter((post) => {
    const yearMonth = getYearMonth(post.publishedAt);
    return yearMonth && yearMonth.year === year && yearMonth.month === month;
  });
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}
