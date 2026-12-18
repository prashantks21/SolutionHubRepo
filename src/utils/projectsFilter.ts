import type { ProjectItem, ProjectPhase } from '../types/site';

export type ProjectFilterKey =
  | 'all'
  | 'ongoing'
  | 'completed'
  | 'phase4-2021-2023'
  | 'phase4-2022-2024';

export interface ProjectCounts {
  all: number;
  ongoing: number;
  completed: number;
  phase2021_2023: number;
  phase2022_2024: number;
}

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectFilterKey,
  searchQuery = ''
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'ongoing'
          ? project.status === 'ongoing'
          : filter === 'completed'
            ? project.status === 'completed'
            : project.phase === (filter as ProjectPhase);

    if (!matchesFilter) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.code,
      project.title,
      project.phaseLabel,
      project.corridor ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getProjectCounts(projects: ProjectItem[]): ProjectCounts {
  let ongoing = 0;
  let completed = 0;
  let phase2021_2023 = 0;
  let phase2022_2024 = 0;

  for (const project of projects) {
    if (project.status === 'ongoing') {
      ongoing += 1;
    } else if (project.status === 'completed') {
      completed += 1;
    }
    if (project.phase === 'phase4-2021-2023') {
      phase2021_2023 += 1;
    } else if (project.phase === 'phase4-2022-2024') {
      phase2022_2024 += 1;
    }
  }

  return {
    all: projects.length,
    ongoing,
    completed,
    phase2021_2023,
    phase2022_2024,
  };
}
