import React from 'react';

interface SectionProps {
    id: string;
    title: string;
    /** "rail" puts the title in a left column; "stacked" puts it above full-width content. */
    layout?: 'rail' | 'stacked';
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, title, layout = 'rail', children }) => (
    <section id={id} className="w-full border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-12 gap-x-10 gap-y-10">
            <h2
                className={
                    layout === 'rail'
                        ? 'md:col-span-3 self-start text-3xl md:text-4xl font-semibold'
                        : 'md:col-span-12 text-3xl md:text-5xl font-semibold'
                }
            >
                {title}
            </h2>
            <div className={layout === 'rail' ? 'md:col-span-9' : 'md:col-span-12'}>{children}</div>
        </div>
    </section>
);
