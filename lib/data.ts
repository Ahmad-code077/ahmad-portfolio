/**
 * Portfolio content. Source of truth: the resume and its portfolio handoff notes.
 * Only numbers from those notes belong here; the enterprise client is never named.
 */

import type {
    CaseStudy,
    ContactLink,
    EducationItem,
    Experience,
    Profile,
    SideProject,
    SkillGroup,
} from "./types";

export const profile: Profile = {
    name: "Ahmad Mamoon",
    role: "Senior Software Engineer",
    headline: "Senior Software Engineer (backend, data and AI)",
    location: "Lahore, Punjab, Pakistan",
    company: "Algotix.ai",
    // Path under /public; initials show in the header when unset.
    portrait: "/portrait.jpg",
    bookingUrl: "https://cal.com/muhammad-ahmad-xe45po/intro-call",
};

export const skillGroups: SkillGroup[] = [
    {
        label: "Languages",
        items: ["TypeScript", "JavaScript", "Python", "Go (Golang)", "SQL", "C++", "Bash"],
    },
    {
        label: "Backend",
        items: [
            "Node.js", "Express.js", "NestJS", "FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "Uvicorn", "Echo",
            "REST API Design", "GraphQL", "Microservices", "System Design", "Distributed Systems",
            "Event-Driven Architecture", "Background Workers", "Cron Jobs", "WebSockets", "Webhooks", "OAuth 2.0",
            "OpenID Connect", "JWT", "Sessions", "API Security",
        ],
    },
    {
        label: "AI and automation",
        items: [
            "AI Agents", "RAG Pipelines", "Vector Search", "Vector Databases", "LangChain", "LangGraph", "LangSmith",
            "OpenAI APIs", "AI SDKs", "MCP", "Prompt Engineering", "Local LLMs", "OpenClaw", "n8n", "Zapier",
            "Make.com",
        ],
    },
    {
        label: "Databases and messaging",
        items: [
            "PostgreSQL", "Aurora PostgreSQL", "MongoDB", "Redis", "ElastiCache", "Snowflake", "Redshift", "Oracle",
            "Elasticsearch", "Prisma", "Mongoose", "Schema Design", "Indexing", "Transactions", "Redis Caching",
            "RabbitMQ", "AWS SQS", "Pub/Sub", "Temporal Cloud",
        ],
    },
    {
        label: "Data engineering",
        items: ["ETL/ELT Pipelines", "pandas", "NumPy", "PyArrow", "Parquet", "boto3", "S3", "Data Modeling"],
    },
    {
        label: "Cloud and DevOps",
        items: [
            "AWS (EC2, S3, EKS, ECS, ECR, RDS, IAM, IRSA, VPC, KMS, Secrets Manager, Cognito, CloudWatch)",
            "Kubernetes", "kubectl", "Helm", "Terraform", "Docker", "Docker Compose", "GitHub Actions",
            "GitLab CI/CD", "Argo CD", "GitOps", "Vault", "External Secrets Operator", "Ingress", "Load Balancing",
            "Cloudflare", "Linux", "Hetzner Cloud", "Vercel", "Grafana", "Prometheus", "OpenTelemetry", "Datadog",
        ],
    },
    {
        label: "Frontend",
        items: [
            "React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux Toolkit", "RTK Query", "Shadcn UI",
            "React Hook Form", "Zod", "Axios", "Mobile-First Design", "Stripe", "Pusher", "Cloudinary",
        ],
    },
    {
        label: "Tools",
        items: [
            "Git", "GitHub", "Postman", "VS Code", "Claude Code", "Codex", "Jira", "pytest", "Ruff", "mypy",
            "pre-commit", "gitleaks",
        ],
    },
];

