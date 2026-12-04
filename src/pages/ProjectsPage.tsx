import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { portfolioContent } from '../content';
import {
  filterProjects,
  PROJECT_FILTERS,
  type ProjectFilter,
} from '../utils/projectHelpers';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const prefersReducedMotion = useReducedMotion();

  usePageMeta({
    title: 'Projects — Manya Babbar',
    description:
      'Engineering and ML case studies: IntelliView Orchestrator, Lifeline Emergency Hospital Bed Allocation, Semantic Plagiarism Detector, YuvaHub Matching, Hazardous Asteroid Prediction System, and Hand Gesture-Controlled Snake Game.',
  });

  const visibleProjects = filterProjects(portfolioContent.projects, activeFilter);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 pb-8"
    >
      <header className="pb-8 border-b border-line">
        <p className="text-sm font-medium text-ink-secondary">Engineering Case Studies</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-ink">
          Projects
        </h1>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[64ch]">
          Six systems across agentic orchestration, dense retrieval, algorithmic dispatch, machine learning pipelines, and real-time computer vision. Select any project for the full technical case study.
        </p>

        {/* Functional Segmented Filter Controls */}
        <div
          role="group"
          aria-label="Filter projects by domain"
          className="mt-7 inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-subtle p-1"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-surface text-ink border border-line'
                    : 'text-ink-secondary hover:text-ink border border-transparent'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </header>

      <section aria-label="Project list" className="mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 sm:p-7 hover:border-accent transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-secondary">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.period}</span>
                </div>

                <h2 className="mt-2.5 font-serif text-2xl font-medium text-ink">
                  {project.title}
                </h2>

                <p className="mt-2.5 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  {project.tagline}
                </p>

                <p className="mt-4 font-serif tabular-nums text-[15px] font-medium text-accent">
                  {project.highlightMetric}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4">
                <p className="text-xs text-ink-secondary truncate">
                  {project.stack.slice(0, 4).join(' · ')}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent whitespace-nowrap shrink-0">
                  Case study
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
