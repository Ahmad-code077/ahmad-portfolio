'use client';

import { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { profile } from '@/lib/data';

const NAMESPACE = 'intro-call-inline';
const CAL_LINK = profile.bookingUrl.replace(/^https?:\/\/cal\.com\//, '');
const BRAND = { 'cal-brand': '#111111' };

/** Calendar with the time slots beside it. Loads only when the section nears the viewport. */
export const InlineBooking: React.FC = () => {
    const holderRef = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const holder = holderRef.current;
        if (!holder) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShow(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '600px' },
        );
        observer.observe(holder);
        return () => observer.disconnect();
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
