'use client';

import { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { profile } from '@/lib/data';

const NAMESPACE = 'intro-call-inline';
const CAL_LINK = profile.bookingUrl.replace(/^https?:\/\/cal\.com\//, '');
const BRAND = { 'cal-brand': '#111111' };

/** Calendar with the time slots beside it. Starts loading once the page is idle so it is ready by the time it is scrolled to. */
export const InlineBooking: React.FC = () => {
    const holderRef = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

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
            const cal = await getCalApi({ namespace: NAMESPACE });
            cal('ui', {
                theme: 'light',
                layout: 'month_view',
                hideEventTypeDetails: true,
                cssVarsPerTheme: { light: BRAND, dark: BRAND },
            });
        })();
    }, [show]);

    return (
        <div ref={holderRef} className="min-h-[24rem]">
            {show && (
                <Cal
                    namespace={NAMESPACE}
                    calLink={CAL_LINK}
                    config={{ layout: 'month_view', theme: 'light' }}
                    style={{ width: '100%', height: '100%' }}
                />
            )}
        </div>
    );
};
