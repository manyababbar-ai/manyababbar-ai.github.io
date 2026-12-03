import {
  portfolioContent,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../content.ts';

export type ProjectFilter = 'All' | ProjectCategory;

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  'All',
  'Agentic & Retrieval',
  'Systems & ML',
  'Computer Vision',
];

export function filterProjects(
  projects: readonly ProjectCaseStudy[],
  category: ProjectFilter
): ProjectCaseStudy[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  if (!slug) {
    return undefined;
  }
  return portfolioContent.projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const projects = portfolioContent.projects;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
