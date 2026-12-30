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

/** What a component is; each kind gets its own shape in the diagram. */
export type SystemNodeKind =
    | 'client'
    | 'service'
    | 'ai'
    | 'worker'
    | 'queue'
    | 'datastore'
    | 'storage'
    | 'external'
    | 'infra';

export type SystemIcon =
    | 'monitor'
    | 'terminal'
    | 'code'
    | 'users'
    | 'server'
    | 'sparkles'
    | 'cog'
    | 'queue'
    | 'database'
    | 'folder'
    | 'cloud'
    | 'box'
    | 'message'
    | 'inbox'
    | 'send'
    | 'bell'
    | 'shield'
    | 'check'
    | 'search'
    | 'package'
    | 'refresh'
    | 'activity'
    | 'workflow'
    | 'chart'
    | 'branch'
    | 'wheel'
    | 'layers'
    | 'download'
    | 'upload'
    | 'import'
    | 'shuffle'
    | 'key'
    | 'link'
    | 'hash'
    | 'wrench'
    | 'card'
    | 'gavel'
    | 'radio'
    | 'layout';

export interface SystemNode {
    id: string;
    label: string;
    detail?: string;
    kind: SystemNodeKind;
    /** Overrides the kind's default icon. */
    icon?: SystemIcon;
    /** The parts I built, shown only when the diagram sets `showOwnership`. */
    mine?: boolean;
}

/** A horizontal band of components; layers stack top to bottom. */
export interface SystemLayer {
    label: string;
    nodes: SystemNode[];
}

export interface SystemEdge {
    from: string;
    to: string;
    label?: string;
    /** Background or event-driven messages, drawn dashed. */
    async?: boolean;
    /** 1-based index into `steps`. */
    step?: number;
    /** Run a long upward edge down the left or right margin instead of across the layers. */
    route?: 'left' | 'right';
}

export interface SystemDiagram {
    layers: SystemLayer[];
    edges: SystemEdge[];
    /** The walkthrough under the diagram; edges point at these by number. */
    steps: string[];
    showOwnership?: boolean;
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
    system: SystemDiagram;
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
