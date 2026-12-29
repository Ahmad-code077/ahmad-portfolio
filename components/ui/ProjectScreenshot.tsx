import Image from 'next/image';
import type { Screenshot } from '@/lib/types';

interface ProjectScreenshotProps {
    shot: Screenshot;
    sizes: string;
    /** Opens the full-size image in a new tab; off when the frame already sits inside a link. */
    zoomable?: boolean;
}

export const ProjectScreenshot: React.FC<ProjectScreenshotProps> = ({ shot, sizes, zoomable = false }) => {
    const image = (
        <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes={sizes}
            className="block h-auto w-full"
        />
    );

    return (
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)]">
            <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                </span>
                {shot.caption && <span className="truncate text-xs text-soft">{shot.caption}</span>}
            </div>
            {zoomable ? (
                <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
                    {image}
                    <span className="sr-only">(open full size in a new tab)</span>
                </a>
            ) : (
                image
            )}
        </div>
    );
};
