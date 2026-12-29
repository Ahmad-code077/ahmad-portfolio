'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { goTo } from '@/lib/scroll';
import { contactLinks, profile } from '@/lib/data';
import { MailIcon } from '@/components/ui/Icons';
import { AvatarZoom } from '@/components/ui/AvatarZoom';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

// Home-page sections (smooth-scrolled on the home page) and separate pages, in nav order.
type NavItem = { kind: 'section'; id: string; label: string } | { kind: 'page'; href: string; label: string };

const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('');

/** Fixed bar; a hairline and blur appear once the page starts scrolling under it. */
export const Header: React.FC<{ showBlog?: boolean }> = ({ showBlog = false }) => {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const onHome = pathname === '/';
    const navItems: NavItem[] = [
        { kind: 'section', id: 'experience', label: 'Experience' },
        { kind: 'section', id: 'projects', label: 'Projects' },
        ...(showBlog ? [{ kind: 'page', href: '/blog', label: 'Blog' } as const] : []),
        { kind: 'page', href: '/about', label: 'About' },
        { kind: 'section', id: 'book', label: 'Book a call' },
    ];
    const email = contactLinks.find((link) => link.platform === 'Email');

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 8);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    // On the home page the links smooth-scroll; elsewhere they navigate to the section.
    const onNav = (e: React.MouseEvent, id: string) => {
        if (!onHome) return;
        e.preventDefault();
        goTo(id);
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur border-b transition-colors motion-reduce:transition-none ${
                scrolled ? 'border-line' : 'border-transparent'
            }`}
        >
            <div className="mx-auto max-w-3xl px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[15px] font-medium">
                    {profile.portrait ? (
                        <AvatarZoom src={profile.portrait} label={profile.name} />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="grid size-8 place-items-center rounded-full bg-ink text-paper text-[11px] font-medium"
                        >
                            {initials}
                        </span>
                    )}
                    <Link
                        href="/"
                        onClick={(e) => {
                            if (!onHome) return;
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        {profile.name}
                    </Link>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    <nav aria-label="Primary" className="hidden sm:flex items-center gap-6 text-[15px] text-soft">
                        {navItems.map((item) =>
                            item.kind === 'section' ? (
                                <a
                                    key={item.id}
                                    href={onHome ? `#${item.id}` : `/#${item.id}`}
                                    onClick={(e) => onNav(e, item.id)}
                                    className="hover:text-ink transition-colors"
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                                    className="hover:text-ink transition-colors aria-[current=page]:text-ink"
                                >
                                    {item.label}
                                </Link>
                            ),
                        )}
                    </nav>

                    {email && (
                        <a
                            href={email.url}
                            aria-label="Email me"
                            className="sm:hidden text-soft hover:text-ink transition-colors"
                        >
                            <MailIcon />
                        </a>
                    )}
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
};
