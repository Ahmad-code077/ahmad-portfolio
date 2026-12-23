import { contactLinks, profile } from '@/lib/data';

export const Footer: React.FC = () => {
    const email = contactLinks.find((link) => link.platform === 'Email');

    return (
        <footer id="contact" className="mx-auto w-full max-w-3xl px-6 pb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-8 text-sm text-soft">
                <p>
                    &copy; {new Date().getFullYear()} {profile.name}
                </p>
                {email && (
                    <a href={email.url} className="hover:text-ink transition-colors">
                        {email.label}
                    </a>
                )}
            </div>
        </footer>
    );
};
