'use client';

import { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { profile } from '@/lib/data';
import { useTheme } from '@/lib/useTheme';

// One Cal instance per theme: a reused instance replays its old color-scheme into a remounted frame.
const namespaceFor = (theme: string) => `intro-call-${theme}`;
const CAL_LINK = profile.bookingUrl.replace(/^https?:\/\/cal\.com\//, '');
// Cal.com's primary buttons and selected day; matches the site's ink colour per theme.
const BRAND = { light: { 'cal-brand': '#111111' }, dark: { 'cal-brand': '#ececec' } };

/** Calendar with the time slots beside it. Starts loading once the page is idle so it is ready by the time it is scrolled to. */
export const InlineBooking: React.FC = () => {
    const holderRef = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);
    const theme = useTheme() ?? 'light';

    useEffect(() => {
        const holder = holderRef.current;
        if (!holder) return;
        const reveal = () => {
            setShow(true);
            observer.disconnect();
        };
        const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && reveal(), {
            rootMargin: '600px',
        });
        observer.observe(holder);

        let cancel: () => void;
        const start = () => {
            if (typeof window.requestIdleCallback === 'function') {
                const id = window.requestIdleCallback(reveal, { timeout: 3000 });
                cancel = () => window.cancelIdleCallback(id);
            } else {
                const id = window.setTimeout(reveal, 1500);
                cancel = () => window.clearTimeout(id);
            }
        };
        if (document.readyState === 'complete') start();
        else window.addEventListener('load', start, { once: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('load', start);
            cancel?.();
        };
    }, []);

    useEffect(() => {
        if (!show) return;
        (async () => {
            const cal = await getCalApi({ namespace: namespaceFor(theme) });
            cal('ui', {
                theme,
                // Without this the frame's color-scheme follows the OS; a mismatch with the page paints an opaque backdrop.
                colorScheme: theme,
                layout: 'month_view',
                hideEventTypeDetails: true,
                cssVarsPerTheme: BRAND,
            });
        })();
    }, [show, theme]);

    return (
        <div ref={holderRef} className="min-h-[24rem]">
            {show && (
                // Cal.com only reads the theme when the frame loads, so a theme switch remounts it.
                <Cal
                    key={theme}
                    namespace={namespaceFor(theme)}
                    calLink={CAL_LINK}
                    config={{ layout: 'month_view', theme, 'ui.color-scheme': theme }}
                    style={{ width: '100%', height: '100%' }}
                />
            )}
        </div>
    );
};
