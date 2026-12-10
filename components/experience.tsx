import { portfolioData } from '@/lib/portfolio-data';
import Reveal from './reveal';
import SectionHeading from './section-heading';
import { Building2 } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Building AI agents, predictive models, and a foundation for teaching."
          description="My experience spans LLM-based agent development at GDP Labs, a manufacturing ML improvement project at PT Astra Honda Motor, and teaching and research roles at Fasilkom UI."
        />

        <div className="relative space-y-5">
          <div className="absolute left-4 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-primary via-border to-transparent md:block" />
          {portfolioData.experience.map((exp, index) => (
            <Reveal key={`${exp.role}-${exp.period}`} delay={index * 90}>
              <article className="relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary md:ml-12">
                <span className="absolute -left-[3.15rem] top-8 hidden h-4 w-4 rounded-full border-4 border-background bg-primary md:block" />
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-background p-2 text-primary">
                      {exp.logoUrl ? (
                        <img
                          src={exp.logoUrl}
                          alt={`${exp.organization} logo`}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <Building2 size={28} aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                      <p className="mt-1 text-base font-semibold text-primary">{exp.organization}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                  </div>
                  <p className="shrink-0 self-start whitespace-nowrap rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold text-muted-foreground">
                    {exp.period}
                  </p>
                </div>
                <ul className="mt-5 space-y-3">
                  {('courses' in exp ? exp.courses : exp.bullets).map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      {'courses' in exp ? (
                        <span className="shrink-0" aria-hidden="true">📖</span>
                      ) : (
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      )}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
