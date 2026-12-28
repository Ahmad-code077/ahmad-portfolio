'use client';

import { flushSync } from 'react-dom';
import { setTheme, type Theme } from '@/lib/theme';
import { useTheme } from '@/lib/useTheme';
import { MoonIcon, SunIcon } from '@/components/ui/Icons';

const DURATION = 700;
const EASING = 'cubic-bezier(0.45, 0, 0.2, 1)';

// Warm sunrise when going light, cool moonlight when going dark.
const GLOW: Record<Theme, { glow: string; core: string }> = {
    light: { glow: 'rgb(255 176 72 / 0.38)', core: 'rgb(255 214 140 / 0.7)' },
    dark: { glow: 'rgb(129 140 248 / 0.32)', core: 'rgb(224 231 255 / 0.6)' },
};

/** Keyboard clicks report 0,0, so fall back to the button's centre. */
const originOf = (e: React.MouseEvent<HTMLElement>) => {
    if (e.clientX !== 0 || e.clientY !== 0) return { x: e.clientX, y: e.clientY };
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

/** Grows the new theme out of the button as a glowing circular wave (View Transitions API). */
const switchWithReveal = (next: Theme, origin: { x: number; y: number }) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce) {
        setTheme(next);
        return;
    }

    const { x, y } = origin;
    const feather = Math.max(120, Math.min(window.innerWidth, window.innerHeight) * 0.25);
    // Farthest corner plus the feather, so the soft edge and the ring fully clear the screen.
    const end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + feather;

    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-feather', `${feather}px`);

    // Added before the transition starts so it is captured as its own group above the page.
    const glow = document.createElement('div');
    glow.className = 'theme-glow';
    glow.setAttribute('aria-hidden', 'true');
    glow.style.setProperty('--glow', GLOW[next].glow);
    glow.style.setProperty('--glow-core', GLOW[next].core);
    document.body.appendChild(glow);

    // flushSync so the toggle's icon is already updated in the "new" snapshot.
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    const radius = { '--vt-r': ['0px', `${end}px`] };

    transition.ready
        .then(() => {
            root.animate(
                { ...radius, filter: ['brightness(1.25)', 'brightness(1)'] } as PropertyIndexedKeyframes,
                { duration: DURATION, easing: EASING, pseudoElement: '::view-transition-new(root)' },
            );
            glow.animate(
                [
                    { '--vt-r': '0px', opacity: 1, offset: 0 },
                    { opacity: 1, offset: 0.6 },
                    { '--vt-r': `${end}px`, opacity: 0, offset: 1 },
                ] as Keyframe[],
                { duration: DURATION, easing: EASING, fill: 'forwards' },
            );
        })
        .catch(() => {});
    transition.finished.finally(() => glow.remove());
};

export const ThemeToggle: React.FC = () => {
    const theme = useTheme();
    const next = theme === 'dark' ? 'light' : 'dark';

    return (
        <button
            type="button"
            onClick={(e) => switchWithReveal(next, originOf(e))}
            aria-label={theme ? `Switch to ${next} theme` : 'Switch theme'}
            title={theme ? `Switch to ${next} theme` : undefined}
            className="grid size-8 cursor-pointer place-items-center rounded-full text-soft hover:text-ink transition-[color,transform] duration-200 active:scale-90 motion-reduce:transition-none"
        >
            {/* Keeps its size while the theme is unknown, so the header doesn't shift on load. */}
            {theme === 'dark' ? <SunIcon /> : theme === 'light' ? <MoonIcon /> : <span className="size-[18px]" />}
        </button>
    );
};
