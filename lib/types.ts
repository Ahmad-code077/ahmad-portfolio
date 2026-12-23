/**
 * Type Definitions for Portfolio
 * Strict TypeScript types for all data structures
 */

export interface SkillGroup {
    label: string;
    items: string[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    problem: string;
    solution: string;
    impact: string;
    technologies: string[];
    link?: string;
    image?: string;
    featured: boolean;
}

export interface Experience {
    id: string;
    company: string;
    title: string;
    period: {
        start: string;
        end: string | "Present";
    };
    description: string;
    impact: string[];
    technologies: string[];
}

export interface ContactLink {
    platform: "Email" | "GitHub" | "LinkedIn" | "Twitter" | "Resume";
    label: string;
    url: string;
    icon?: string;
}

export interface Profile {
    name: string;
    role: string;
    focus: string;
    company: string;
    portrait?: string;
    bookingUrl: string;
}
