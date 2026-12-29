import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { JsonLd } from '@/components/JsonLd';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { contactLinks, education, experience, profile } from '@/lib/data';
import { getPosts } from '@/lib/posts';
import { PERSON_ID, SITE_URL, WEBSITE_ID } from '@/lib/site';

export const metadata: Metadata = {
    title: 'About',
    description:
        'Ahmad Mamoon (Muhammad Ahmad) is a senior software engineer in Lahore, Pakistan, building backend, data and AI systems that run in production on AWS and Kubernetes.',
    alternates: { canonical: '/about' },
};

const WHAT_I_DO = [
    {
        title: 'Backend and distributed systems',
        body: 'APIs, microservices and background workers that keep going when something fails. Mostly Node.js, NestJS and FastAPI, with RabbitMQ, SQS, Redis and Temporal for the work that happens off the request path.',
    },
    {
        title: 'Data pipelines',
        body: 'Moving and reshaping data between PostgreSQL, Snowflake, Redshift, Oracle and S3, then proving it arrived intact. Parquet, pandas and PyArrow do most of the lifting.',
    },
    {
        title: 'AI systems',
        body: "RAG pipelines, AI agents with tool calling and vector search, built with LangChain, LangGraph and MCP. I care most about the checks around the model, so it can't make things up.",
    },
    {
        title: 'Cloud and DevOps',
        body: 'Taking a service from code to production on AWS and Kubernetes with Helm, Terraform and CI/CD, with least-privilege access from the start.',
    },
];

const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE_URL}/about`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-[15px] text-soft">{children}</h2>
);

export default async function AboutPage() {
    const hasPosts = (await getPosts()).length > 0;
    const email = contactLinks.find((link) => link.platform === 'Email');
    const resume = contactLinks.find((link) => link.platform === 'Resume');
    const degree = education[0];

    const facts = [
        { label: 'Role', value: profile.role },
        { label: 'Company', value: profile.company },
        { label: 'Location', value: 'Lahore, Pakistan' },
        { label: 'Education', value: `${degree.title}, ${degree.school}` },
        { label: 'Legal name', value: 'Muhammad Ahmad' },
    ];

    return (
        <>
            <Header showBlog={hasPosts} />
            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-36 pb-28">
                <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {profile.portrait && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={profile.portrait}
                            alt={profile.name}
                            width={88}
                            height={88}
                            className="size-[88px] shrink-0 rounded-full bg-line object-cover"
                        />
                    )}
                    <div>
                        <h1 className="text-[2rem] sm:text-[2.5rem] font-medium tracking-[-0.03em] leading-[1.1]">{profile.name}</h1>
                        <p className="mt-2 text-lg text-soft">
                            {profile.role} at {profile.company}, based in Lahore.
                        </p>
                    </div>
                </header>

                <p className="mt-8 max-w-[40rem] text-lg leading-relaxed">
                    I build backend and AI systems, plus the data pipelines and cloud setup that keep them running.
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-soft">
                    {resume && (
                        <li>
                            <a href={resume.url} target="_blank" rel="noopener" className="hover:text-ink transition-colors">
                                Resume
                            </a>
                        </li>
                    )}
                    {email && (
                        <li>
                            <a href={email.url} className="hover:text-ink transition-colors">
                                {email.label}
                            </a>
                        </li>
                    )}
                    <li>
                        <Link href="/#book" className="hover:text-ink transition-colors">
                            Book a call
                        </Link>
                    </li>
                </ul>

                <dl className="mt-12 grid gap-x-8 gap-y-3 border-y border-line py-6 text-[15px] sm:grid-cols-[8rem_1fr]">
                    {facts.map((fact) => (
                        <div key={fact.label} className="contents">
                            <dt className="text-soft">{fact.label}</dt>
                            <dd className="mb-2 sm:mb-0">{fact.value}</dd>
                        </div>
                    ))}
                </dl>

                <section className="mt-16">
                    <SectionTitle>Profile</SectionTitle>
                    <div className="mt-5 max-w-[42rem] space-y-4 text-[17px] leading-relaxed">
                        <p>
                            I started on the frontend, turning Figma designs into React components. Then I went full
                            stack, and then deeper into the backend. These days most of my time goes into backend, data
                            and AI work: Python and FastAPI, Node.js and NestJS, PostgreSQL and Redis, Temporal for
                            long-running jobs, and AWS and Kubernetes to run it all.
                        </p>
                        <p>
                            The part I care about most is what happens after launch. Data that&apos;s actually verified,
                            jobs that survive failures, and AI features that don&apos;t make things up.
                        </p>
                    </div>
                </section>

                <section className="mt-16">
                    <SectionTitle>What I do</SectionTitle>
                    <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {WHAT_I_DO.map((item) => (
                            <div key={item.title}>
                                <h3 className="text-[17px]">{item.title}</h3>
                                <p className="mt-1 text-[15px] leading-relaxed text-soft">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-16">
                    <SectionTitle>Experience</SectionTitle>
                    <ol className="mt-6 space-y-10">
                        {experience.map((job) => (
                            <li key={job.id} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                                <p className="font-mono text-xs text-soft sm:pt-1.5">
                                    {job.period.start} – {job.period.end}
                                </p>
                                <div>
                                    <h3 className="text-[17px]">{job.title}</h3>
                                    <p className="text-[15px] text-soft">
                                        {job.company}, {job.location.split(',')[0]}
                                    </p>
                                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/85 marker:text-line">
                                        {[job.description, ...job.impact].map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="mt-16">
                    <SectionTitle>Education and certifications</SectionTitle>
                    <ul className="mt-6 space-y-5">
                        {education.map((item) => (
                            <li key={item.title} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                                <p className="font-mono text-xs text-soft sm:pt-1.5">{item.period}</p>
                                <div>
                                    <p className="text-[17px]">{item.title}</p>
                                    <p className="text-[15px] text-soft">
                                        {item.school}
                                        {item.credential && (
                                            <>
                                                {', '}
                                                <a
                                                    href={item.credential}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-0.5 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink transition-colors"
                                                >
                                                    credential
                                                    <ArrowUpRightIcon width={12} height={12} />
                                                </a>
                                            </>
                                        )}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
            <Footer />
            <JsonLd data={aboutSchema} />
        </>
    );
}
