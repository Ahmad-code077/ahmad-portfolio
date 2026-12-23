/**
 * Portfolio Data - Ahmad Mamoon
 * Experience, projects and skills, taken from the resume
 */

import { Project, Experience, ContactLink, SkillGroup, Profile } from "./types";

export const profile: Profile = {
    name: "Ahmad Mamoon",
    role: "Senior Software Engineer",
    focus: "AI systems and distributed systems",
    company: "Algotix.ai",
    // Path under /public; initials show in the header when unset.
    portrait: "/portrait.jpg",
    bookingUrl: "https://cal.com/muhammad-ahmad-xe45po/intro-call",
};

export const skillGroups: SkillGroup[] = [
    {
        label: "Languages",
        items: ["TypeScript", "JavaScript", "Python", "Go", "C++", "SQL", "Bash"],
    },
    {
        label: "Backend",
        items: [
            "Node.js", "NestJS", "Express.js", "FastAPI", "Echo", "REST", "GraphQL", "Microservices",
            "Event-driven architecture", "Background workers", "WebSockets", "OAuth 2.0", "OpenID Connect",
            "JWT", "SQLAlchemy", "Pydantic", "pytest",
        ],
    },
    {
        label: "AI and automation",
        items: [
            "AI agents", "Tool calling", "RAG pipelines", "Vector search", "LangChain", "LangGraph", "LangSmith",
            "OpenAI APIs", "MCP", "Prompt engineering", "Local LLMs", "n8n", "Zapier", "Make.com",
        ],
    },
    {
        label: "Data and messaging",
        items: [
            "PostgreSQL", "MongoDB", "Redis", "Snowflake", "Redshift", "Oracle", "Elasticsearch", "Prisma",
            "ETL/ELT pipelines", "Parquet", "Data modeling", "RabbitMQ", "AWS SQS", "Pub/Sub", "Temporal Cloud",
        ],
    },
    {
        label: "Cloud and DevOps",
        items: [
            "AWS (EC2, S3, EKS, ECS, ECR, IAM, RDS)", "Kubernetes", "Helm", "Terraform", "Docker",
            "GitHub Actions", "GitLab CI/CD", "Argo CD", "Linux", "Hetzner Cloud", "Vercel", "Grafana", "Prometheus",
        ],
    },
    {
        label: "Frontend",
        items: [
            "React", "Next.js", "Tailwind CSS", "Redux Toolkit", "RTK Query", "Shadcn UI", "React Hook Form", "Zod",
        ],
    },
];

