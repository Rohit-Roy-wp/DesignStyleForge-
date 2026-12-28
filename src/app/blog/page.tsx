import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Wrench } from 'lucide-react';
import { getAllBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Frontend Engineering Guides & Blog',
  description:
    'Practical CSS, HTML5 Canvas, and UI accessibility tutorials for web developers building glassmorphism, pixel art, glitch animations, and modern design systems.',
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8 forge-text">
      <div className="max-w-3xl mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs forge-text-muted hover:text-cyan-500 mb-4 transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Tools Directory
        </Link>

        <div className="flex items-center gap-2 text-cyan-500 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
          <BookOpen className="h-4 w-4" />
          <span>Engineering Guides</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight forge-text">
          CSS, Canvas &amp; UI Architecture Notes
        </h1>
        <p className="mt-3 text-sm sm:text-base forge-text-muted leading-relaxed">
          Practical implementation guides covering browser rendering, GPU-friendly animations, accessibility, and canvas pipelines behind UXForge generators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="forge-card rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-md border border-[var(--app-card-border)] bg-[var(--app-input-bg)] px-2.5 py-0.5 text-[11px] font-mono font-medium text-cyan-500">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono forge-text-muted">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold forge-text leading-snug">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="hover:text-cyan-500 transition-colors"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-xs forge-text-muted leading-relaxed">
                {post.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--app-card-border)] flex items-center justify-between gap-3">
              {post.relatedToolRoute && post.relatedToolName ? (
                <Link
                  href={post.relatedToolRoute}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono forge-text-muted hover:text-cyan-500 transition-colors truncate"
                >
                  <Wrench className="h-3 w-3 shrink-0" />
                  <span className="truncate">{post.relatedToolName}</span>
                </Link>
              ) : (
                <span className="text-[11px] font-mono forge-text-muted">
                  {post.publishedAt}
                </span>
              )}

              <Link
                href={`/blog/${post.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-500 hover:underline shrink-0"
              >
                <span>Read Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

