import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../utils/projectHelpers';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotion();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project ? `${project.title} — Manya Babbar` : 'Project Not Found — Manya Babbar',
    description: project
      ? `${project.title}: ${project.tagline}`
      : 'The requested project case study could not be found.',
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const hasRepoUrl = Boolean(project.repoUrl && project.repoUrl.trim().length > 0);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl px-5 sm:px-8 pt-10 sm:pt-14 pb-8"
    >
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      {/* Case Study Header */}
      <header className="mt-6 pb-8 border-b border-line">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-secondary">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.period}</span>
        </div>

        <h1 className="mt-2.5 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-ink">
          {project.title}
        </h1>

        <p className="mt-3 text-lg text-ink-secondary leading-snug max-w-[62ch]">
          {project.tagline}
        </p>

        <p className="mt-5 font-serif tabular-nums text-lg font-medium text-accent">
          {project.highlightMetric}
        </p>
      </header>

      {/* Case Study Sections: Problem, Role, Approach, Result, Stack, Links */}
      <div className="mt-10 space-y-10">
        <section aria-labelledby="cs-problem">
          <h2 id="cs-problem" className="font-serif text-2xl font-medium text-ink">
            Problem
          </h2>
          <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
            {project.problem}
          </p>
        </section>

        <section aria-labelledby="cs-role">
          <h2 id="cs-role" className="font-serif text-2xl font-medium text-ink">
            Role
          </h2>
          <p className="mt-3 text-[15.5px] text-ink leading-relaxed max-w-[68ch]">
            {project.role} ({project.period})
          </p>
        </section>

        <section aria-labelledby="cs-approach">
          <h2 id="cs-approach" className="font-serif text-2xl font-medium text-ink">
            Approach
          </h2>
          <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[68ch]">
            {project.approach}
          </p>
        </section>

        <section aria-labelledby="cs-result">
          <h2 id="cs-result" className="font-serif text-2xl font-medium text-ink">
            Result
          </h2>
          <div className="mt-3 rounded-[12px] border border-line bg-surface p-5 sm:p-6">
            <p className="text-[15.5px] text-ink leading-relaxed max-w-[66ch]">
              {project.result}
            </p>
          </div>
        </section>

        <section aria-labelledby="cs-stack">
          <h2 id="cs-stack" className="font-serif text-2xl font-medium text-ink">
            Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-mono text-ink-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cs-links">
          <h2 id="cs-links" className="font-serif text-2xl font-medium text-ink">
            Links
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {/* Optional "View repository" button — hidden until repoUrl is filled in content.ts */}
            {hasRepoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E5E7EB] dark:text-[#0B0F17] dark:hover:bg-white px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap"
              >
                View repository
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {project.links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-transparent px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-transparent px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                >
                  {link.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )
            )}
          </div>
        </section>
      </div>

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Adjacent case studies"
        className="mt-14 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div>
          {previous && (
            <Link
              to={`/projects/${previous.slug}`}
              className="group block rounded-[12px] border border-line bg-surface p-4 hover:border-accent transition-colors"
            >
              <span className="text-xs text-ink-secondary">Previous case study</span>
              <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-base font-medium text-ink">
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {previous.title}
              </p>
            </Link>
          )}
        </div>
        <div className="sm:text-right">
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="group block rounded-[12px] border border-line bg-surface p-4 hover:border-accent transition-colors"
            >
              <span className="text-xs text-ink-secondary">Next case study</span>
              <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-base font-medium text-ink sm:justify-end">
                {next.title}
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              </p>
            </Link>
          )}
        </div>
      </nav>
    </motion.article>
  );
}