export const projects: Project[] = [
    {
        id: "aidar",
        title: "AIDaR — AI Data Readiness Platform",
        description:
            "Connects read-only to a database and scores how ready it is for AI assistants, so teams see where an assistant will fail before they build one.",
        problem:
            "Teams plug AI assistants into enterprise databases without knowing whether the data is clean, well described or structured enough for the assistant to answer correctly.",
        solution:
            "A platform that scores five readiness areas (quality, semantics, structure, access, generalisability) with 43 automated checks. It runs on Kubernetes with a durable job queue on Temporal Cloud, and copies source databases to AWS as KMS-encrypted Parquet on S3 and RDS.",
        impact:
            "Assessed a 36-table database in 27 minutes, and copied a 650 GiB, 26-table database to AWS, validated by 6 of 6 gates.",
        technologies: [
            "Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Snowflake", "Oracle", "Redshift", "Redis",
            "Temporal Cloud", "Terraform", "Helm", "Kubernetes", "AWS",
        ],
        featured: true,
    },
    {
        id: "dealer-360i",
        title: "Dealer-360i — Dealership ERP Platform",
        description:
            "Multi-tenant ERP for automotive dealerships: 16+ NestJS microservices behind an Apollo GraphQL gateway.",
        problem:
            "Dealerships run inventory, auctions, payments and invoicing across separate tools, and live bidding needs updates in real time for every tenant.",
        solution:
            "16+ NestJS microservices behind an Apollo GraphQL gateway, with RabbitMQ messaging and real-time bidding on Redis pub/sub. I built the GraphQL API and the payment service: Authorize.Net card and e-check payments, webhooks and PDF invoices.",
        impact: "One platform for the whole dealership workflow, with payments and invoicing handled end to end.",
        technologies: ["NestJS", "GraphQL", "Next.js", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Kubernetes"],
        featured: true,
    },
    {
        id: "surgerytrust",
        title: "SurgeryTrust — Healthcare Platform",
        description:
            "Connects patients with verified surgeons, with secure bookings, payments and real-time consultations.",
        problem:
            "Patients lack a trusted way to find qualified surgeons, book appointments and pay securely online, and real-time contact with doctors is limited.",
        solution:
            "A Next.js 15 platform with NextAuth.js authentication, Stripe payments for bookings, Pusher for real-time consultations, and Prisma on MongoDB for patient and surgeon data.",
        impact: "Live in production at surgerytrust.com.",
        technologies: [
            "Next.js 15", "TypeScript", "Tailwind CSS", "Shadcn UI", "Prisma", "MongoDB", "Pusher", "Stripe", "NextAuth.js",
        ],
        link: "https://www.surgerytrust.com/",
        featured: true,
    },
    {
        id: "xissed",
        title: "Xissed — Social Platform",
        description: "Subscription-based social platform with real-time chat, notifications and contests.",
        problem:
            "Social platforms need real-time engagement to keep users coming back, and a subscription model to pay for it.",
        solution:
            "A Next.js 15 platform with Pusher for real-time chat and notifications, Stripe subscriptions, NextAuth.js authentication and role-based access, on PostgreSQL with Prisma.",
        impact: "Shipped to production with real-time chat, notifications and paid subscriptions.",
        technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Pusher", "Stripe", "NextAuth.js"],
        featured: false,
    },
];

export const experience: Experience[] = [
    {
        id: "algotix",
        company: "Algotix.ai",
        title: "Senior Software Engineer",
        period: { start: "Jan 2026", end: "Present" },
        description:
            "Core engineer on AIDaR, an AI data-readiness platform for an enterprise healthcare client. I build the pipelines, the job queue and the infrastructure it runs on.",
        impact: [
            "Assessed a 36-table database in 27 minutes with the platform's readiness checks.",
            "Built a pipeline copying a 650 GiB, 26-table database to AWS (KMS-encrypted Parquet on S3, RDS), validated by 6 of 6 gates.",
            "Added structural-readiness checks (attribute grain, list columns) to a 43-check scoring framework, with tests.",
            "Showed in a controlled experiment that skills cut AI agent cost by 4–33% and response time by 17–51% on 6 of 7 questions.",
            "Built the durable job queue on Redis, later moved to Temporal Cloud, and kept user sessions in Redis.",
            "Deployed on Kubernetes with Helm, Terraform (S3, ECR, RDS, Redis TLS, IRSA) and CI/CD to a dev cluster.",
            "Built outbound automation processing more than 100K records a day in production.",
        ],
        technologies: [
            "Python", "FastAPI", "PostgreSQL", "Redis", "Temporal Cloud", "Kubernetes", "Helm", "Terraform", "AWS",
            "LangChain", "LangGraph",
        ],
    },
    {
        id: "creatic-pro",
        company: "Creatic Pro",
        title: "Full Stack Engineer",
        period: { start: "Jan 2025", end: "Jan 2026" },
        description:
            "Built a production social platform with real-time chat, notifications and role-based authentication.",
        impact: [
            "Developed REST APIs and integrated Stripe subscriptions, Cloudinary media and Pusher real-time events.",
            "Designed an optimized PostgreSQL schema with Prisma.",
            "Implemented role-based access control for multi-tier user permissions.",
        ],
        technologies: ["Next.js 15", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Stripe", "Cloudinary", "Pusher"],
    },
    {
        id: "codes-thinker",
        company: "Code's Thinker",
        title: "Frontend Engineer",
        period: {
            start: "Aug 2024",
            end: "Jan 2025",
        },
        description:
            "Improved Next.js application performance and scalability. Built reusable component library and integrated backend APIs with state management.",
        impact: [
            "Improved application performance and scalability using Next.js 15 and TypeScript best practices",
            "Built reusable UI components library with Tailwind CSS and Shadcn UI for consistent design",
            "Integrated REST APIs with Redux Toolkit for robust global state management (RTK Query)",
            "Optimized bundle size and rendering performance through code splitting and lazy loading",
        ],
        technologies: [
            "Next.js 15",
            "TypeScript",
            "React.js",
            "Tailwind CSS",
            "Shadcn UI",
            "Redux Toolkit",
            "RTK Query",
            "Axios",
        ],
    },
    {
        id: "stemeye",
        company: "StemEye",
        title: "Frontend Developer",
        period: { start: "Jan 2024", end: "Aug 2024" },
        description: "Converted Figma designs into responsive React components.",
        impact: [
            "Built mobile-first layouts with Tailwind CSS across screen sizes.",
            "Helped resolve layout and API integration issues.",
        ],
        technologies: ["React", "JavaScript", "Tailwind CSS", "Figma"],
    },
];

export const contactLinks: ContactLink[] = [
    {
        platform: "Email",
        label: "ahmadeveloper077@gmail.com",
        url: "mailto:ahmadeveloper077@gmail.com",
    },
    {
        platform: "GitHub",
        label: "github.com/Ahmad-code077",
        url: "https://github.com/Ahmad-code077",
    },
    {
        platform: "LinkedIn",
        label: "linkedin.com/in/ahmad-mamoon077",
        url: "https://www.linkedin.com/in/ahmad-mamoon077/",
    },
];
