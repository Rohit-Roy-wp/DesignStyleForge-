import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTime: string;
  relatedToolName?: string;
  relatedToolRoute?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function estimateReadTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function parseMdxFile(fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx$/, '');
  const fullPath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    category: String(data.category ?? 'Engineering'),
    publishedAt: String(data.publishedAt ?? '2026-01-01'),
    readTime: data.readTime ? String(data.readTime) : estimateReadTime(content),
    relatedToolName: data.relatedToolName ? String(data.relatedToolName) : undefined,
    relatedToolRoute: data.relatedToolRoute ? String(data.relatedToolRoute) : undefined,
    content,
  };
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith('.mdx'));

  return files
    .map((file) => {
      const { content: _content, ...meta } = parseMdxFile(file);
      return meta;
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  return parseMdxFile(`${slug}.mdx`);
}

