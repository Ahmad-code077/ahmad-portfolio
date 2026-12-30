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
            "Migrated a large healthcare database (650 GiB, over 490 million rows) to AWS RDS using an encrypted data pipeline, then verified the migrated data for accuracy and completeness.",
            "Found and fixed a security gap that left some large file uploads without encryption, enforcing AWS KMS encryption across all S3 multipart uploads.",
            "Ran experiments showing that giving AI agents ready-made instructions could reduce LLM costs by up to 33% and response times by up to 51%, then used those findings to improve data quality checks.",
            "Built background job processing with Redis, implementing automatic retries and exponential backoff to handle failures and make job execution more reliable.",
            "Migrated worker logic and long-running workflow execution to Temporal Cloud, making workflows more reliable and allowing them to recover from failures without losing progress.",
            "Set up the platform on Kubernetes with automated deployments and infrastructure management, while ensuring database accounts only had access to what they needed (Helm, Terraform, CI/CD).",
            "Built AI features that answer questions using company documents (RAG), agents that can look up information and take actions, and search that understands meaning rather than just matching keywords.",
            "Built outbound automation processing more than 100,000 records daily in production.",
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
            "Built a subscription system with Stripe, so users could sign up for paid plans and get billed automatically.",
            "Built SurgeryTrust end to end, a live platform where patients find verified surgeons, book and pay for appointments, and talk to their surgeon in real time (Next.js, MongoDB, Stripe, Pusher).",
            "Developed REST APIs, with Cloudinary for media uploads and Pusher for real-time events like chat and notifications.",
            "Designed an optimized PostgreSQL schema using Prisma.",
            "Set up sign-in with NextAuth.js, with different access for different types of users.",
        ],
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Prisma", "Stripe", "Cloudinary", "Pusher", "NextAuth.js"],
    },
    {
        id: "stemeye",
        company: "StemEye",
        title: "Frontend Developer",
        location: "Bahawalpur, Punjab",
        period: { start: "Jan 2024", end: "Dec 2024" },
        description: "Built websites and web apps for clients, turning Figma designs into responsive React and Next.js pages.",
        impact: [
            "Cloned Figma designs into pixel-accurate pages and reusable React components, so the final product matched the design.",
            "Built dashboards, landing pages, and sign-up, login and other forms for client websites and web apps.",
            "Integrated REST APIs into the frontend, and tracked down bugs where the frontend and the API didn't match.",
            "Made pages work properly on phones and tablets, and made them load faster.",
            "Managed app state and data with Redux, and styled the interfaces with Tailwind CSS.",
        ],
        technologies: ["React", "Next.js", "Redux", "Tailwind CSS", "REST APIs", "Figma"],
    },
];