export const experience: Experience[] = [
    {
        id: "algotix",
        company: "Algotix.ai",
        title: "Senior Software Engineer",
        location: "Bahawalpur, Punjab",
        period: { start: "Jan 2026", end: "Present" },
        description: "Built AIDaR, a healthcare platform that checks data quality before it is used to train or power AI.",
        impact: [
            "Moved a 650 GiB, 490M+ row database to AWS RDS via an encrypted Parquet/S3 pipeline, fully verified.",
            "Found and fixed a silent encryption gap in S3 snapshot uploads, enforcing KMS on every multipart write.",
            "Proved agent skills cut LLM cost by up to 33% and latency by up to 51%; turned the findings into new data checks.",
            "Built durable job processing on Redis queues, then migrated it to Temporal Cloud for reliable long-running runs (sessions stay in Redis).",
            "Took the platform from code to Kubernetes with Helm, Terraform, CI/CD and least-privilege DB roles.",
            "Built RAG pipelines, AI agents with tool calling, and vector search for LLM applications.",
            "Built outbound automation processing more than 100K records daily in production.",
        ],
        technologies: [
            "Python", "FastAPI", "PostgreSQL", "Redis", "Temporal Cloud", "Parquet", "S3", "RDS", "KMS",
            "Kubernetes", "Helm", "Terraform",
        ],
    },
    {
        id: "creatic-pro",
        company: "Creatic Pro",
        title: "Full Stack Engineer",
        location: "Bahawalpur, Punjab",
        period: { start: "Jan 2025", end: "Jan 2026" },
        description: "Built a production social platform with real-time chat, notifications, and role-based authentication.",
        impact: [
            "Developed REST APIs and integrated Stripe subscriptions, Cloudinary media, and Pusher real-time events.",
            "Designed an optimized PostgreSQL schema using Prisma.",
        ],
        technologies: ["PostgreSQL", "Prisma", "Stripe", "Cloudinary", "Pusher"],
    },
    {
        id: "stemeye",
        company: "StemEye",
        title: "Frontend Developer",
        location: "Bahawalpur, Punjab",
        period: { start: "Jan 2024", end: "Dec 2024" },
        description: "Converted Figma designs into responsive React components.",
        impact: ["Assisted in resolving layout and API-related issues."],
        technologies: ["React", "Figma"],
    },
];

