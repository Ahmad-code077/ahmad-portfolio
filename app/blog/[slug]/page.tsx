import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { JsonLd } from '@/components/JsonLd';
import { formatDate, getPost, getPosts } from '@/lib/posts';
import { PERSON_ID, SITE_URL } from '@/lib/site';

export const dynamicParams = false;

const SHARE_IMAGE = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Ahmad Mamoon, Senior Software Engineer' };

export async function generateStaticParams() {
    return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const post = await getPost((await params).slug);
    if (!post) return {};
    const path = `/blog/${post.slug}`;
    return {
        title: post.title,
        description: post.description,
        alternates: { canonical: path },
        robots: post.draft ? { index: false, follow: false } : undefined,
        openGraph: {
            type: 'article',
            url: path,
            title: post.title,
            description: post.description,
            publishedTime: post.date,
            authors: ['Ahmad Mamoon'],
            images: [SHARE_IMAGE],
        },
        twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [SHARE_IMAGE] },
    };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    const { default: Content } = await import(`@/content/blog/${slug}.mdx`);
    const others = (await getPosts()).filter((other) => other.slug !== slug).slice(0, 3);
    const url = `${SITE_URL}/blog/${slug}`;

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BlogPosting',
                '@id': `${url}#post`,
                headline: post.title,
                description: post.description,
                datePublished: post.date,
                url,
                mainEntityOfPage: url,
                image: `${SITE_URL}/opengraph-image.png`,
                author: { '@id': PERSON_ID },
                keywords: post.tags?.join(', '),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Ahmad Mamoon', item: SITE_URL },
                    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
                    { '@type': 'ListItem', position: 3, name: post.title, item: url },
                ],
            },
        ],
    };

    return (
        <>
            <Header showBlog />
            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-32 pb-28">
                <Link href="/blog" className="text-sm text-soft hover:text-ink transition-colors">
                    All posts
                </Link>

                <article className="mt-8">
                    <header>
                        <h1 className="text-[2rem] sm:text-[2.5rem] font-medium tracking-[-0.03em] leading-[1.12]">{post.title}</h1>
                        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-soft">{post.description}</p>
                        <p className="mt-6 font-mono text-xs text-soft">
                            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                            {post.draft && ' · draft'}
                        </p>
                    </header>

                    <div className="mt-12 max-w-[42rem]">
                        <Content />
                    </div>
                </article>

                <nav aria-label="More posts" className="mt-24 border-t border-line pt-10">
                    {others.length > 0 && (
                        <>
                            <h2 className="text-[15px] text-soft">More posts</h2>
                            <ul className="mt-6 space-y-5">
                                {others.map((other) => (
                                    <li key={other.slug}>
                                        <Link href={`/blog/${other.slug}`} className="group block">
                                            <span className="text-[17px] group-hover:text-soft transition-colors">{other.title}</span>
                                            <span className="block text-[15px] text-soft">{other.description}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                    <p className="mt-12 text-[17px]">
                        Want to talk about something like this?{' '}
                        <Link href="/#book" className="underline decoration-line underline-offset-4 hover:decoration-ink transition-colors">
                            Book a call
                        </Link>
                    </p>
                </nav>
            </main>
            <Footer />
            <JsonLd data={schema} />
        </>
    );
}
