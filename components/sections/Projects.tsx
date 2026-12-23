import Image from 'next/image';
import { projects } from '@/lib/data';
import { Details } from '@/components/ui/Details';

export const Projects: React.FC = () => (
    <section id="projects" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Projects</h2>

        <div className="mt-8 space-y-14">
            {projects.map((project) => {
                const hasLink = project.link && project.link !== '#';
                return (
                    <article key={project.id}>
                        {project.image && (
                            <Image
                                src={project.image}
                                alt={`${project.title} screenshot`}
                                width={1400}
                                height={875}
                                className="mb-5 w-full rounded-lg border border-line"
                            />
                        )}

                        <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-lg">{project.title}</h3>
                            {hasLink && (
                                <a
                                    href={project.link}
                                    className="shrink-0 text-sm text-soft hover:text-ink transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visit
                                </a>
                            )}
                        </div>
                        <p className="mt-1 max-w-[42rem] text-[17px] leading-relaxed text-soft">{project.description}</p>
                        <p className="mt-3 font-mono text-xs text-soft">{project.technologies.join(', ')}</p>

                        <Details>
                            <p>
                                <span className="text-ink">The problem. </span>
                                {project.problem}
                            </p>
                            <p>
                                <span className="text-ink">What I built. </span>
                                {project.solution}
                            </p>
                            <p>
                                <span className="text-ink">Result. </span>
                                {project.impact}
                            </p>
                        </Details>
                    </article>
                );
            })}
        </div>
    </section>
);