export const caseStudies: CaseStudy[] = [
    {
        slug: "aidar",
        title: "AIDaR — AI Data Readiness Platform",
        name: "AIDaR",
        summary:
            "A platform that checks whether a database is ready to train or power AI, built for an enterprise healthcare client.",
        role: "Senior Software Engineer at Algotix.ai",
        links: [{ label: "Related workshop", url: "https://aidar-workshop.github.io/2026/" }],
        technologies: [
            "Python", "FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "PostgreSQL", "Snowflake", "Oracle", "Redshift",
            "Redis", "Temporal Cloud", "pandas", "PyArrow", "boto3", "Terraform", "Helm", "Kubernetes (EKS)",
            "AWS (S3, RDS, KMS, ECR, IAM)", "GitHub Actions", "GitLab CI/CD",
        ],
        overview: [
            "AIDaR connects read-only to a database, runs 43 automated checks and scores five readiness areas, so teams can fix their data before they use it to train or power AI.",
            "The five areas are data quality, semantic and metadata, structural readiness, access and governance, and generalisability. It reads from PostgreSQL, Oracle, Snowflake and Redshift.",
        ],
        built: [
            "The data copy pipeline: PostgreSQL to KMS-encrypted Parquet on S3, then into RDS.",
            "An end-to-end assessment of the copy: 36 tables, 104 measurements, 27 minutes, with a read-only login.",
            "Two structural-readiness checks: attribute grain and list columns.",
            "A controlled agent experiment, with and without skills, that produced 5 candidate checks.",
            "The durable job queue, first on Redis and then on Temporal Cloud.",
            "The deployment: a Helm chart, Terraform, CI/CD to a dev Kubernetes cluster, and least-privilege database roles.",
        ],
        architecture: [
            {
                title: "Assessment",
                steps: [
                    "Read-only connection to PostgreSQL, Oracle, Snowflake or Redshift",
                    "Assessment job runs durably on Temporal Cloud; sessions stay in Redis",
                    "43 automated checks",
                    "Scores for five readiness areas",
                ],
            },
            {
                title: "Data copy",
                steps: [
                    "Source PostgreSQL database, 26 tables",
                    "Export to Parquet, KMS-encrypted on every multipart write",
                    "Amazon S3",
                    "Load into Amazon RDS",
                    "Gates: row counts, join integrity and business queries",
                ],
            },
        ],
        highlights: [
            {
                title: "650 GiB moved, every row accounted for",
                body: "26 source tables became 460M+ result rows and 31M condition rows, 650 GiB in the final copy. The copy only counted once it passed row-count, join-integrity and business-query gates.",
            },
            {
                title: "A silent encryption gap, closed",
                body: "I found a silent encryption gap in S3 snapshot uploads and fixed it by enforcing KMS on every multipart write.",
            },
            {
                title: "Measuring whether agent skills pay off",
                body: "In a controlled experiment, the agent with skills was 4 to 33% cheaper and 17 to 51% faster on 6 of 7 questions. The findings became 5 candidate data checks.",
            },
            {
                title: "From a Redis queue to Temporal Cloud",
                body: "I built durable job processing on Redis queues, then migrated it to Temporal Cloud for reliable long-running runs. User sessions stay in Redis.",
            },
            {
                title: "From code to Kubernetes",
                body: "A Helm chart, Terraform for S3, ECR, RDS, Redis TLS and IRSA, CI/CD to a dev Kubernetes cluster, least-privilege database roles, and 14+ dependency CVEs cleared.",
            },
        ],
        numbers: [
            { value: "43", label: "automated checks" },
            { value: "5", label: "readiness areas scored" },
            { value: "650 GiB", label: "moved to AWS RDS" },
            { value: "490M+", label: "rows copied and verified" },
            { value: "27 min", label: "to assess 36 tables" },
            { value: "Up to 33%", label: "lower LLM cost with skills" },
            { value: "Up to 51%", label: "lower latency with skills" },
            { value: "45+ / 65+", label: "pull requests authored / reviewed" },
        ],
    },
    {
        slug: "dealer-360i",
        title: "Dealer-360i — Dealership ERP Platform",
        name: "Dealer-360i",
        summary: "A multi-tenant ERP for automotive dealerships. I built its GraphQL API and its payment service.",
        role: "Backend engineer: GraphQL API and payment service",
        links: [],
        technologies: ["NestJS", "GraphQL", "Next.js", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Kubernetes"],
        overview: [
            "Dealer-360i is a multi-tenant ERP for automotive dealerships. It runs as 16+ NestJS microservices behind an Apollo GraphQL gateway, with RabbitMQ messaging between services and real-time bidding on Redis pub/sub.",
            "My part was the GraphQL API and the payment service.",
        ],
        built: [
            "The GraphQL API, served through the Apollo GraphQL gateway.",
            "The payment service: Authorize.Net card and e-check payments.",
            "Payment webhooks.",
            "PDF invoices.",
        ],
        architecture: [
            {
                steps: [
                    "Next.js frontends",
                    "Apollo GraphQL gateway and the GraphQL API (my part)",
                    "16+ NestJS microservices, including the payment service (my part)",
                    "RabbitMQ between services; Redis pub/sub for real-time bidding",
                    "PostgreSQL",
                ],
            },
        ],
        highlights: [
            {
                title: "Card and e-check payments",
                body: "The payment service takes card and e-check payments through Authorize.Net.",
            },
            {
                title: "Webhooks and invoices",
                body: "Payment events arrive through webhooks, and the service produces PDF invoices.",
            },
            {
                title: "Part of an event-driven platform",
                body: "Services talk to each other over RabbitMQ, and live bidding runs on Redis pub/sub, so the API and payments sit inside a larger event-driven system.",
            },
        ],
    },
    {
        slug: "surgerytrust",
        title: "SurgeryTrust — Healthcare Platform",
        name: "SurgeryTrust",
        summary: "Connects patients with verified surgeons for secure bookings, payments and real-time consultations.",
        role: "Full-stack engineer",
        links: [{ label: "Live", url: "https://www.surgerytrust.com/" }],
        technologies: [
            "Next.js 15", "TypeScript", "Tailwind CSS", "Shadcn UI", "Prisma", "MongoDB", "Pusher", "Stripe",
            "NextAuth.js",
        ],
        overview: [
            "SurgeryTrust helps patients find verified surgeons, book appointments, pay online and talk to their surgeon in real time.",
        ],
        built: [
            "Sign-in and accounts with NextAuth.js.",
            "Booking payments with Stripe.",
            "Real-time consultations with Pusher.",
            "Patient and surgeon data on MongoDB with Prisma.",
            "A responsive interface with Tailwind CSS and Shadcn UI.",
        ],
        architecture: [
            {
                steps: [
                    "Patients and surgeons in the browser",
                    "Next.js 15 app with NextAuth.js sessions",
                    "Prisma on MongoDB for patient, surgeon and booking data",
                    "Stripe for payments; Pusher for real-time consultations",
                ],
            },
        ],
        highlights: [
            {
                title: "Verified surgeons",
                body: "Patients choose from verified surgeons and see who they are booking with.",
            },
            {
                title: "Bookings and payments in one place",
                body: "A patient books and pays in the same flow, with payments handled by Stripe.",
            },
            {
                title: "Real-time consultations",
                body: "Patients and surgeons talk in real time over Pusher.",
            },
        ],
    },
    {
        slug: "jobpilot",
        title: "JobPilot — Job Application Automation",
        name: "JobPilot",
        summary:
            "My own job-application assistant: it analyses job posts, drafts applications I approve, sends them, follows up and notices replies.",
        role: "Solo project: design, build and deployment",
        links: [],
        technologies: [
            "Next.js 16", "React 19", "TypeScript", "Supabase (Postgres, Auth, Storage)", "OpenAI API", "Zod",
            "Nodemailer (SMTP)", "ImapFlow (IMAP)", "tesseract.js", "Tailwind CSS", "Vercel Cron",
        ],
        overview: [
            "JobPilot turns a job post into a reviewed, evidence-based application email. I paste a post or a screenshot; it analyses the job, matches it against my profile and writes a draft. Nothing is sent until I approve it.",
            "After sending, it schedules follow-ups, watches the inbox for replies and cancels the follow-ups when a recruiter answers. It runs on Next.js 16 and Supabase, deployed on Vercel.",
        ],
        built: [
            "Job intake from pasted text or screenshots, read in the browser with OCR.",
            "AI analysis of each post: role, company, recruiter, requirements and the skills it names.",
            "Gap skills: what a job asks for that my profile doesn't show, per job and across all jobs.",
            "Drafts written only from my real experience, checked before I see them.",
            "Approve-then-send over SMTP, with my current resume attached to the first email.",
            "Automatic follow-ups on business days, and an inbox sync that cancels them when someone replies.",
            "Recruiter-overlap warnings when I have already written to the same recruiter.",
            "A command center for what needs attention, plus notes and a LinkedIn idea board.",
        ],
        architecture: [
            {
                title: "From job post to draft",
                steps: [
                    "Analyze the post (model call, structured output)",
                    "Find gap skills (deterministic, alias-aware)",
                    "Collect evidence: every experience and project bullet, with stable ids",
                    "Plan: role, company, gap skills, links allowed",
                    "Write the email (model call, structured output)",
                    "Validate: no gap claims, no links, every number traceable; one retry, then stop",
                    "Save the draft with its full generation record",
                ],
                caption: "Only two of the seven steps call the model.",
            },
        ],
        highlights: [
            {
                title: "Drafts that can't make things up",
                body: "The model sees only my evidence bullets, the gap list and the job facts. Validation runs on every output, so an invented skill claim or a made-up number is rejected even if the model ignores its instructions. Each generation makes at most two model calls.",
            },
            {
                title: "Follow-ups that read like a person sent them",
                body: "Follow-ups go out 3 and then 4 business days later, only Tuesday to Thursday between 9 and 11 AM, at a random point in that window, with pauses between sends.",
            },
            {
                title: "An email is never sent twice",
                body: "Each send claims its row atomically, and every later write is fenced by a claim token. A failure that might have delivered the email is never retried, so a retry can't send a second copy.",
            },
            {
                title: "Replies stop the follow-ups",
                body: "A daily inbox sync reads only message headers over IMAP, read-only. A reply that matches a sent Message-ID marks the application as replied and cancels its scheduled follow-ups.",
            },
            {
                title: "Private by default",
                body: "Every table has per-user row level security, the cron routes need a secret, and the logger drops passwords, tokens, email bodies and addresses.",
            },
            {
                title: "Tested without the network",
                body: "Deterministic tests cover the scheduler, inbox matching, the timeline and the generation guard with in-memory stores, so no test calls OpenAI, SMTP or Supabase.",
            },
        ],
    },
];

export const sideProjects: SideProject[] = [
    {
        id: "xissed",
        title: "Xissed",
        description: "Subscription social platform with real-time chat, notifications and contests.",
        technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Pusher", "Stripe", "NextAuth.js"],
        link: "https://xissed.com/",
    },
    {
        id: "dating-app",
        title: "Dating web app",
        description: "Profiles, likes, follows and real-time messaging.",
        technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Shadcn UI", "Pusher", "Prisma", "NextAuth.js"],
        link: "https://next-dating-app.vercel.app/",
    },
];

export const education: EducationItem[] = [
    {
        title: "BS Computer Science",
        school: "Virtual University of Pakistan",
        period: "2023–2027",
    },
    {
        title: "CS50: Introduction to Computer Science",
        school: "Harvard University (Online)",
        period: "2023–2024",
    },
    {
        title: "Agile Project Management (Scrum, Kanban)",
        school: "HP LIFE",
        period: "Nov 2026",
        credential: "https://www.life-global.org/certificate/cc2f058d-245a-4f00-b7d2-b4bfab1c9361",
    },
];

export const contactLinks: ContactLink[] = [
    {
        platform: "Email",
        label: "its.ahmad.se@gmail.com",
        url: "mailto:its.ahmad.se@gmail.com",
    },
    {
        platform: "GitHub",
        label: "GitHub",
        url: "https://github.com/Ahmad-code077",
    },
    {
        platform: "LinkedIn",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ahmad-mamoon077/",
    },
    {
        platform: "LeetCode",
        label: "LeetCode",
        url: "https://leetcode.com/u/Ahmad-code077/",
    },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
