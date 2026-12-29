import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { formatDate, getPosts } from '@/lib/posts';

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Notes from building backend, data and AI systems in production.',
    alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
};

export default async function BlogPage() {
    const posts = await getPosts();
    if (posts.length === 0) notFound();

    const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

    return (
        <>
            <Header showBlog />
            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-36 pb-28">
                <h1 className="text-[2rem] sm:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1]">Blog</h1>
                <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-soft">
                    Notes from building backend, data and AI systems in production: what worked, what broke,
                    and what I&apos;d do again.
                </p>

                {years.map((year) => (
                    <section key={year} className="mt-16">
                        <h2 className="font-mono text-xs text-soft">{year}</h2>
                        <ul className="mt-6 space-y-8">
                            {posts
                                .filter((post) => post.date.startsWith(year))
                                .map((post) => (
                                    <li key={post.slug}>
                                        <Link href={`/blog/${post.slug}`} className="group block">
                                            <span className="text-lg group-hover:text-soft transition-colors">{post.title}</span>
                                            <span className="mt-1 block max-w-[42rem] text-[16px] leading-relaxed text-soft">
                                                {post.description}
                                            </span>
                                            <span className="mt-2 block font-mono text-xs text-soft">
                                                {formatDate(post.date)} · {post.readingMinutes} min read
                                                {post.draft && ' · draft'}
                                            </span>
                                            {post.tags && (
                                                <span className="mt-1 block text-xs text-soft">{post.tags.join(' · ')}</span>
                                            )}
                                        </Link>
                                    </li>
                                ))}
                        </ul>
                    </section>
                ))}
            </main>
            <Footer />
        </>
    );
}