export const caseStudies: CaseStudy[] = [
    {
        slug: "self-learning-support-agent",
        title: "Self-Learning Support Agent",
        name: "Self-Learning Support Agent",
        summary:
            "An AI agent that handles customer questions about orders, shipping and returns using real order data. It checks its replies before sending and learns from the team's feedback.",
        role: "Personal project, designed and built end to end",
        links: [{ label: "GitHub repo", url: "https://github.com/Ahmad-code077/self-learning-support-agent-rag" }],
        technologies: [
            "Python 3.12", "OpenAI Responses API", "Structured outputs", "Tool calling", "Supabase Postgres", "pgvector",
            "FastAPI", "Langfuse", "Gorgias", "Shopify", "FedEx", "Floship", "SerpAPI", "ClickUp", "pytest", "mypy (strict)",
            "GitHub Actions",
        ],
        problem: [
            "Support teams answer the same questions all day: where is my order, has it shipped, how do I return this. Generic chatbots guess at the answer, and they can't see the live order, warehouse or courier data that the real answer depends on.",
        ],
        overview: [
            "A helpdesk webhook hands the agent a ticket. It works out what the customer is asking, searches procedures, knowledge and past conversations, pulls live order, warehouse and courier data, and writes a reply. A second model checks that reply against the evidence before anything is sent.",
            "Safe replies go out. Anything uncertain goes to a person with a ready-made suggestion. When the team rewrites a suggestion, a daily job turns the difference into a lesson the agent uses on the next similar ticket.",
        ],
        built: [
            "A 14-step pipeline, from reading the ticket to recording the run, with every step's decision logged.",
            "A planner that searches procedures and knowledge through tool calls, then decides the search query, the order to look at and which live lookups it needs.",
            "Parallel retrieval: vector search in pgvector plus Shopify, warehouse and courier lookups and a product fit check. A lookup that fails is reported as unavailable, never guessed.",
            "A writer and an evaluator that returns pass, rewrite with one specific fix, or human review.",
            "Deterministic checks on the final reply before it's sent: allowed links only, no other emails or phone numbers, no leaked notes or prompt text.",
            "A learning loop that compares the agent's draft with the reply the team actually sent.",
            "Replay and eval commands, Langfuse tracing, and protection on the webhook and outbound APIs.",
        ],
        system: {
            layers: [
                {
                    label: "Helpdesk",
                    nodes: [
                        {
                            id: "gorgias-in",
                            label: "Gorgias",
                            detail: "new customer message",
                            kind: "external",
                            icon: "inbox",
                        },
                    ],
                },
                {
                    label: "Webhook API",
                    nodes: [
                        {
                            id: "api",
                            label: "Webhook API",
                            detail: "FastAPI: token, rate and size limits",
                            kind: "service",
                        },
                    ],
                },
                {
                    label: "Understand",
                    nodes: [
                        {
                            id: "screen",
                            label: "Input screen",
                            detail: "rules and prompt-injection check",
                            kind: "service",
                            icon: "shield",
                        },
                        {
                            id: "intent",
                            label: "Intent",
                            detail: "OpenAI: what the message asks",
                            kind: "ai",
                        },
                        {
                            id: "planner",
                            label: "Planner",
                            detail: "OpenAI tool calls: search first",
                            kind: "ai",
                        },
                    ],
                },
                {
                    label: "Retrieve, in parallel",
                    nodes: [
                        {
                            id: "search",
                            label: "Knowledge search",
                            detail: "procedures, knowledge, past tickets, lessons",
                            kind: "service",
                            icon: "search",
                        },
                        {
                            id: "lookups",
                            label: "Live lookups",
                            detail: "order, warehouse, courier, fit check",
                            kind: "service",
                            icon: "package",
                        },
                    ],
                },
                {
                    label: "Data and live services",
                    nodes: [
                        {
                            id: "db",
                            label: "Postgres + pgvector",
                            detail: "Supabase: knowledge, lessons, runs",
                            kind: "datastore",
                        },
                        {
                            id: "apis",
                            label: "Order and shipping APIs",
                            detail: "Shopify, Floship, FedEx, SerpAPI",
                            kind: "external",
                        },
                    ],
                },
                {
                    label: "Answer",
                    nodes: [
                        {
                            id: "writer",
                            label: "Writer",
                            detail: "OpenAI: reply, note and tags",
                            kind: "ai",
                        },
                        {
                            id: "evaluator",
                            label: "Evaluator",
                            detail: "OpenAI: pass, rewrite or human",
                            kind: "ai",
                        },
                        {
                            id: "check",
                            label: "Output check",
                            detail: "links, contacts, leaks, length",
                            kind: "service",
                            icon: "check",
                        },
                    ],
                },
                {
                    label: "Act",
                    nodes: [
                        {
                            id: "gorgias-out",
                            label: "Gorgias",
                            detail: "send reply, or note for a person",
                            kind: "external",
                            icon: "send",
                        },
                        {
                            id: "clickup",
                            label: "ClickUp",
                            detail: "alert the team",
                            kind: "external",
                            icon: "bell",
                        },
                    ],
                },
                {
                    label: "Background",
                    nodes: [
                        {
                            id: "learn",
                            label: "Learning job",
                            detail: "daily: draft vs team reply, 7 gates",
                            kind: "worker",
                            icon: "refresh",
                        },
                        {
                            id: "langfuse",
                            label: "Langfuse",
                            detail: "a trace per ticket, a span per step",
                            kind: "infra",
                            icon: "activity",
                        },
                    ],
                },
            ],
            edges: [
                {
                    from: "gorgias-in",
                    to: "api",
                    label: "webhook",
                    step: 1,
                },
                {
                    from: "api",
                    to: "screen",
                    label: "background run",
                    step: 2,
                    async: true,
                },
                {
                    from: "screen",
                    to: "intent",
                    step: 3,
                },
                {
                    from: "intent",
                    to: "planner",
                    step: 4,
                },
                {
                    from: "planner",
                    to: "search",
                    label: "queries",
                    step: 5,
                },
                {
                    from: "planner",
                    to: "lookups",
                    label: "lookups",
                    step: 5,
                },
                {
                    from: "search",
                    to: "db",
                    label: "vector search",
                    step: 5,
                },
                {
                    from: "lookups",
                    to: "apis",
                    label: "API calls",
                    step: 5,
                },
                {
                    from: "db",
                    to: "writer",
                    label: "knowledge",
                    step: 6,
                },
                {
                    from: "apis",
                    to: "writer",
                    label: "live data",
                    step: 6,
                },
                {
                    from: "writer",
                    to: "evaluator",
                    label: "draft",
                    step: 7,
                },
                {
                    from: "evaluator",
                    to: "writer",
                    label: "rewrite + fix",
                    step: 7,
                },
                {
                    from: "evaluator",
                    to: "check",
                    label: "pass",
                    step: 8,
                },
                {
                    from: "check",
                    to: "gorgias-out",
                    label: "reply or note",
                    step: 9,
                },
                {
                    from: "check",
                    to: "clickup",
                    label: "escalation",
                    step: 9,
                },
                {
                    from: "learn",
                    to: "gorgias-out",
                    label: "team replies",
                    step: 10,
                },
                {
                    from: "learn",
                    to: "db",
                    label: "lessons",
                    step: 10,
                    async: true,
                    route: "left",
                },
            ],
            steps: [
                "A customer writes in and Gorgias calls the webhook. The API checks the token, the request size and the rate limit, then answers straight away.",
                "The ticket is processed in the background, starting with rules: who spoke last, whether a person already replied, and a screen for prompt-injection attempts.",
                "A model works out what the latest message is actually asking. A \"thanks!\" never becomes a new request.",
                "The planner searches procedures and knowledge through tool calls, then decides which searches and live lookups it needs.",
                "Searches and lookups run in parallel: vector search in Postgres, plus order, warehouse, courier and fit-check data. A lookup that fails is passed on as unavailable, never guessed.",
                "The writer gets all of it as evidence and drafts a reply, an internal note and tags.",
                "The evaluator checks the draft against the evidence. A rewrite goes back to the writer with one specific fix.",
                "Code checks the final reply: allowed links only, no other contact details, no leaked notes or prompt text, and a length limit.",
                "Safe replies are sent with tags. Anything uncertain becomes an internal note with a suggested reply, and the team gets a ClickUp alert.",
                "Every day the learning job compares escalated drafts with what the team actually sent, and stores a lesson only if it passes 7 gates.",
            ],
            caption: "Every ticket is one Langfuse trace, with a span per step and every model call recorded.",
        },
        highlights: [
            {
                title: "It learns from the team",
                body: "When a person rewrites a suggestion, a daily job compares the two. A lesson is stored only if it passes 7 gates: same request, a meaningfully better reply, useful for future tickets, no one-off facts, no personal data, no invented policy, and something a writer can act on.",
            },
            {
                title: "Two checks before anything is sent",
                body: "An evaluator model reviews every draft against the evidence. Then code checks the final reply: allowed links only, no other emails or phone numbers, no leaked notes or prompt text, and a length limit. Either one can turn a reply into a human review.",
            },
            {
                title: "Five layers against prompt injection",
                body: "Customer text is untrusted. It's screened for known manipulation patterns, fenced off as data inside every prompt, refused by the planner and writer, ignored by the evaluator, and finally caught by the output check.",
            },
            {
                title: "Replay any real ticket",
                body: "One command runs the full pipeline on a real ticket in dry-run and prints every step, its timing and decisions, the draft, the verdict and the actions it would take. Nothing is posted.",
            },
            {
                title: "Evals you can compare",
                body: "An eval command replays a fixed set of tickets and reports outcome and intent accuracy, rewrite rate, tool error rate and p50/p95 latency, side by side with the previous run.",
            },
            {
                title: "Tracing and protection",
                body: "Each ticket is one Langfuse trace with a span per step and every model call recorded. The webhook has a shared-secret token, rate and size limits and duplicate protection, and outbound APIs are rate limited with retries.",
            },
        ],
        numbers: [
            { value: "14", label: "pipeline steps, each logged" },
            { value: "7", label: "quality gates for a lesson" },
            { value: "5", label: "layers of prompt-injection defence" },
            { value: "50+", label: "tests, plus strict mypy and CI" },
        ],
        results: [
            "Every reply that goes out has passed two independent checks; anything uncertain becomes a hand-off with a ready suggestion.",
            "The agent gets better from the team's own corrections, without retraining a model.",
            "Prompt changes can be measured before they ship: replay real tickets in dry-run and compare eval runs.",
            "50+ tests, including end-to-end runs with fake services, strict mypy, and CI on every push.",
        ],
    },
    {
        slug: "aidar",
        title: "AIDaR: AI Data Readiness Platform",
        name: "AIDaR",
        summary:
            "Connect a database and find out whether its data is ready for AI, where the problems are, and what needs fixing first. Built for an enterprise healthcare client.",
        role: "Senior Software Engineer at Algotix.ai",
        links: [{ label: "Related workshop", url: "https://aidar-workshop.github.io/2026/" }],
        technologies: [
            "Python", "FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "Snowflake", "Oracle", "Redshift",
            "Redis", "Temporal Cloud", "Terraform", "Helm", "Kubernetes (EKS)", "AWS", "GitHub Actions", "GitLab CI/CD",
        ],
        problem: [
            "Teams want to train AI on their data, or point AI assistants at their databases. Usually nobody knows whether that data is clean, well described or structured well enough until something goes wrong.",
        ],
        overview: [
            "You connect your database with a read-only login. AIDaR reads its metadata (tables, columns, types and how they relate), runs 43 automated checks on the structure and the data, and gives you a score for five areas, plus what to fix.",
            "The five areas are data quality, meaning and documentation, structure, access and governance, and how well the data generalises. It works with PostgreSQL, Oracle, Snowflake and Redshift.",
        ],
        built: [
            "The job system that runs assessments in the background, first on Redis queues and then on Temporal Cloud, so long runs survive restarts.",
            "Two of the structure checks: one that spots tables mixing different levels of detail, and one that spots columns holding lists instead of single values.",
            "An experiment measuring whether giving the AI agent skills makes it cheaper and faster. The findings became 5 new candidate checks.",
            "The deployment: a Helm chart, Terraform, CI/CD to Kubernetes, and database roles with only the access they need.",
        ],
        system: {
            showOwnership: true,
            layers: [
                {
                    label: "Ways in",
                    nodes: [
                        {
                            id: "user",
                            label: "Web dashboard",
                            detail: "start runs, read reports",
                            kind: "client",
                        },
                        {
                            id: "cli",
                            label: "CLI",
                            detail: "run from a terminal",
                            kind: "client",
                            icon: "terminal",
                        },
                        {
                            id: "sdk",
                            label: "Python SDK",
                            detail: "run from your own code",
                            kind: "client",
                            icon: "code",
                        },
                    ],
                },
                {
                    label: "API",
                    nodes: [
                        {
                            id: "api",
                            label: "API",
                            detail: "FastAPI",
                            kind: "service",
                        },
                    ],
                },
                {
                    label: "Orchestration",
                    nodes: [
                        {
                            id: "temporal",
                            label: "Durable job system",
                            detail: "Temporal Cloud",
                            kind: "queue",
                            icon: "workflow",
                            mine: true,
                        },
                        {
                            id: "redis",
                            label: "Sessions",
                            detail: "Redis",
                            kind: "datastore",
                            mine: true,
                        },
                    ],
                },
                {
                    label: "Assessment workers",
                    nodes: [
                        {
                            id: "crawl",
                            label: "Metadata crawler",
                            detail: "tables, columns, types, relationships",
                            kind: "worker",
                            icon: "search",
                        },
                        {
                            id: "checks",
                            label: "43 automated checks",
                            detail: "structure and data, 2 written by me",
                            kind: "worker",
                            icon: "check",
                        },
                        {
                            id: "score",
                            label: "Readiness scoring",
                            detail: "5 areas, plus what to fix",
                            kind: "service",
                            icon: "chart",
                        },
                    ],
                },
                {
                    label: "Data",
                    nodes: [
                        {
                            id: "source",
                            label: "Your database",
                            detail: "PostgreSQL, Oracle, Snowflake, Redshift",
                            kind: "external",
                            icon: "database",
                        },
                        {
                            id: "files",
                            label: "Artifacts",
                            detail: "Amazon S3",
                            kind: "storage",
                        },
                        {
                            id: "platform",
                            label: "Platform database",
                            detail: "PostgreSQL: runs and results",
                            kind: "datastore",
                        },
                    ],
                },
                {
                    label: "Deployment",
                    nodes: [
                        {
                            id: "ci",
                            label: "CI/CD",
                            detail: "GitHub Actions, GitLab",
                            kind: "infra",
                            icon: "branch",
                            mine: true,
                        },
                        {
                            id: "ecr",
                            label: "Images",
                            detail: "Amazon ECR",
                            kind: "infra",
                            mine: true,
                        },
                        {
                            id: "eks",
                            label: "Kubernetes (EKS)",
                            detail: "Helm chart, least-privilege DB roles",
                            kind: "infra",
                            icon: "wheel",
                            mine: true,
                        },
                        {
                            id: "tf",
                            label: "Terraform",
                            detail: "creates S3, ECR, RDS, Redis, IAM",
                            kind: "infra",
                            icon: "layers",
                            mine: true,
                        },
                    ],
                },
            ],
            edges: [
                {
                    from: "user",
                    to: "api",
                    label: "HTTPS",
                    step: 1,
                },
                {
                    from: "cli",
                    to: "api",
                    label: "HTTPS",
                    step: 1,
                },
                {
                    from: "sdk",
                    to: "api",
                    label: "HTTPS",
                    step: 1,
                },
                {
                    from: "api",
                    to: "redis",
                    label: "session",
                    step: 2,
                },
                {
                    from: "api",
                    to: "temporal",
                    label: "start workflow",
                    step: 2,
                },
                {
                    from: "temporal",
                    to: "crawl",
                    label: "run steps",
                    step: 3,
                    async: true,
                },
                {
                    from: "crawl",
                    to: "source",
                    label: "read-only metadata",
                    step: 4,
                },
                {
                    from: "crawl",
                    to: "checks",
                    step: 5,
                },
                {
                    from: "checks",
                    to: "source",
                    label: "read-only queries",
                    step: 5,
                },
                {
                    from: "checks",
                    to: "score",
                    step: 6,
                },
                {
                    from: "score",
                    to: "files",
                    label: "report files",
                    step: 6,
                },
                {
                    from: "score",
                    to: "platform",
                    label: "results",
                    step: 6,
                },
                {
                    from: "platform",
                    to: "api",
                    label: "read results",
                    step: 7,
                    route: "right",
                },
                {
                    from: "api",
                    to: "user",
                    label: "readiness report",
                    step: 7,
                },
                {
                    from: "ci",
                    to: "ecr",
                    label: "push image",
                    step: 8,
                },
                {
                    from: "ecr",
                    to: "eks",
                    label: "pull image",
                    step: 8,
                },
            ],
            steps: [
                "An assessment can start from the web dashboard, the CLI or the Python SDK. All three call the same API.",
                "The API keeps the user's session in Redis and starts a durable workflow on Temporal Cloud.",
                "Temporal hands the steps to the assessment workers. If a worker crashes or restarts, the run carries on where it stopped.",
                "The crawler connects with a read-only login and reads the database's metadata: tables, columns, types and how they relate.",
                "43 automated checks look at the structure and the data, using read-only queries only.",
                "The results are scored across five readiness areas and saved, with report files stored on S3.",
                "The API reads the results back, and the readiness report, with what to fix first, shows in the dashboard or comes back to the CLI and SDK.",
                "Deployment: CI builds the images and pushes them to ECR, Kubernetes runs them from a Helm chart, and Terraform creates the cloud resources.",
            ],
            caption: "Dark boxes are the parts I built. I also wrote two of the 43 checks.",
        },
        highlights: [
            {
                title: "Jobs that don't get lost",
                body: "An assessment can run for a long time. I first built the job processing on Redis queues, then moved it to Temporal Cloud so a run picks up where it left off after a crash or a deploy. User sessions stay in Redis.",
            },
            {
                title: "Do agent skills pay off?",
                body: "I ran the same questions through the AI agent with and without skills. With skills it was cheaper by up to 33% and faster by up to 51%, on 6 of 7 questions. What we learned became 5 candidate checks.",
            },
            {
                title: "From code to Kubernetes",
                body: "A Helm chart, Terraform for the cloud pieces, CI/CD to a dev Kubernetes cluster, least-privilege database roles, and 14+ dependency vulnerabilities cleared.",
            },
        ],
        numbers: [
            { value: "43", label: "automated checks" },
            { value: "5", label: "readiness areas scored" },
            { value: "Up to 33%", label: "lower LLM cost with skills" },
            { value: "Up to 51%", label: "lower latency with skills" },
            { value: "45+ / 65+", label: "pull requests authored / reviewed" },
        ],
        results: [
            "Teams get a clear readiness score and a list of fixes before they put their data in front of AI.",
            "Assessments run in the background and survive restarts.",
            "Agent skills shown to cut LLM cost by up to 33% and latency by up to 51%, turned into 5 candidate checks.",
            "14+ dependency vulnerabilities cleared; 45+ pull requests authored and 65+ reviewed.",
        ],
    },
    {
        slug: "healthcare-data-migration",
        title: "Moving a 650 GiB Healthcare Database to AWS",
        name: "Healthcare data migration",
        summary:
            "Moved a huge healthcare database containing over 490 million rows to AWS, transformed the data along the way, and verified that everything made it across correctly. That gave us a safe copy to test fixes on, without touching the real database.",
        role: "Senior Software Engineer at Algotix.ai",
        links: [],
        technologies: ["Python", "PostgreSQL", "pandas", "PyArrow", "Parquet", "boto3", "Amazon S3", "AWS KMS", "Amazon RDS"],
        problem: [
            "AIDaR finds problems in a database and gives you the SQL to fix them. But we couldn't test those fixes on the client's real database. It's production healthcare data, and it should only ever get read queries: no inserts, updates or deletes.",
            "So we needed our own full copy to try the fixes on. It was large, it was healthcare data so it had to stay encrypted the whole way, and the copy was only useful if we could prove it matched the source.",
        ],
        overview: [
            "We set up our own PostgreSQL database on Amazon RDS, and I built a pipeline to fill it. It reads from the source database with read-only queries, reshapes the data, writes it to S3 as encrypted Parquet files, and loads it into RDS.",
            "The copy is where the testing happens: we run AIDaR's suggested fixes there and check the results, while the real database only ever sees read queries.",
            "The Parquet files on S3 act as a checkpoint: if a load fails, it restarts from S3 instead of reading the source again. The copy only counted once it passed three kinds of checks.",
        ],
        built: [
            "The whole pipeline: extract with read-only queries, transform, write to S3, load into RDS.",
            "Our own copy on Amazon RDS, used to test AIDaR's suggested fixes safely.",
            "Encryption with KMS on every file written to S3, including large multi-part uploads.",
            "The checks: row counts, joins between tables still matching, and real business queries giving the same answers on both sides.",
        ],
        system: {
            layers: [
                {
                    label: "Client environment, read-only",
                    nodes: [
                        {
                            id: "source",
                            label: "Source database",
                            detail: "PostgreSQL, 26 tables",
                            kind: "datastore",
                        },
                    ],
                },
                {
                    label: "Pipeline (Python)",
                    nodes: [
                        {
                            id: "extract",
                            label: "Extract",
                            detail: "read-only queries",
                            kind: "worker",
                            icon: "download",
                        },
                        {
                            id: "transform",
                            label: "Transform",
                            detail: "pandas, PyArrow: reshape tables",
                            kind: "service",
                            icon: "shuffle",
                        },
                        {
                            id: "upload",
                            label: "Write Parquet",
                            detail: "boto3 multipart upload",
                            kind: "service",
                            icon: "upload",
                        },
                    ],
                },
                {
                    label: "Checkpoint",
                    nodes: [
                        {
                            id: "kms",
                            label: "AWS KMS",
                            detail: "key enforced on every part",
                            kind: "infra",
                            icon: "key",
                        },
                        {
                            id: "s3",
                            label: "Amazon S3",
                            detail: "encrypted Parquet files",
                            kind: "storage",
                        },
                    ],
                },
                {
                    label: "Our copy",
                    nodes: [
                        {
                            id: "load",
                            label: "Load",
                            detail: "restarts from S3 if it fails",
                            kind: "worker",
                            icon: "import",
                        },
                        {
                            id: "rds",
                            label: "PostgreSQL on Amazon RDS",
                            detail: "650 GiB, 490M+ rows",
                            kind: "datastore",
                        },
                    ],
                },
                {
                    label: "Verification",
                    nodes: [
                        {
                            id: "queries",
                            label: "Business queries",
                            detail: "same answers on both sides",
                            kind: "service",
                            icon: "search",
                        },
                        {
                            id: "joins",
                            label: "Join integrity",
                            detail: "tables still line up",
                            kind: "service",
                            icon: "link",
                        },
                        {
                            id: "counts",
                            label: "Row counts",
                            detail: "nothing lost or added",
                            kind: "service",
                            icon: "hash",
                        },
                    ],
                },
                {
                    label: "Testing",
                    nodes: [
                        {
                            id: "aidar",
                            label: "AIDaR's suggested fixes",
                            detail: "inserts, updates, deletes",
                            kind: "external",
                            icon: "wrench",
                        },
                    ],
                },
            ],
            edges: [
                {
                    from: "source",
                    to: "extract",
                    label: "SELECT only",
                    step: 1,
                },
                {
                    from: "extract",
                    to: "transform",
                    label: "rows",
                    step: 2,
                },
                {
                    from: "transform",
                    to: "upload",
                    label: "Parquet",
                    step: 3,
                },
                {
                    from: "upload",
                    to: "s3",
                    label: "multipart upload",
                    step: 4,
                },
                {
                    from: "kms",
                    to: "s3",
                    label: "encrypt",
                    step: 4,
                },
                {
                    from: "s3",
                    to: "load",
                    label: "read Parquet",
                    step: 5,
                },
                {
                    from: "load",
                    to: "rds",
                    label: "load",
                    step: 5,
                },
                {
                    from: "rds",
                    to: "queries",
                    step: 6,
                },
                {
                    from: "rds",
                    to: "joins",
                    step: 6,
                },
                {
                    from: "rds",
                    to: "counts",
                    step: 6,
                },
                {
                    from: "queries",
                    to: "source",
                    label: "same query, read-only",
                    step: 6,
                    route: "left",
                },
                {
                    from: "aidar",
                    to: "rds",
                    label: "test fixes",
                    step: 7,
                    route: "right",
                },
            ],
            steps: [
                "The pipeline reads the source database with read-only queries. It never writes to it.",
                "Each table is reshaped into the layout we needed, with pandas and PyArrow.",
                "The data is written out as Parquet files.",
                "The files go to S3 as multipart uploads, with a KMS key enforced on every part, so nothing lands unencrypted.",
                "The loader reads the Parquet files into our own PostgreSQL on RDS. If a load fails, it restarts from S3 instead of reading the source again.",
                "Three checks compare the copy with the source: row counts, joins between tables, and real business queries giving the same answers.",
                "AIDaR's suggested fixes run on the copy, so the real database only ever gets read queries.",
            ],
            caption: "The real database only gets read queries. Every fix is tried on the copy, and the copy only counted once every check passed.",
        },
        highlights: [
            {
                title: "Fixes tested without touching production",
                body: "AIDaR suggests SQL to fix the problems it finds. We run that SQL on our own copy, so the real database only ever gets read queries and every fix is tried somewhere safe first.",
            },
            {
                title: "Every row accounted for",
                body: "26 source tables became 460M+ result rows and 31M condition rows, 650 GiB in the final copy. Nothing was signed off until the counts, the joins and the business queries all matched.",
            },
            {
                title: "A silent encryption gap, closed",
                body: "Large files go to S3 in parts, and those parts weren't all getting the encryption setting. Nothing failed, so it was easy to miss. I found it and made KMS encryption required on every write.",
            },
        ],
        numbers: [
            { value: "650 GiB", label: "moved to AWS RDS" },
            { value: "490M+", label: "rows copied and verified" },
        ],
        results: [
            "A safe, full copy to test AIDaR's fixes on, while the real database only ever gets read queries.",
            "A 650 GiB, 490M+ row database moved into AWS RDS, verified by row counts, joins and business queries.",
            "Encrypted the whole way, with a silent gap in large S3 uploads found and closed.",
        ],
    },
    {
        slug: "dealer-360i",
        title: "Dealer-360i: Software for Car Dealerships",
        name: "Dealer-360i",
        summary:
            "Software that helps car dealerships manage everything from inventory and customer leads to bidding, contracts and payments. I built its GraphQL API and payment service.",
        role: "Backend engineer at Algotix.ai: GraphQL API and payment service",
        links: [],
        technologies: [
            "NestJS", "GraphQL", "Apollo Gateway", "Next.js", "PostgreSQL", "Redis", "RabbitMQ", "Authorize.Net",
            "Pusher", "Docker", "Kubernetes", "GitHub Actions",
        ],
        screenshot: {
            src: "/projects/dealer-360i.png",
            alt: "The customer site: a used and new car search with make, model, zip code and price filters, and Bid, Sell, Consignment and Service sections.",
            width: 1048,
            height: 580,
            caption: "Customer site",
        },
        problem: [
            "A dealership runs inventory, leads, contracts, auctions, appointments and payments, often across separate tools. Live bidding adds a harder need: every buyer has to see every bid as it happens.",
        ],
        overview: [
            "Dealer-360i is a multi-tenant ERP that covers a vehicle's whole life at a dealership: inventory, leads, contracts, bidding, appointments, payments and notifications. Each dealership is a tenant with its own accounts and settings.",
            "It runs as 16+ NestJS microservices behind an Apollo GraphQL gateway. Services talk over RabbitMQ, live bids go out over Redis pub/sub, and two Next.js apps sit on top: a marketing site and a seller app for inventory, bids and contracts.",
            "It was a team project. My part was the GraphQL API and the payment service.",
        ],
        built: [
            "The GraphQL API that the apps use, served through the Apollo gateway.",
            "The payment service: Authorize.Net card and e-check payments.",
            "Payment webhooks, so the platform reacts when a payment's status changes.",
            "PDF invoices.",
        ],
        system: {
            showOwnership: true,
            layers: [
                {
                    label: "Apps",
                    nodes: [
                        {
                            id: "marketing",
                            label: "Marketing app",
                            detail: "Next.js",
                            kind: "client",
                        },
                        {
                            id: "seller",
                            label: "Seller app",
                            detail: "Next.js: inventory, bids, contracts",
                            kind: "client",
                        },
                    ],
                },
                {
                    label: "Gateway",
                    nodes: [
                        {
                            id: "gateway",
                            label: "Apollo Gateway",
                            detail: "JWT auth, GraphQL subscriptions",
                            kind: "service",
                            icon: "shield",
                        },
                    ],
                },
                {
                    label: "API",
                    nodes: [
                        {
                            id: "graphql",
                            label: "GraphQL API",
                            detail: "the API the apps call",
                            kind: "service",
                            mine: true,
                        },
                    ],
                },
                {
                    label: "Services (16+ NestJS)",
                    nodes: [
                        {
                            id: "payment",
                            label: "Payment service",
                            detail: "card and e-check, PDF invoices",
                            kind: "service",
                            icon: "card",
                            mine: true,
                        },
                        {
                            id: "core",
                            label: "Core services",
                            detail: "inventory, leads, contracts, users…",
                            kind: "service",
                        },
                        {
                            id: "notify",
                            label: "Notification services",
                            detail: "email, SMS, Pusher",
                            kind: "service",
                            icon: "bell",
                        },
                        {
                            id: "bidding",
                            label: "Bidding service",
                            detail: "validates and orders bids",
                            kind: "service",
                            icon: "gavel",
                        },
                    ],
                },
                {
                    label: "Messaging and data",
                    nodes: [
                        {
                            id: "blob",
                            label: "Blob storage",
                            detail: "Azure Blob or Huawei OBS",
                            kind: "storage",
                        },
                        {
                            id: "pg",
                            label: "PostgreSQL",
                            detail: "platform data",
                            kind: "datastore",
                        },
                        {
                            id: "rabbit",
                            label: "RabbitMQ",
                            detail: "events, retries, dead letters",
                            kind: "queue",
                        },
                        {
                            id: "pubsub",
                            label: "Redis pub/sub",
                            detail: "live bids",
                            kind: "queue",
                            icon: "radio",
                        },
                    ],
                },
                {
                    label: "Third parties",
                    nodes: [
                        {
                            id: "authnet",
                            label: "Authorize.Net",
                            detail: "payment processor",
                            kind: "external",
                            icon: "card",
                        },
                    ],
                },
            ],
            edges: [
                {
                    from: "marketing",
                    to: "gateway",
                    label: "GraphQL",
                    step: 1,
                },
                {
                    from: "seller",
                    to: "gateway",
                    label: "GraphQL",
                    step: 1,
                },
                {
                    from: "gateway",
                    to: "graphql",
                    label: "verified request",
                    step: 2,
                },
                {
                    from: "graphql",
                    to: "payment",
                    step: 3,
                },
                {
                    from: "graphql",
                    to: "core",
                    step: 3,
                },
                {
                    from: "graphql",
                    to: "bidding",
                    step: 3,
                },
                {
                    from: "core",
                    to: "rabbit",
                    label: "events",
                    step: 4,
                    async: true,
                },
                {
                    from: "rabbit",
                    to: "notify",
                    label: "events",
                    step: 4,
                    async: true,
                },
                {
                    from: "core",
                    to: "pg",
                    step: 5,
                },
                {
                    from: "core",
                    to: "blob",
                    label: "files",
                    step: 5,
                },
                {
                    from: "bidding",
                    to: "pubsub",
                    label: "new bid",
                    step: 6,
                    async: true,
                },
                {
                    from: "pubsub",
                    to: "gateway",
                    label: "live bids",
                    step: 6,
                    async: true,
                    route: "right",
                },
                {
                    from: "gateway",
                    to: "seller",
                    label: "subscription",
                    step: 6,
                },
                {
                    from: "payment",
                    to: "authnet",
                    label: "charge, webhook back",
                    step: 7,
                    route: "left",
                },
            ],
            steps: [
                "The marketing and seller apps send GraphQL requests to the Apollo gateway, which checks the JWT.",
                "Verified requests go to the GraphQL API, the part I built.",
                "The API calls the service that owns the job: inventory, leads, contracts, bidding, payments and more, 16+ NestJS services in all.",
                "Services send events to each other over RabbitMQ, with retries and dead letters.",
                "Data lives in PostgreSQL, and files in Azure Blob or Huawei OBS, per tenant.",
                "A new bid goes out over Redis pub/sub, and the gateway pushes it to the seller app as a live GraphQL subscription.",
                "The payment service, the other part I built, takes card and e-check payments through Authorize.Net, handles its webhooks, and creates PDF invoices.",
            ],
            caption: "It was a team project. Dark boxes are the parts I built; the rest is the wider platform.",
        },
        services: [
            { name: "api-gateway", role: "Apollo GraphQL gateway, JWT auth, GraphQL subscriptions" },
            { name: "GraphQL API", role: "The API the marketing and seller apps call", mine: true },
            { name: "payment-svc", role: "Authorize.Net card and e-check payments, webhooks, PDF invoices", mine: true },
            { name: "inventory-svc", role: "Vehicle inventory, listings, search and stock state" },
            { name: "bidding-svc", role: "Auction bids, validation and ordering, real-time fan-out" },
            { name: "contract-svc", role: "Sales contracts and their templates" },
            { name: "lead-svc", role: "Capturing, qualifying and assigning leads" },
            { name: "dealership-svc", role: "Dealership accounts and settings for each tenant" },
            { name: "users-svc", role: "Sign-in, roles and profiles" },
            { name: "appointment-svc", role: "Test drives and dealership appointments" },
            { name: "notification-svc", role: "In-app notifications" },
            { name: "mailer-svc", role: "Transactional email" },
            { name: "twillio-svc", role: "SMS and one-time codes" },
            { name: "pusher-svc", role: "Real-time updates through Pusher" },
            { name: "scheduler-svc", role: "Scheduled and recurring jobs" },
            { name: "store-svc", role: "File storage on Azure Blob or Huawei OBS" },
            { name: "dynamic-content-svc", role: "Content blocks for marketing pages" },
            { name: "contact-svc", role: "Contact form intake and routing" },
        ],
        highlights: [
            {
                title: "Card and e-check payments",
                body: "The payment service takes card and e-check payments through Authorize.Net, so a dealership can be paid either way inside the same platform.",
            },
            {
                title: "Webhooks and invoices",
                body: "Payment events arrive by webhook and the service generates a PDF invoice; the platform's mailer then sends it once a payment is confirmed.",
            },
            {
                title: "One API for many services",
                body: "Both apps talk to a single GraphQL API through the gateway, instead of calling 16+ services one by one.",
            },
            {
                title: "Live bidding across networks",
                body: "Bids reach buyers over GraphQL subscriptions on Redis pub/sub, with Pusher as a fallback for clients on restrictive networks.",
            },
            {
                title: "Messaging that tolerates failure",
                body: "Services call each other over RabbitMQ with a queue per domain, retry policies and dead-letter handling, so one slow service doesn't take the rest down.",
            },
        ],
        results: [
            "Card and e-check payments, webhooks and PDF invoices running inside a 16+ service production platform.",
        ],
    },
    {
        slug: "surgerytrust",
        title: "SurgeryTrust: Find and Book a Surgeon",
        name: "SurgeryTrust",
        summary:
            "A platform that helps patients find verified surgeons, book appointments, make payments and have real-time consultations. I built it end to end, and it's live.",
        role: "Full-stack engineer at Creatic Pro, built end to end",
        links: [{ label: "Live", url: "https://www.surgerytrust.com/" }],
        technologies: [
            "Next.js 15", "TypeScript", "Tailwind CSS", "Shadcn UI", "Prisma", "MongoDB", "Pusher", "Stripe",
            "NextAuth.js",
        ],
        problem: [
            "Patients lack a trusted way to find qualified surgeons, book appointments and pay online, and talking to a surgeon in real time is hard.",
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
        system: {
            layers: [
                {
                    label: "People",
                    nodes: [
                        {
                            id: "users",
                            label: "Patients and surgeons",
                            detail: "in the browser",
                            kind: "client",
                            icon: "users",
                        },
                    ],
                },
                {
                    label: "Next.js 15 app",
                    nodes: [
                        {
                            id: "pages",
                            label: "Pages and UI",
                            detail: "Tailwind CSS, Shadcn UI",
                            kind: "service",
                            icon: "layout",
                        },
                        {
                            id: "routes",
                            label: "Server routes",
                            detail: "bookings, payments, messages",
                            kind: "service",
                        },
                        {
                            id: "auth",
                            label: "NextAuth.js",
                            detail: "sign-in, sessions, accounts",
                            kind: "service",
                            icon: "shield",
                        },
                    ],
                },
                {
                    label: "Data and services",
                    nodes: [
                        {
                            id: "db",
                            label: "MongoDB",
                            detail: "via Prisma: people and bookings",
                            kind: "datastore",
                        },
                        {
                            id: "stripe",
                            label: "Stripe",
                            detail: "booking payments",
                            kind: "external",
                            icon: "card",
                        },
                        {
                            id: "pusher",
                            label: "Pusher",
                            detail: "real-time consultations",
                            kind: "external",
                            icon: "message",
                        },
                    ],
                },
            ],
            edges: [
                {
                    from: "users",
                    to: "pages",
                    label: "browse, book, chat",
                    step: 1,
                },
                {
                    from: "pages",
                    to: "routes",
                    label: "requests",
                    step: 2,
                },
                {
                    from: "routes",
                    to: "auth",
                    label: "session",
                    step: 3,
                },
                {
                    from: "routes",
                    to: "db",
                    label: "Prisma",
                    step: 4,
                },
                {
                    from: "routes",
                    to: "stripe",
                    label: "payment",
                    step: 5,
                },
                {
                    from: "routes",
                    to: "pusher",
                    label: "message",
                    step: 6,
                },
                {
                    from: "pusher",
                    to: "users",
                    label: "live messages",
                    step: 6,
                    async: true,
                    route: "right",
                },
            ],
            steps: [
                "Patients and surgeons use the Next.js app in the browser: finding surgeons, booking and talking.",
                "Pages call server routes for bookings, payments and messages.",
                "NextAuth.js handles sign-in and sessions, with accounts stored in the database.",
                "Patients, surgeons and bookings are stored in MongoDB through Prisma.",
                "Booking payments go through Stripe.",
                "Consultation messages go through Pusher, so both sides see them in real time.",
            ],
        },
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
        results: [
            "Live in production at surgerytrust.com.",
        ],
    },
];

export const sideProjects: SideProject[] = [
    {
        id: "xissed",
        title: "Xissed",
        description: "A membership-based social platform with live chat, notifications and contests.",
        technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Pusher", "Stripe", "NextAuth.js"],
        link: "https://xissed.com/",
    },
    {
        id: "dating-app",
        title: "Dating web app",
        description: "A dating app with profiles, likes, follows and real-time messaging.",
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
    {
        platform: "Resume",
        label: "Resume",
        url: "/Ahmad_Mamoon_Resume.pdf",
    },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
