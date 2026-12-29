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

/** One box in an architecture diagram. `mine` marks the parts I built when the project was a team effort. */
export interface DiagramNode {
    label: string;
    detail?: string;
    mine?: boolean;
}

/** Rows run top to bottom with an arrow between each; boxes in the same row sit side by side. */
export interface Diagram {
    title?: string;
    rows: DiagramNode[][];
    caption?: string;
}

export interface ServiceRow {
    name: string;
    role: string;
    mine?: boolean;
}

export interface Highlight {
    title: string;
    body: string;
}

export interface Screenshot {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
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
    screenshot?: Screenshot;
    problem: string[];
    overview: string[];
    built: string[];
    diagrams: Diagram[];
    /** Team projects: the whole system, with my parts marked. */
    services?: ServiceRow[];
    highlights: Highlight[];
    numbers?: Stat[];
    results: string[];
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
