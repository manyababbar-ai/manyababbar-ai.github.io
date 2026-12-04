import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { portfolioContent } from '../content';
import { MstafSchematic } from '../components/MstafSchematic';
import { TechnicalDeepDive } from '../components/TechnicalDeepDive';
import { usePageMeta } from '../hooks/usePageMeta';

export function ResearchPage() {
  const prefersReducedMotion = useReducedMotion();
  const { research, patent } = portfolioContent;

  usePageMeta({
    title: 'Research & Patent — Manya Babbar',
    description:
      'MSTAF-2D: Hybrid CNN-Vision Transformer with Anatomical Attention Fusion for early Alzheimer’s detection (93.59% accuracy, ICDAM-2026 Best Paper Award, Springer) and published Indian patent.',
  });

  const hasPaperUrl = Boolean(research.paperUrl && research.paperUrl.trim().length > 0);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl px-5 sm:px-8 pt-12 sm:pt-16 pb-8"
    >
      {/* Page Header */}
      <header className="pb-8 border-b border-line">
        <p className="text-sm font-medium text-ink-secondary">
          {research.award} · {research.venue}
        </p>
        <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-ink">
          {research.title}
        </h1>
        <p className="mt-3 text-lg sm:text-xl text-ink-secondary leading-snug max-w-[60ch]">
          {research.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-secondary">
          <span>{research.period}</span>
          <span aria-hidden="true">·</span>
          <span>{research.authorship}</span>
          <span aria-hidden="true">·</span>
          <span>{research.publicationStatus}</span>
        </div>

        {/* Optional "Read paper" button — hidden until paperUrl is populated in content.ts */}
        {hasPaperUrl && (
          <div className="mt-6">
            <a
              href={research.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E5E7EB] dark:text-[#0B0F17] dark:hover:bg-white px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Read paper
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      {/* Section 1: Problem */}
      <section aria-labelledby="problem-heading" className="mt-10">
        <h2
          id="problem-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Problem
        </h2>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
          {research.problem}
        </p>
      </section>

      {/* Section 2: Approach & Architecture Schematic */}
      <section aria-labelledby="approach-heading" className="mt-12">
        <h2
          id="approach-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Approach
        </h2>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
          {research.approach}
        </p>

        <div className="mt-7">
          <MstafSchematic />
        </div>
      </section>

      {/* Section 3: Results & Quantitative Table */}
      <section aria-labelledby="results-heading" className="mt-12">
        <h2
          id="results-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          Results
        </h2>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
          {research.resultsSummary}
        </p>

        <div className="mt-6 overflow-x-auto rounded-[12px] border border-line bg-surface">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle/60">
                <th scope="col" className="py-3.5 px-5 font-medium text-ink">
                  Evaluation Metric
                </th>
                <th scope="col" className="py-3.5 px-5 font-medium text-ink">
                  Reported Result
                </th>
                <th scope="col" className="py-3.5 px-5 font-medium text-ink">
                  Protocol Context
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {research.resultsTable.map((row) => (
                <tr key={row.metric}>
                  <th scope="row" className="py-3.5 px-5 font-medium text-ink">
                    {row.metric}
                  </th>
                  <td className="py-3.5 px-5 font-serif tabular-nums text-base font-medium text-accent whitespace-nowrap">
                    {row.value}
                  </td>
                  <td className="py-3.5 px-5 text-ink-secondary">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: My Contribution */}
      <section aria-labelledby="contribution-heading" className="mt-12">
        <h2
          id="contribution-heading"
          className="font-serif text-2xl font-medium text-ink"
        >
          My contribution
        </h2>
        <ul className="mt-4 space-y-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
          {research.myContribution.map((item, idx) => (
            <li key={item} className="flex items-start gap-3">
              <span className="font-mono text-xs text-accent mt-1.5 shrink-0 tabular-nums">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 5: Technical Deep-Dive (KaTeX Accordions) */}
      <TechnicalDeepDive
        note={research.technicalDeepDiveNote}
        sections={research.technicalDeepDive}
      />

      {/* Section 6: Plain-English Summary */}
      <section
        aria-labelledby="plain-english-heading"
        className="mt-12 rounded-[12px] border border-line bg-surface p-6 sm:p-7"
      >
        <h2
          id="plain-english-heading"
          className="font-serif text-xl font-medium text-ink"
        >
          Plain-English summary
        </h2>
        <p className="mt-3 text-[15px] text-ink-secondary leading-relaxed max-w-[66ch]">
          {research.plainEnglishSummary}
        </p>
      </section>

      {/* Patent Card */}
      <section
        aria-labelledby="patent-heading"
        className="mt-16 pt-12 border-t border-line"
      >
        <p className="text-xs font-mono text-ink-secondary">Published Indian Patent</p>
        <h2
          id="patent-heading"
          className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ink"
        >
          Intellectual Property
        </h2>

        <div className="mt-6 rounded-[12px] border border-line bg-surface p-6 sm:p-8">
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
            {patent.title}
          </h3>
          <p className="mt-2 text-sm text-ink-secondary">
            {patent.role} · {patent.institution}
          </p>

          <dl className="mt-6 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <dt className="text-ink-secondary">Application Number</dt>
              <dd className="mt-0.5 font-mono tabular-nums text-ink">
                {patent.applicationNumber}
              </dd>
            </div>
            <div>
              <dt className="text-ink-secondary">Current Status</dt>
              <dd className="mt-0.5 font-medium text-ink">{patent.status}</dd>
            </div>
            <div>
              <dt className="text-ink-secondary">Filing Date</dt>
              <dd className="mt-0.5 text-ink">{patent.filedDate}</dd>
            </div>
            <div>
              <dt className="text-ink-secondary">Publication Date</dt>
              <dd className="mt-0.5 text-ink">{patent.publishedDate}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Contextual Next Step */}
      <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
        >
          Explore engineering case studies
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/ask"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
        >
          Ask a question about this paper
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
