import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { caseStudies, getCaseStudy } from '@/lib/data';
import type { Flow } from '@/lib/types';
import { JsonLd } from '@/components/JsonLd';
import { PERSON_ID, SITE_URL } from '@/lib/site';

export const dynamicParams = false;

const SHARE_IMAGE = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Ahmad Mamoon, Senior Software Engineer' };

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const study = getCaseStudy((await params).slug);
    if (!study) return {};
    const path = `/projects/${study.slug}`;
    return {
        title: study.title,
        description: study.summary,
        alternates: { canonical: path },
        // Setting openGraph here replaces the root one, so the shared card is named again.
        openGraph: { type: 'article', url: path, title: study.title, description: study.summary, images: [SHARE_IMAGE] },
        twitter: { card: 'summary_large_image', title: study.title, description: study.summary, images: [SHARE_IMAGE] },
    };
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-[15px] text-soft">{children}</h2>
);

/** Vertical flow, drawn like the experience timeline so the two read as one system. */
const FlowDiagram: React.FC<{ flow: Flow }> = ({ flow }) => (
    <figure>
        {flow.title && <figcaption className="mb-4 text-[17px]">{flow.title}</figcaption>}
        <ol className="relative">
            <span aria-hidden="true" className="absolute left-[5px] top-3 bottom-3 w-px bg-line" />
            {flow.steps.map((step) => (
                <li key={step} className="relative pl-8 py-1.5 font-mono text-[13px] leading-relaxed text-ink/85">
                    <span
                        aria-hidden="true"
                        className="absolute left-0 top-[13px] size-[11px] rounded-full border border-ink bg-paper"
                    />
                    {step}
                </li>
            ))}
        </ol>
        {flow.caption && <p className="mt-3 text-sm text-soft">{flow.caption}</p>}
    </figure>
);

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const study = getCaseStudy((await params).slug);
    if (!study) notFound();

    const others = caseStudies.filter((other) => other.slug !== study.slug);
    const url = `${SITE_URL}/projects/${study.slug}`;
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CreativeWork',
                '@id': `${url}#project`,
                name: study.title,
                description: study.summary,
                url,
                author: { '@id': PERSON_ID },
                keywords: study.technologies.join(', '),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Ahmad Mamoon', item: SITE_URL },
                    { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/#projects` },
                    { '@type': 'ListItem', position: 3, name: study.name, item: url },
                ],
            },
        ],
    };

    return (
        <>
            <Header />
            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-32 pb-28">
                <Link href="/#projects" className="text-sm text-soft hover:text-ink transition-colors">
                    All projects
                </Link>

                <article>
                    <header className="mt-8">
                        <h1 className="text-[2rem] sm:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.1]">
                            {study.title}
                        </h1>
                        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-soft">{study.summary}</p>

                        <dl className="mt-8 grid gap-x-8 gap-y-4 text-[15px] sm:grid-cols-[7rem_1fr]">
                            <dt className="text-soft">Role</dt>
                            <dd>{study.role}</dd>
                            {study.links.length > 0 && (
                                <>
                                    <dt className="text-soft">Links</dt>
                                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                                        {study.links.map((link) => (
                                            <a
                                                key={link.url}
                                                href={link.url}
                                                className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {link.label}
                                                <ArrowUpRightIcon />
                                            </a>
                                        ))}
                                    </dd>
                                </>
                            )}
                            <dt className="text-soft">Stack</dt>
                            <dd className="font-mono text-xs leading-relaxed text-soft sm:pt-1">
                                {study.technologies.join(', ')}
                            </dd>
                        </dl>
                    </header>

                    {study.numbers && (
                        <section aria-label="Numbers" className="mt-16 border-y border-line py-8">
                            <ul className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
                                {study.numbers.map((stat) => (
                                    <li key={stat.label}>
                                        <span className="block text-2xl font-medium tracking-[-0.02em]">{stat.value}</span>
                                        <span className="mt-1 block text-sm leading-snug text-soft">{stat.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <section className="mt-16">
                        <SectionTitle>Overview</SectionTitle>
                        <div className="mt-5 max-w-[42rem] space-y-4 text-[17px] leading-relaxed">
                            {study.overview.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>

                    <section className="mt-16">
                        <SectionTitle>What I built</SectionTitle>
                        <ul className="mt-5 max-w-[42rem] list-disc space-y-2 pl-5 text-[17px] leading-relaxed marker:text-line">
                            {study.built.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="mt-16">
                        <SectionTitle>Architecture</SectionTitle>
                        <div className="mt-6 grid gap-10 sm:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
                            {study.architecture.map((flow, i) => (
                                <FlowDiagram key={flow.title ?? i} flow={flow} />
                            ))}
                        </div>
                    </section>

                    <section className="mt-16">
                        <SectionTitle>Highlights</SectionTitle>
                        <div className="mt-6 space-y-8">
                            {study.highlights.map((highlight) => (
                                <div key={highlight.title}>
                                    <h3 className="text-[17px]">{highlight.title}</h3>
                                    <p className="mt-1 max-w-[42rem] text-[17px] leading-relaxed text-soft">
                                        {highlight.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </article>

                <nav aria-label="More projects" className="mt-24 border-t border-line pt-10">
                    <SectionTitle>More projects</SectionTitle>
                    <ul className="mt-6 space-y-5">
                        {others.map((other) => (
                            <li key={other.slug}>
                                <Link href={`/projects/${other.slug}`} className="group block">
                                    <span className="text-[17px] group-hover:text-soft transition-colors">{other.title}</span>
                                    <span className="block text-[15px] text-soft">{other.summary}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-12 text-[17px]">
                        Want to talk about work like this?{' '}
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
