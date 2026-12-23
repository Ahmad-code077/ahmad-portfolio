'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface Box {
    left: number;
    top: number;
    size: number;
}

const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const DURATION = 650;

const centered = (): Box => {
    const size = Math.min(window.innerWidth * 0.78, window.innerHeight * 0.7, 420);
    return { size, left: (window.innerWidth - size) / 2, top: (window.innerHeight - size) / 2 };
};

/** Avatar that glides from its spot to the centre of the screen on click. */
export const AvatarZoom: React.FC<{ src: string; label: string }> = ({ src, label }) => {
    const button = useRef<HTMLButtonElement>(null);
    const [mounted, setMounted] = useState(false);
    const [open, setOpen] = useState(false);
    const [from, setFrom] = useState<Box>({ left: 0, top: 0, size: 32 });
    const [target, setTarget] = useState<Box>({ left: 0, top: 0, size: 32 });
    const closing = useRef(false);
    const timer = useRef<number>(0);

    const readFrom = (): Box | null => {
        const rect = button.current?.getBoundingClientRect();
        return rect ? { left: rect.left, top: rect.top, size: rect.width } : null;
    };

    const openZoom = () => {
        const start = readFrom();
        if (!start) return;
        closing.current = false;
        setFrom(start);
        setTarget(centered());
        setMounted(true);
        // Two frames so the start position is painted before the move begins.
        requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    };

    const closeZoom = useCallback(() => {
        if (closing.current) return;
        closing.current = true;
        const start = readFrom();
        if (start) setFrom(start);
        setOpen(false);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        timer.current = window.setTimeout(() => setMounted(false), reduced ? 0 : DURATION);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeZoom();
        const onResize = () => setTarget(centered());
        window.addEventListener('keydown', onKey);
        window.addEventListener('pointerdown', closeZoom);
        window.addEventListener('wheel', closeZoom, { passive: true });
        window.addEventListener('touchmove', closeZoom, { passive: true });
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('pointerdown', closeZoom);
            window.removeEventListener('wheel', closeZoom);
            window.removeEventListener('touchmove', closeZoom);
            window.removeEventListener('resize', onResize);
        };
    }, [mounted, closeZoom]);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    // Only transform and opacity animate, so the move stays on the GPU.
    const closedTransform = `translate3d(${from.left - target.left}px, ${from.top - target.top}px, 0) scale(${from.size / target.size})`;

    return (
        <>
            <button
                ref={button}
                type="button"
                onClick={openZoom}
                aria-label={`View ${label}'s portrait`}
                className="block size-8 cursor-zoom-in rounded-full"
                style={{ opacity: mounted ? 0 : 1 }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" width={32} height={32} className="size-8 rounded-full object-cover bg-line" />
            </button>

            {mounted && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${label}'s portrait`}
                    className="fixed inset-0 z-[60] cursor-zoom-out bg-paper/95 backdrop-blur-md transition-opacity motion-reduce:transition-none"
                    style={{
                        opacity: open ? 1 : 0,
                        transitionDuration: `${DURATION * 0.8}ms`,
                        transitionTimingFunction: 'ease-out',
                    }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={src}
                        alt={label}
                        className="absolute rounded-full object-cover bg-line will-change-transform motion-reduce:!transition-none"
                        style={{
                            left: target.left,
                            top: target.top,
                            width: target.size,
                            height: target.size,
                            transformOrigin: 'top left',
                            transform: open ? 'translate3d(0,0,0) scale(1)' : closedTransform,
                            boxShadow: open ? '0 24px 60px -24px rgba(0,0,0,0.35)' : '0 0 0 rgba(0,0,0,0)',
                            transition: `transform ${DURATION}ms ${EASE}, box-shadow ${DURATION}ms ${EASE}`,
                        }}
                    />
                </div>
            )}
        </>
    );
};
