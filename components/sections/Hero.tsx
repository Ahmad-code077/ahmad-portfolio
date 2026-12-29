import { contactLinks, profile } from '@/lib/data';
import { GoToLink } from '@/components/ui/GoToLink';
import { CalendarIcon, DownloadIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons';

const PROFILE_ICONS = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, LeetCode: LeetCodeIcon } as const;
type ProfilePlatform = keyof typeof PROFILE_ICONS;

export const Hero: React.FC = () => {
    const email = contactLinks.find((link) => link.platform === 'Email');
    const resume = contactLinks.find((link) => link.platform === 'Resume');
    const profiles = contactLinks.filter((link) => link.platform in PROFILE_ICONS);

    const iconLink = 'text-soft hover:text-ink transition-colors';

    return (
        <section id="top">
            <h1 className="text-[2rem] sm:text-5xl font-medium tracking-[-0.035em] leading-[1.08]">
                Hey 👋, I&apos;m {profile.name}.
            </h1>

            <p className="mt-8 max-w-[40rem] text-lg text-soft leading-relaxed">
                I&apos;m a software engineer who enjoys working on the backend, solving tricky problems, and
                figuring out how AI can actually help businesses, make everyday work easier, and solve real
                problems instead of just adding another expense. I like getting into the details, connecting
                different pieces, and turning ideas into things that people can actually use.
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
                {resume && (
                    <li>
                        <a
                            href={resume.url}
                            className={`${iconLink} inline-flex items-center gap-2`}
                            target="_blank"
                            rel="noopener"
                        >
                            <DownloadIcon />
                            Resume
                        </a>
                    </li>
                )}
                <li aria-hidden="true" className="hidden sm:block h-4 w-px bg-line" />
                {profiles.map((link) => {
                    const Icon = PROFILE_ICONS[link.platform as ProfilePlatform];
                    return (
                        <li key={link.platform}>
                            <a
                                href={link.url}
                                aria-label={link.label}
                                title={link.label}
                                className={iconLink}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};
