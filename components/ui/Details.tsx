import React from 'react';

/** Native disclosure: no JS, keyboard and screen-reader friendly. */
export const Details: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <details className="group mt-4">
        <summary className="cursor-pointer list-none text-sm text-soft hover:text-ink transition-colors [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show details</span>
            <span className="hidden group-open:inline">Hide details</span>
        </summary>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/80">{children}</div>
    </details>
);
