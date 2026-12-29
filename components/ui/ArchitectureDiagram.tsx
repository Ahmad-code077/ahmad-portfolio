import type { Diagram } from '@/lib/types';

const Arrow = () => (
    <div aria-hidden="true" className="flex justify-center py-1.5 text-soft">
        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 1v15M1.5 11.5 6 16l4.5-4.5" />
        </svg>
    </div>
);

/** Boxes-and-arrows diagram drawn in HTML, so it follows the theme, wraps on mobile and stays readable to screen readers. */
export const ArchitectureDiagram: React.FC<{ diagram: Diagram }> = ({ diagram }) => {
    // Dashed boxes only mean "not mine" when the diagram marks some boxes as mine.
    const marksOwnership = diagram.rows.some((row) => row.some((node) => node.mine));
    const boxClass = (mine?: boolean) =>
        mine ? 'border border-ink bg-ink/[0.04]' : marksOwnership ? 'border border-dashed border-line' : 'border border-line';

    return (
        <figure>
            {diagram.title && <figcaption className="mb-4 text-[17px]">{diagram.title}</figcaption>}
            <ol aria-label={diagram.title ? `${diagram.title} flow` : 'Architecture flow'}>
                {diagram.rows.map((row, i) => (
                    <li key={i}>
                        {i > 0 && <Arrow />}
                        <ul className="flex flex-wrap justify-center gap-2">
                            {row.map((node) => (
                                <li
                                    key={node.label}
                                    className={`min-w-[9rem] max-w-[22rem] flex-1 basis-[9rem] rounded-lg px-3 py-2 text-center ${boxClass(node.mine)}`}
                                >
                                    <span className="block text-[14px] leading-snug">
                                        {node.label}
                                        {node.mine && <span className="sr-only"> (my part)</span>}
                                    </span>
                                    {node.detail && (
                                        <span className="mt-0.5 block font-mono text-[11px] leading-snug text-soft">{node.detail}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
            {diagram.caption && <p className="mt-4 text-center text-sm text-soft">{diagram.caption}</p>}
        </figure>
    );
};
