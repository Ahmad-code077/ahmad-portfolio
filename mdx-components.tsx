import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

const link = 'text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors';

/** Article typography for blog posts, in the same voice as the rest of the site. */
const components: MDXComponents = {
    h2: (props) => <h2 className="mt-14 mb-4 text-[1.375rem] font-medium tracking-[-0.015em] scroll-mt-24" {...props} />,
    h3: (props) => <h3 className="mt-10 mb-3 text-lg font-medium scroll-mt-24" {...props} />,
    p: (props) => <p className="my-5 text-[17px] leading-[1.75] text-ink/90" {...props} />,
    ul: (props) => <ul className="my-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] marker:text-soft" {...props} />,
    ol: (props) => <ol className="my-5 list-decimal space-y-2 pl-5 text-[17px] leading-[1.7] marker:text-soft" {...props} />,
    li: (props) => <li className="pl-1 text-ink/90" {...props} />,
    strong: (props) => <strong className="font-medium text-ink" {...props} />,
    a: ({ href = '', ...props }) =>
        href.startsWith('/') || href.startsWith('#') ? (
            <Link href={href} className={link} {...props} />
        ) : (
            <a href={href} className={link} target="_blank" rel="noopener noreferrer" {...props} />
        ),
    blockquote: (props) => <blockquote className="my-6 border-l-2 border-line pl-5 text-soft [&>p]:text-soft" {...props} />,
    hr: () => <hr className="my-12 border-line" />,
    table: (props) => (
        <div className="my-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[15px]" {...props} />
        </div>
    ),
    th: (props) => <th className="border-b border-line py-2 pr-4 font-medium" {...props} />,
    td: (props) => <td className="border-b border-line py-2 pr-4 align-top text-ink/85" {...props} />,
};

export function useMDXComponents(): MDXComponents {
    return components;
}
