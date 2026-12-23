import { contactLinks } from '@/lib/data';
import { Section } from '@/components/ui/Section';

export const Contact: React.FC = () => {
    const email = contactLinks.find((link) => link.platform === 'Email');
    const others = contactLinks.filter((link) => link.platform !== 'Email');

    return (
        <Section id="contact" title="Contact" layout="stacked">
            <p className="max-w-2xl text-2xl md:text-3xl font-display font-medium leading-snug">
                Working on something that has to scale, or need AI wired into your backend? Send me a
                note.
            </p>

            {email && (
                <a
                    href={email.url}
                    className="mt-8 inline-block font-display text-2xl md:text-5xl font-semibold text-signal underline underline-offset-8 break-all"
                >
                    {email.label}
                </a>
            )}

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-display">
                {others.map((link) => (
                    <li key={link.platform}>
                        <a
                            href={link.url}
                            className="underline underline-offset-4 hover:text-signal"
                            {...(link.url.startsWith('http')
                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                : {})}
                        >
                            {link.platform === 'Resume' ? 'Download CV' : link.platform}
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
};
