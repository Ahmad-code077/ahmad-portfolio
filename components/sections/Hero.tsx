import { contactLinks, profile } from '@/lib/data';
import { GoToLink } from '@/components/ui/GoToLink';
import { CalendarIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons';

export const Hero: React.FC = () => {
    const email = contactLinks.find((link) => link.platform === 'Email');
    const github = contactLinks.find((link) => link.platform === 'GitHub');
    const linkedin = contactLinks.find((link) => link.platform === 'LinkedIn');
    const cv = contactLinks.find((link) => link.platform === 'Resume');

    const iconLink = 'text-soft hover:text-ink transition-colors';

    return (
        <section id="top">
            <h1 className="text-[2rem] sm:text-5xl font-medium tracking-[-0.035em] leading-[1.08]">
                I build the AI pipelines and distributed backends behind products that stay fast
                under real traffic.
            </h1>

            <p className="mt-8 max-w-[40rem] text-lg text-soft leading-relaxed">
                I&apos;m {profile.name}, a {profile.role.toLowerCase()} focused on {profile.focus}. I&apos;ve shipped
                real-time chat, payments, and healthcare platforms, and I own the queues, schemas, and
                infrastructure that keep them running.
            </p>
            <p className="mt-4 max-w-[40rem] text-lg text-soft leading-relaxed">
                Right now I&apos;m building an AI data-readiness platform at{' '}
                <span className="text-ink">{profile.company}</span>.
            </p>

            <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-soft">
                {email && (
                    <li>
                        <a href={email.url} className={`${iconLink} inline-flex items-center gap-2`}>
                            <MailIcon />
                            {email.label}
                        </a>
                    </li>
                )}
                <li>
                    <GoToLink id="book" className={`${iconLink} inline-flex items-center gap-2`}>
                        <CalendarIcon />
                        Book a call
                    </GoToLink>
                </li>
                {cv && (
                    <li>
                        <a href={cv.url} className={`${iconLink} inline-flex items-center gap-2`}>
                            <DownloadIcon />
                            CV
                        </a>
                    </li>
                )}
                <li aria-hidden="true" className="hidden sm:block h-4 w-px bg-line" />
                {github && (
                    <li>
                        <a href={github.url} aria-label="GitHub" className={iconLink} target="_blank" rel="noopener noreferrer">
                            <GitHubIcon />
                        </a>
                    </li>
                )}
                {linkedin && (
                    <li>
                        <a href={linkedin.url} aria-label="LinkedIn" className={iconLink} target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon />
                        </a>
                    </li>
                )}
            </ul>
        </section>
    );
};
