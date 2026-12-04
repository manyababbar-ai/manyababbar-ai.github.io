import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioContent } from '../content';
import { AgentGraphCanvas } from '../components/AgentGraphCanvas';
import { usePageMeta } from '../hooks/usePageMeta';
import type { ThemeMode } from '../hooks/useTheme';

interface HomePageProps {
  theme: ThemeMode;
}

export function HomePage({ theme }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const { profile, homeStats, homeSectionCards, skills } = portfolioContent;

  usePageMeta({
    title: 'Manya Babbar — AI & ML Undergraduate Researcher',
    description: `Undergraduate researcher in computer vision, retrieval, and agentic AI. ${profile.currentGoal}`,
  });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 pb-8"
    >
      {/* Editorial Hero: Portrait right of text on desktop, above text on mobile */}
      <section aria-labelledby="hero-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 order-2 lg:order-1 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-ink-secondary mb-3">
                {profile.badge}
              </p>

              <h1
                id="hero-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.08] text-ink"
              >
                {profile.name}
              </h1>

              <p className="mt-4 text-lg sm:text-xl text-ink font-normal leading-snug max-w-[54ch] [text-wrap:balance]">
                {profile.positioning}.
              </p>

              <p className="mt-4 text-[15px] sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
                {profile.shortIntro}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {/* Primary CTA: ink background, crisp inverted text */}
              <Link
                to="/research"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E5E7EB] dark:text-[#0B0F17] dark:hover:bg-white px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                View research
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {/* Secondary buttons: outlined */}
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-line-strong bg-transparent px-4 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-line-strong bg-transparent px-4 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Framed Portrait Card: 4:5 ratio, 16px radius, 1px border, 8px card padding */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-start lg:justify-end">
            <div className="w-[230px] sm:w-[260px] lg:w-[276px] p-2 rounded-[20px] border border-line bg-surface">
              <img
                src={profile.portraitUrl}
                alt={profile.portraitAlt}
                width={276}
                height={345}
                loading="eager"
                decoding="async"
                className="block w-full aspect-[4/5] object-cover object-top rounded-[16px] border border-line"
              />
            </div>
          </div>
        </div>

        {/* Signature Element: Slate-Blue Animated Agent Graph */}
        <div className="mt-8">
          <AgentGraphCanvas theme={theme} />
        </div>
      </section>

      {/* Full-Width Key Stats Row: Accent serif numerals, 12px cards, border-only hover */}
      <section
        aria-label="Key quantitative highlights"
        className="mt-10 pt-10 border-t border-line"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {homeStats.map((stat) => (
            <Link
              key={stat.label}
              to={stat.to}
              className="group block rounded-[12px] border border-line bg-surface p-6 hover:border-accent transition-colors"
            >
              <p className="font-serif tabular-nums text-3xl sm:text-[2.25rem] font-medium text-accent tracking-tight leading-none">
                {stat.value}
              </p>
              <p className="mt-3 text-base font-medium text-ink">
                {stat.label}
              </p>
              <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                {stat.detail}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Primary Section Navigation Cards: Research, Projects, Ask */}
      <section
        aria-labelledby="explore-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
          <div>
            <h2
              id="explore-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-ink"
            >
              Research, Engineering &amp; Verification
            </h2>
            <p className="mt-2 text-[15px] text-ink-secondary max-w-[60ch]">
              Review published methodology, inspect production systems, or query my verified profile directly.
            </p>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap shrink-0"
          >
            View full experience timeline
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {homeSectionCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 hover:border-accent transition-colors"
            >
              <div>
                <p className="text-xs font-mono text-ink-secondary">{card.eyebrow}</p>
                <h3 className="mt-2.5 font-serif text-xl font-medium text-ink">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                  {card.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                {card.linkLabel}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Academic Background Section */}
      <section
        aria-labelledby="academic-bg-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <h2
          id="academic-bg-heading"
          className="font-serif text-2xl font-medium tracking-tight text-ink"
        >
          Academic Background
        </h2>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[12px] border border-line bg-surface p-6">
            <h3 className="text-xs font-mono text-ink-secondary uppercase tracking-wider">Degree &amp; Affiliation</h3>
            <p className="mt-2 text-sm sm:text-[15px] font-medium text-ink leading-relaxed">
              {profile.degreeAffiliation}
            </p>
          </div>
          <div className="rounded-[12px] border border-line bg-surface p-6">
            <h3 className="text-xs font-mono text-ink-secondary uppercase tracking-wider">Research Interests</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-ink leading-relaxed">
              {profile.researchInterests.join(' · ')}
            </p>
          </div>
          <div className="rounded-[12px] border border-line bg-surface p-6">
            <h3 className="text-xs font-mono text-ink-secondary uppercase tracking-wider">Spoken Languages</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-ink leading-relaxed">
              {profile.spokenLanguages.join(' · ')}
            </p>
          </div>
          <div className="rounded-[12px] border border-line bg-surface p-6">
            <h3 className="text-xs font-mono text-ink-secondary uppercase tracking-wider">Current Goal</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
              {profile.currentGoal}
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        aria-labelledby="tech-skills-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <h2
          id="tech-skills-heading"
          className="font-serif text-2xl font-medium tracking-tight text-ink"
        >
          Technical Skills
        </h2>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-[12px] border border-line bg-surface p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xs font-mono text-ink-secondary uppercase tracking-wider mb-3">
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
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
