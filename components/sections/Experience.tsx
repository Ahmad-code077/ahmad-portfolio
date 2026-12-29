'use client';

import { useEffect, useRef, useState } from 'react';
import { experience } from '@/lib/data';

/**
 * Vertical timeline whose line fills in as you scroll. The fill and the dots
 * are updated straight on the DOM from one rAF-throttled scroll handler so
 * scrolling never triggers a React render.
 */
export const Experience: React.FC = () => {
    const listRef = useRef<HTMLOListElement>(null);
    const fillRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const list = listRef.current;
        const fill = fillRef.current;
        if (!list || !fill) return;

        const dots = Array.from(list.querySelectorAll<HTMLElement>('[data-dot]'));
        let frame = 0;

        const update = () => {
            frame = 0;
            const mark = window.innerHeight * 0.6;
            const rect = list.getBoundingClientRect();
            const height = Math.max(0, Math.min(mark - rect.top - 8, rect.height - 8));
            fill.style.height = `${height}px`;
            dots.forEach((dot) => {
                dot.dataset.reached = String(dot.getBoundingClientRect().top + 5 < mark);
            });
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    return (
        <section id="experience" className="mt-28 scroll-mt-20">
            <h2 className="text-[15px] text-soft">Experience</h2>

            <ol ref={listRef} className="relative mt-8">
                <span aria-hidden="true" className="absolute left-[5px] top-2 bottom-0 w-px bg-line" />
                <span
                    ref={fillRef}
                    aria-hidden="true"
                    className="absolute left-[5px] top-2 w-px bg-ink"
                    style={{ height: 0 }}
                />

                {experience.map((job) => (
                    <li key={job.id} className="relative pl-9 pb-14 last:pb-0">
                        <span
                            data-dot
                            data-reached="false"
                            aria-hidden="true"
                            className="absolute left-0 top-[9px] size-[11px] rounded-full border border-line bg-paper transition-colors motion-reduce:transition-none data-[reached=true]:border-ink data-[reached=true]:bg-ink"
                        />

                        <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-lg">{job.company}</h3>
                            <p className="shrink-0 font-mono text-xs text-soft">
                                {job.period.start}&ndash;{job.period.end}
                            </p>
                        </div>
                        <p className="text-soft">{job.title}</p>

                        <p className="mt-4 text-[17px] leading-relaxed text-ink/90">{job.description}</p>

                        <JobDetails id={job.id} impact={job.impact} technologies={job.technologies} />
                    </li>
                ))}
            </ol>
        </section>
    );
};

const VISIBLE_POINTS = 2;

/** Extra points stay in the HTML (hidden, not unmounted) so crawlers still read them. */
const JobDetails: React.FC<{ id: string; impact: string[]; technologies?: string[] }> = ({
    id,
    impact,
    technologies,
}) => {
    const [open, setOpen] = useState(false);
    const collapsible = impact.length > VISIBLE_POINTS;
    const extraId = `${id}-more`;
    const hidden = collapsible && !open;

    return (
        <div className="mt-4 text-[15px] leading-relaxed text-ink/80">
            <ul id={extraId} className="list-disc pl-5 space-y-2 marker:text-line">
                {impact.map((item, index) => (
                    <li key={item} hidden={hidden && index >= VISIBLE_POINTS}>
                        {item}
                    </li>
                ))}
            </ul>
            {technologies && (
                <p hidden={hidden} className="mt-3 font-mono text-xs text-soft">
                    {technologies.join(', ')}
                </p>
            )}
            {collapsible && (
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={extraId}
                    onClick={() => setOpen((value) => !value)}
                    className="mt-3 text-sm text-soft hover:text-ink transition-colors"
                >
                    {open ? 'Show less' : `Show ${impact.length - VISIBLE_POINTS} more`}
                </button>
            )}
        </div>
    );
};
