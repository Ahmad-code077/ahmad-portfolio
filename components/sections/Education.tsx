import { education } from '@/lib/data';
import { ArrowUpRightIcon } from '@/components/ui/Icons';

export const Education: React.FC = () => (
    <section id="education" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Education and certifications</h2>

        <ul className="mt-8 space-y-6">
            {education.map((item) => (
                <li key={item.title} className="flex items-baseline justify-between gap-4">
                    <div>
                        <p className="text-[17px]">{item.title}</p>
                        <p className="text-[15px] text-soft">
                            {item.school}
                            {item.credential && (
                                <>
                                    {', '}
                                    <a
                                        href={item.credential}
                                        className="inline-flex items-center gap-0.5 text-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink transition-colors"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        credential
                                        <ArrowUpRightIcon width={12} height={12} />
                                    </a>
                                </>
                            )}
                        </p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-soft">{item.period}</p>
                </li>
            ))}
        </ul>
    </section>
);
