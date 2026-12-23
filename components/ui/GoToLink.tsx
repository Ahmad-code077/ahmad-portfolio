'use client';

import React from 'react';
import { goTo } from '@/lib/scroll';

/** Anchor that smooth-scrolls to a section id (falls back to a normal hash jump without JS). */
export const GoToLink: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({
    id,
    className,
    children,
}) => (
    <a
        href={`#${id}`}
        className={className}
        onClick={(e) => {
            e.preventDefault();
            goTo(id);
        }}
    >
        {children}
    </a>
);
