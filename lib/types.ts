/**
 * Type Definitions for Portfolio
 */

export interface SkillGroup {
    label: string;
    items: string[];
}

export interface ExternalLink {
    label: string;
    url: string;
}

export interface Experience {
    id: string;
    company: string;
    title: string;
    location: string;
    period: {
        start: string;
        end: string | "Present";
    };
    /** Shown under the role; the rest of the bullets sit behind "Show details". */
    description: string;
    impact: string[];
    technologies?: string[];
}

export interface Flow {
    title?: string;
    steps: string[];
    caption?: string;
}

export interface Highlight {
    title: string;
    body: string;
}

export interface Stat {
    value: string;
    label: string;
}

/** A project with its own detail page at /projects/[slug]. */
export interface CaseStudy {
    slug: string;
    title: string;
    name: string;
    summary: string;
    role: string;
    links: ExternalLink[];
    technologies: string[];
    overview: string[];
    built: string[];
    architecture: Flow[];
    highlights: Highlight[];
    numbers?: Stat[];
}

/** A smaller project listed on the home page only. */
export interface SideProject {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
}

export interface EducationItem {
    title: string;
    school: string;
    period: string;
    credential?: string;
}

export interface ContactLink {
    platform: "Email" | "GitHub" | "LinkedIn" | "LeetCode" | "Resume";
    label: string;
    url: string;
}

export interface Profile {
    name: string;
    role: string;
    headline: string;
    location: string;
    company: string;
    portrait?: string;
    bookingUrl: string;
}
