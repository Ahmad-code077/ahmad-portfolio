import { categoryLabels, skillsByCategory } from '@/lib/data';

export const Skills: React.FC = () => (
    <section id="skills" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Skills</h2>

        <dl className="mt-8 space-y-7">
            {skillsByCategory().map(({ category, skills }) => (
                <div key={category} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <dt className="text-[17px]">{categoryLabels[category]}</dt>
                    <dd className="text-[17px] leading-relaxed text-soft">
                        {skills.map((skill) => skill.name).join(', ')}
                    </dd>
                </div>
            ))}
        </dl>
    </section>
);
