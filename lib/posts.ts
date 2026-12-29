import 'server-only';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

export interface PostMeta {
    title: string;
    description: string;
    /** ISO date, YYYY-MM-DD. */
    date: string;
    tags?: string[];
    /** Drafts are built locally but never published. */
    draft?: boolean;
}

export interface Post extends PostMeta {
    slug: string;
    readingMinutes: number;
}

const DIR = path.join(process.cwd(), 'content', 'blog');

// Drafts show in `next dev`, or anywhere with SHOW_DRAFTS=1, never in a normal production build.
const showDrafts = process.env.NODE_ENV !== 'production' || process.env.SHOW_DRAFTS === '1';

const readingMinutes = (source: string) => {
    const words = source
        .replace(/^export const metadata[\s\S]*?\n};?\n/m, '')
        .replace(/```[\s\S]*?```/g, ' ')
        .split(/\s+/)
        .filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
};

export const getPosts = async (): Promise<Post[]> => {
    const slugs = readdirSync(DIR)
        .filter((file) => file.endsWith('.mdx'))
        .map((file) => file.replace(/\.mdx$/, ''));

    const posts = await Promise.all(
        slugs.map(async (slug) => {
            const { metadata } = (await import(`@/content/blog/${slug}.mdx`)) as { metadata: PostMeta };
            const source = readFileSync(path.join(DIR, `${slug}.mdx`), 'utf8');
            return { ...metadata, slug, readingMinutes: readingMinutes(source) };
        }),
    );

    return posts.filter((post) => showDrafts || !post.draft).sort((a, b) => b.date.localeCompare(a.date));
};

export const getPost = async (slug: string) => (await getPosts()).find((post) => post.slug === slug);

export const formatDate = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
