import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { caseStudies, getCaseStudy } from '@/lib/data';
import { ProjectScreenshot } from '@/components/ui/ProjectScreenshot';
import { SystemDiagram } from '@/components/ui/SystemDiagram';
import { JsonLd } from '@/components/JsonLd';
import { PERSON_ID, SITE_URL } from '@/lib/site';
import { getPosts } from '@/lib/posts';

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

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const study = getCaseStudy((await params).slug);
    if (!study) notFound();

    const others = caseStudies.filter((other) => other.slug !== study.slug);
    const hasPosts = (await getPosts()).length > 0;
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
            <Header showBlog={hasPosts} />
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

                    {study.screenshot && (
                        <figure className="mt-14 lg:-mx-16">
                            <ProjectScreenshot
                                shot={study.screenshot}
                                sizes="(min-width: 1024px) 896px, 100vw"
                                zoomable
                            />
                        </figure>
                    )}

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
                        <SectionTitle>The problem</SectionTitle>
                        <div className="mt-5 max-w-[42rem] space-y-4 text-[17px] leading-relaxed">
                            {study.problem.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>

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
                        <p className="mt-3 max-w-[42rem] text-[15px] leading-relaxed text-soft">
                            Hover or tap a part to see what it talks to, or hover a step below to follow it through the
                            system.
                        </p>
                        <div className="mt-6">
                            <SystemDiagram diagram={study.system} title={study.name} />
                        </div>
                    </section>

                    {study.services && (
                        <section className="mt-16">
                            <SectionTitle>Services</SectionTitle>
                            <div className="mt-5 overflow-x-auto">
                                <table className="w-full border-collapse text-left text-[15px]">
                                    <thead>
                                        <tr className="text-soft">
                                            <th scope="col" className="border-b border-line py-2 pr-6 font-normal">Service</th>
                                            <th scope="col" className="border-b border-line py-2 font-normal">What it does</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {study.services.map((service) => (
                                            <tr key={service.name} className={service.mine ? '' : 'text-soft'}>
                                                <td className="border-b border-line py-2 pr-6 align-top font-mono text-[13px] whitespace-nowrap">
                                                    {service.name}
                                                </td>
                                                <td className="border-b border-line py-2 align-top">
                                                    {service.role}
                                                    {service.mine && <span className="ml-2 text-xs text-ink">· my part</span>}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}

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

                    {study.results.length > 0 && (
                        <section className="mt-16">
                            <SectionTitle>Results</SectionTitle>
                            <ul className="mt-5 max-w-[42rem] list-disc space-y-2 pl-5 text-[17px] leading-relaxed marker:text-line">
                                {study.results.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}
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
