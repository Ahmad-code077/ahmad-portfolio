import { contactLinks, profile } from '@/lib/data';

export const Footer: React.FC = () => {
    const email = contactLinks.find((link) => link.platform === 'Email');
    const profiles = contactLinks.filter((link) => link.platform !== 'Email');

    return (
        <footer id="contact" className="mx-auto w-full max-w-3xl px-6 pb-12">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-8 text-sm text-soft">
                <p>
                    &copy; {new Date().getFullYear()} {profile.name}
                </p>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {email && (
                        <li>
                            <a href={email.url} className="hover:text-ink transition-colors">
                                {email.label}
                            </a>
                        </li>
                    )}
                    {profiles.map((link) => (
                        <li key={link.platform}>
                            <a
                                href={link.url}
                                className="hover:text-ink transition-colors"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
};
