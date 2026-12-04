import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { portfolioContent } from '../content';
import { getProjectBySlug } from '../utils/projectHelpers';
import { usePageMeta } from '../hooks/usePageMeta';

export function ExperiencePage() {
  const prefersReducedMotion = useReducedMotion();
  const { experience, leadershipAndAwards, certifications, skills, profile } =
    portfolioContent;

  usePageMeta({
    title: 'Experience, Leadership & Awards — Manya Babbar',
    description:
      'Chronological experience of Manya Babbar: Uptoskills Team Lead (110+ interns), ECSOC’26 Top 500 contributor, MSTAF-2D Research Team co-author and presenter, Appen AI Trainer & Evaluator, certifications, and awards.',
  });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl px-5 sm:px-8 pt-12 sm:pt-16 pb-8"
    >
      <header className="pb-8 border-b border-line">
        <p className="text-sm font-medium text-ink-secondary">Chronology &amp; Credentials</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-ink">
          Experience
        </h1>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[64ch]">
          Engineering leadership, open-source retrieval systems, medical imaging research, and human LLM evaluation alongside academic recognition and technical certifications.
        </p>
      </header>

      {/* Vertical Chronological Timeline */}
      <section aria-labelledby="timeline-heading" className="mt-12">
        <h2
          id="timeline-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Roles &amp; Contributions
        </h2>

        <ol className="mt-8 relative space-y-10 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-line">
          {experience.map((item) => (
            <li key={item.id} className="relative pl-8 sm:pl-10">
              {/* Quiet geometric timeline node */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-paper"
              />

              <div className="rounded-[12px] border border-line bg-surface p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink">
                    {item.organization}
                  </h3>
                  <span className="font-mono text-xs text-ink-secondary tabular-nums shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1 text-sm sm:text-[15px] font-medium text-ink">
                  {item.role}
                </p>

                {item.progression && (
                  <p className="mt-1.5 text-xs font-mono text-ink-secondary">
                    {item.progression}
                  </p>
                )}

                <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] text-ink-secondary leading-relaxed max-w-[65ch]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-ink-secondary shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs font-mono text-ink-secondary">
                    {item.stack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {item.actionLink && (
                      <Link
                        to={item.actionLink.to}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap"
                      >
                        {item.actionLink.label}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    )}

                    {item.relatedProjectSlugs &&
                      item.relatedProjectSlugs.map((slug) => {
                        const proj = getProjectBySlug(slug);
                        if (!proj) return null;
                        return (
                          <Link
                            key={slug}
                            to={`/projects/${slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap"
                          >
                            {proj.title}
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        );
                      })}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Leadership and Awards */}
      <section
        aria-labelledby="leadership-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <h2
          id="leadership-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Leadership &amp; Awards
        </h2>

        <ul className="mt-6 divide-y divide-line rounded-[12px] border border-line bg-surface">
          {leadershipAndAwards.map((award) => (
            <li
              key={award.title}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
            >
              <div>
                <p className="text-sm sm:text-[15px] font-medium text-ink">
                  {award.title}
                </p>
                <p className="text-sm text-ink-secondary">{award.context}</p>
              </div>
              {award.period && (
                <span className="font-mono text-xs text-ink-secondary tabular-nums shrink-0">
                  {award.period}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Education & Certifications */}
      <section
        aria-labelledby="certifications-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <h2
          id="certifications-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Education &amp; Certifications
        </h2>

        <div className="mt-6 rounded-[12px] border border-line bg-surface p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h3 className="font-serif text-lg font-medium text-ink">
              B.E. (Honours) in Computer Science &amp; Engineering (Specialization in AI &amp; ML)
            </h3>
            <span className="font-mono text-xs text-ink-secondary">
              Expected May 2029
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-secondary">
            Chandigarh University, Punjab · In association with IBM · CGPA: {profile.cgpa}
          </p>
          <p className="mt-2 text-xs text-ink-secondary leading-relaxed">
            Relevant Coursework: {profile.relevantCoursework}
          </p>
        </div>

        <ul className="mt-6 divide-y divide-line rounded-[12px] border border-line bg-surface">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
            >
              <div>
                <p className="text-sm font-medium text-ink">{cert.name}</p>
                <p className="text-xs text-ink-secondary">{cert.issuer}</p>
              </div>
              {cert.detail && (
                <span className="font-mono text-xs font-medium text-accent tabular-nums shrink-0">
                  {cert.detail}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Skills Grouped Chips */}
      <section
        aria-labelledby="skills-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <h2 id="skills-heading" className="font-serif text-2xl font-medium text-ink">
          Technical Skills
        </h2>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-[12px] border border-line bg-surface p-5"
            >
              <h3 className="font-sans text-xs font-medium text-ink-secondary mb-3">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-secondary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
