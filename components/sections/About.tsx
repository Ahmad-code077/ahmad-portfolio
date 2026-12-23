import Image from 'next/image';
import { profile } from '@/lib/data';

const facts = [
    { label: 'Role', value: profile.role },
    { label: 'Focus', value: profile.focus },
    { label: 'Currently', value: profile.company },
    { label: 'Core stack', value: 'Node.js, Python, PostgreSQL, RabbitMQ' },
];

export const About: React.FC = () => (
    <section id="about" className="w-full pt-28 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
            <h2 className="max-w-4xl text-4xl md:text-6xl font-semibold">
                I build the AI pipelines and distributed backends behind products that have to stay
                fast under real traffic.
            </h2>

            <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-x-10 gap-y-12">
                <div className="md:col-span-4">
                    {profile.portrait ? (
                        <Image
                            src={profile.portrait}
                            alt={`Portrait of ${profile.name}`}
                            width={800}
                            height={1000}
                            className="w-full aspect-[4/5] object-cover"
                        />
                    ) : (
                        <div
                            className="placeholder-frame w-full aspect-[4/5] flex items-end p-4"
                            role="img"
                            aria-label="Portrait placeholder"
                        >
                            <p className="font-display text-sm text-soft">Portrait goes here</p>
                        </div>
                    )}
                </div>

                <div className="md:col-span-5 space-y-5">
                    <p>
                        I&apos;m {profile.name}, a software engineer focused on AI systems and
                        distributed systems. I&apos;ve shipped real-time chat, payments, and
                        healthcare platforms such as Xissed and SurgeryTrust.
                    </p>
                    <p>
                        At {profile.company} I build RAG pipelines and the infrastructure around
                        them: message queues, caching, and scheduled jobs on Hetzner and AWS. Before
                        that I built social platforms and booking flows, including the auth, schemas,
                        and queues that keep them running.
                    </p>
                    <p>
                        I care about systems that stay correct after the demo ends: clear schemas,
                        predictable queues, and code a teammate can still read six months later.
                    </p>
                </div>

                <dl className="md:col-span-3 space-y-5">
                    {facts.map((fact) => (
                        <div key={fact.label}>
                            <dt className="font-display text-sm text-soft">{fact.label}</dt>
                            <dd className="font-display font-medium">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    </section>
);
