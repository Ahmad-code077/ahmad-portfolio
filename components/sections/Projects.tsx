import Link from 'next/link';
import { caseStudies, sideProjects } from '@/lib/data';
import { ArrowUpRightIcon } from '@/components/ui/Icons';

export const Projects: React.FC = () => (
    <section id="projects" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Projects</h2>

        <div className="mt-8 space-y-12">
            {caseStudies.map((study) => (
                <article key={study.slug}>
                    <h3 className="text-lg">
                        <Link href={`/projects/${study.slug}`} className="hover:text-soft transition-colors">
                            {study.title}
                        </Link>
                    </h3>
                    <p className="mt-1 max-w-[42rem] text-[17px] leading-relaxed text-soft">{study.summary}</p>
                    <p className="mt-3 font-mono text-xs text-soft">{study.technologies.slice(0, 8).join(', ')}</p>
                    <Link
                        href={`/projects/${study.slug}`}
                        className="mt-4 inline-block text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
                        aria-label={`Read more about ${study.name}`}
                    >
                        Read more
                    </Link>
                </article>
            ))}
        </div>

        <h3 className="mt-16 text-[15px] text-soft">Older projects</h3>
        <ul className="mt-6 space-y-7">
            {sideProjects.map((project) => (
                <li key={project.id}>
                    <div className="flex items-baseline justify-between gap-4">
                        <p className="text-[17px]">{project.title}</p>
                        {project.link && (
                            <a
                                href={project.link}
                                className="inline-flex shrink-0 items-center gap-1 text-sm text-soft hover:text-ink transition-colors"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} (live site)`}
                            >
                                Live
                                <ArrowUpRightIcon />
                            </a>
                        )}
                    </div>
                    <p className="text-[15px] text-soft">{project.description}</p>
                    <p className="mt-2 font-mono text-xs text-soft">{project.technologies.join(', ')}</p>
                </li>
            ))}
        </ul>
    </section>
);
