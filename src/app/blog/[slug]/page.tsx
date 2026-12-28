import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Wrench } from 'lucide-react';
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/blog';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-8 mb-3 text-lg sm:text-xl font-bold forge-text" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-6 mb-2 text-base sm:text-lg font-bold forge-text" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="my-3 text-sm sm:text-[15px] forge-text-muted leading-relaxed" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-3 list-disc pl-5 space-y-1.5 text-sm forge-text-muted" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-3 list-decimal pl-5 space-y-1.5 text-sm forge-text-muted" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold forge-text" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-cyan-500 underline hover:text-cyan-400" {...props} />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-4 border-l-2 border-cyan-500 pl-4 italic forge-text-muted"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="my-4 rounded-xl border border-[var(--app-card-border)] bg-[var(--app-bg-secondary)] p-4 overflow-x-auto text-xs font-mono forge-text leading-relaxed"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="rounded bg-[var(--app-bg-secondary)] px-1.5 py-0.5 text-[0.85em] font-mono text-cyan-500 in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-inherit"
      {...props}
    />
  ),
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Guide Not Found',
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const otherPosts = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'UXForge',
    },
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 forge-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Link
        href="/blog/"
        className="inline-flex items-center gap-1.5 text-xs forge-text-muted hover:text-cyan-500 mb-6 transition-colors"
      >
        <ArrowLeft className="h-3 w-3" />
        Back to All Guides
      </Link>

      <article className="forge-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--app-card-border)] bg-[var(--app-input-bg)] px-2.5 py-0.5 text-cyan-500 font-semibold">
            <BookOpen className="h-3.5 w-3.5" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 forge-text-muted">
            <Calendar className="h-3.5 w-3.5" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1 forge-text-muted">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight forge-text leading-tight">
          {post.title}
        </h1>

        <p className="mt-4 text-sm sm:text-base forge-text-muted leading-relaxed border-b border-[var(--app-card-border)] pb-6">
          {post.description}
        </p>

        <div className="mt-6">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>

        {post.relatedToolRoute && post.relatedToolName && (
          <div className="mt-10 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-500 font-semibold mb-1">
                <Wrench className="h-3.5 w-3.5" />
                <span>Interactive Studio</span>
              </div>
              <p className="text-sm font-bold forge-text">
                Test these parameters live in {post.relatedToolName}
              </p>
            </div>

            <Link
              href={post.relatedToolRoute}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 py-2 text-xs font-semibold text-white transition-colors shrink-0"
            >
              <span>Open Tool</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </article>

      {otherPosts.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-mono uppercase tracking-wider forge-text-muted mb-4">
            More Engineering Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}/`}
                className="forge-card rounded-2xl p-5 block"
              >
                <div className="text-[11px] font-mono text-cyan-500 mb-1.5">
                  {other.category} • {other.readTime}
                </div>
                <h3 className="text-sm font-bold forge-text leading-snug">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
