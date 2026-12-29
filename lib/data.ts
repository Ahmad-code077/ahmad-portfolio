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
        slug: "aidar",
        title: "AIDaR — AI Data Readiness Platform",
        name: "AIDaR",
        summary:
            "A platform that tells a team whether their database is ready for AI, built for an enterprise healthcare client.",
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
        diagrams: [
            {
                title: "How an assessment runs",
                rows: [
                    [{ label: "Connect a database", detail: "read-only login" }],
                    [{ label: "Read the metadata", detail: "tables, columns, types, relationships" }],
                    [
                        { label: "Background jobs", detail: "Temporal Cloud", mine: true },
                        { label: "Sessions", detail: "Redis", mine: true },
                    ],
                    [{ label: "43 automated checks", detail: "structure and data" }],
                    [{ label: "Readiness report", detail: "a score for each of 5 areas, plus what to fix" }],
                ],
                caption: "Solid boxes are the parts I built; I also wrote two of the structure checks.",
            },
            {
                title: "Deployment",
                rows: [
                    [{ label: "CI/CD", detail: "GitHub Actions, GitLab CI/CD", mine: true }],
                    [
                        { label: "Helm chart", mine: true },
                        { label: "Terraform", detail: "S3, ECR, RDS, Redis, IAM", mine: true },
                    ],
                    [{ label: "Kubernetes (EKS)", detail: "least-privilege database roles", mine: true }],
                ],
            },
        ],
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
        title: "Moving a 650 GiB healthcare database to AWS",
        name: "Healthcare data migration",
        summary:
            "An ETL pipeline that copied a 490M+ row database into AWS, reshaped it and proved nothing was lost, for an enterprise healthcare client.",
        role: "Senior Software Engineer at Algotix.ai",
        links: [],
        technologies: ["Python", "PostgreSQL", "pandas", "PyArrow", "Parquet", "boto3", "Amazon S3", "AWS KMS", "Amazon RDS"],
        problem: [
            "The client's data had to move into AWS before the team could work with it there. It was large, it was healthcare data so it had to stay encrypted the whole way, and the copy was only useful if we could prove it matched the source.",
        ],
        overview: [
            "The pipeline extracts the data from the source PostgreSQL database, reshapes it, writes it to S3 as encrypted Parquet files, and loads it into PostgreSQL on Amazon RDS.",
            "The Parquet files on S3 act as a checkpoint: if a load fails, it restarts from S3 instead of reading the source again. The copy only counted once it passed three kinds of checks.",
        ],
        built: [
            "The whole pipeline: extract, transform, write to S3, load into RDS.",
            "Encryption with KMS on every file written to S3, including large multi-part uploads.",
            "The checks: row counts, joins between tables still matching, and real business queries giving the same answers on both sides.",
        ],
        diagrams: [
            {
                rows: [
                    [{ label: "Extract", detail: "source PostgreSQL, 26 tables", mine: true }],
                    [{ label: "Transform", detail: "reshape into the target tables", mine: true }],
                    [{ label: "Amazon S3", detail: "encrypted Parquet, the restart point", mine: true }],
                    [{ label: "Load", detail: "PostgreSQL on Amazon RDS", mine: true }],
                    [
                        { label: "Row counts", mine: true },
                        { label: "Joins still match", mine: true },
                        { label: "Same query answers", mine: true },
                    ],
                ],
                caption: "The copy only counted once every check passed.",
            },
        ],
        highlights: [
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
            "A 650 GiB, 490M+ row database moved into AWS RDS, verified by row counts, joins and business queries.",
            "Encrypted the whole way, with a silent gap in large S3 uploads found and closed.",
        ],
    },
    {
        slug: "self-learning-support-agent",
        title: "Self-Learning Support Agent (RAG)",
        name: "Self-Learning Support Agent",
        summary:
            "An AI support agent that answers order, shipping and returns tickets from live data, checks its own drafts before sending, and learns from the replies the team writes.",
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
        diagrams: [
            {
                title: "How a ticket is answered",
                rows: [
                    [{ label: "Helpdesk webhook", detail: "new customer message" }],
                    [{ label: "Eligibility", detail: "rules: who spoke last, channel, already answered" }],
                    [{ label: "Input screen", detail: "prompt-injection attempts go to a person" }],
                    [{ label: "Intent", detail: "what the latest message actually asks" }],
                    [{ label: "Planner", detail: "searches with tool calls, picks the lookups" }],
                    [
                        { label: "Knowledge search", detail: "pgvector: procedures, knowledge, past tickets, lessons" },
                        { label: "Live lookups", detail: "Shopify, warehouse, courier, fit check" },
                    ],
                    [{ label: "Writer", detail: "reply, internal note, tags" }],
                    [{ label: "Evaluator", detail: "pass, rewrite with a fix, or human review" }],
                    [{ label: "Output check", detail: "links, contact details, leaked text, length" }],
                    [
                        { label: "Send", detail: "reply and tags" },
                        { label: "Human hand-off", detail: "suggested reply as a note, team alerted" },
                    ],
                ],
                caption: "Searches and lookups run in parallel. A rewrite verdict sends the draft back to the writer with one specific fix.",
            },
            {
                title: "The learning loop",
                rows: [
                    [{ label: "Escalated draft", detail: "saved when a ticket goes to a person" }],
                    [{ label: "Team reply", detail: "what the person actually sent" }],
                    [{ label: "Compare", detail: "7 quality gates, personal data masked first" }],
                    [{ label: "Lesson", detail: "stored and embedded like any other knowledge" }],
                    [{ label: "Next similar ticket", detail: "the writer uses the lesson" }],
                ],
                caption: "A lesson is only stored if it passes all seven gates.",
            },
        ],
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
        slug: "dealer-360i",
        title: "Dealer-360i — Dealership ERP Platform",
        name: "Dealer-360i",
        summary: "A multi-tenant ERP for automotive dealerships, built as 16+ NestJS microservices. I built its GraphQL API and its payment service.",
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
        diagrams: [
            {
                rows: [
                    [
                        { label: "Marketing app", detail: "Next.js" },
                        { label: "Seller app", detail: "Next.js" },
                    ],
                    [{ label: "Apollo GraphQL gateway", detail: "JWT auth · subscriptions over Redis" }],
                    [{ label: "GraphQL API", mine: true }],
                    [
                        { label: "16+ NestJS services", detail: "inventory, bidding, contracts, leads and more" },
                        { label: "Payment service", detail: "Authorize.Net · webhooks · PDF invoices", mine: true },
                    ],
                    [
                        { label: "RabbitMQ", detail: "service-to-service, retries, dead letters" },
                        { label: "Redis pub/sub", detail: "live bids, Pusher as fallback" },
                    ],
                    [
                        { label: "PostgreSQL" },
                        { label: "Blob storage", detail: "Azure Blob or Huawei OBS, per tenant" },
                    ],
                ],
                caption: "Solid boxes are the parts I built; the rest is the wider platform.",
            },
        ],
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
        title: "SurgeryTrust — Healthcare Platform",
        name: "SurgeryTrust",
        summary: "Connects patients with verified surgeons for secure bookings, payments and real-time consultations.",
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
        diagrams: [
            {
                rows: [
                    [
                        { label: "Patients", detail: "browser" },
                        { label: "Surgeons", detail: "browser" },
                    ],
                    [{ label: "Next.js 15 app", detail: "NextAuth.js sessions · Tailwind · Shadcn UI" }],
                    [
                        { label: "MongoDB", detail: "via Prisma" },
                        { label: "Stripe", detail: "booking payments" },
                        { label: "Pusher", detail: "real-time consultations" },
                    ],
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
        results: [
            "Live in production at surgerytrust.com.",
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
    {
        platform: "Resume",
        label: "Resume",
        url: "/resume.pdf",
    },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
