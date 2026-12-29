import Link from 'next/link';
import { formatDate, type Post } from '@/lib/posts';

/** Latest posts on the home page; rendered only when there is something published. */
export const Writing: React.FC<{ posts: Post[] }> = ({ posts }) => (
    <section id="writing" className="mt-28 scroll-mt-20">
        <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[15px] text-soft">Writing</h2>
            <Link href="/blog" className="text-sm text-soft hover:text-ink transition-colors">
                All posts
            </Link>
        </div>
        <ul className="mt-8 space-y-7">
            {posts.map((post) => (
                <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="group block">
                        <span className="text-[17px] group-hover:text-soft transition-colors">{post.title}</span>
                        <span className="mt-1 block text-[15px] text-soft">{post.description}</span>
                        <span className="mt-1 block font-mono text-xs text-soft">
                            {formatDate(post.date)} · {post.readingMinutes} min read
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    </section>
);
