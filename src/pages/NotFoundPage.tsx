import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Manya Babbar',
    description: 'The requested page does not exist on Manya Babbar’s portfolio.',
  });

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[54ch]">
        The page you requested does not exist or may have moved. Use the links below to inspect Manya Babbar’s research, engineering projects, or experience.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E5E7EB] dark:text-[#0B0F17] dark:hover:bg-white px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link
          to="/research"
          className="inline-flex items-center rounded-md border border-line-strong bg-transparent px-4 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
        >
          Research
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center rounded-md border border-line-strong bg-transparent px-4 py-2.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
