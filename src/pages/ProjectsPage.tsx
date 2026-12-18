import { useMemo, useState } from 'react';
import { CheckCircle2, Clock3, Search } from 'lucide-react';
import { AssociatedWithStrip, PartnerMark } from '../components/PartnerLogos';
import type { ProjectItem } from '../types/site';
import {
  type ProjectFilterKey,
  filterProjects,
  getProjectCounts,
} from '../utils/projectsFilter';

interface ProjectsPageProps {
  projects: ProjectItem[];
}

export function ProjectsPage({ projects }: ProjectsPageProps) {
  const [filter, setFilter] = useState<ProjectFilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => getProjectCounts(projects), [projects]);
  const filtered = useMemo(
    () => filterProjects(projects, filter, searchQuery),
    [projects, filter, searchQuery]
  );

  const ongoingList = filtered.filter((p) => p.status === 'ongoing');
  const phase2021List = filtered.filter((p) => p.phase === 'phase4-2021-2023');
  const phase2022List = filtered.filter((p) => p.phase === 'phase4-2022-2024');

  const filterTabs: Array<{ key: ProjectFilterKey; label: string; count: number }> = [
    { key: 'all', label: 'All Projects', count: counts.all },
    { key: 'ongoing', label: 'Ongoing', count: counts.ongoing },
    { key: 'completed', label: 'Completed', count: counts.completed },
    { key: 'phase4-2021-2023', label: 'Phase 4 (2021–23)', count: counts.phase2021_2023 },
    { key: 'phase4-2022-2024', label: 'Phase 4 (2022–24)', count: counts.phase2022_2024 },
  ];

  return (
    <div>
      <section className="bg-[#0B1F4B] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Projects Portfolio
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Current Work &amp; Completed Projects
          </h1>
          <div className="mt-3 h-1 w-16 bg-[#F26A1B]" />
          <p className="mt-4 max-w-2xl text-base text-slate-200">
            Active highway engineering corridors and completed NRO Phase 4 retail outlet and road
            infrastructure engagements across multiple states.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Bar & Search */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-1.5"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B1F4B] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`tabular-nums ${
                        active ? 'text-[#F26A1B]' : 'text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="project-search" className="sr-only">
                Search projects by code or location
              </label>
              <input
                id="project-search"
                type="search"
                placeholder="Search code or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#F26A1B] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0B1F4B]">
                No matching projects found
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Adjust your phase filter or clear the search query to view all projects.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-[#F26A1B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D9570D]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-10">
              {/* Ongoing Section */}
              {ongoingList.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F4B] text-[#F26A1B]">
                        <Clock3 className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-extrabold text-[#0B1F4B]">
                          Current Work (Ongoing)
                        </h2>
                        <p className="text-xs text-slate-500">
                          Active highway engineering &amp; coordination assignments
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-xs font-bold text-[#F26A1B] uppercase tabular-nums">
                      {ongoingList.length} Active Project{ongoingList.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {ongoingList.map((project) => (
                      <div
                        key={project.id}
                        className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-display font-bold text-[#F26A1B] tabular-nums">
                            {project.code}
                          </span>
                          <span className="font-medium text-slate-500">Ongoing</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-[#0B1F4B]">
                          {project.title}
                        </h3>
                        {project.corridor && (
                          <p className="mt-1 text-xs text-slate-600">{project.corridor}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Completed Section with Jio-bp decorative accent */}
              {(phase2021List.length > 0 || phase2022List.length > 0) && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="font-display text-xl font-extrabold text-[#0B1F4B]">
                        Completed Projects (Past Experience)
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        NRO Phase 4 sites delivered across 2021–2023 and 2022–2024
                      </p>
                    </div>
                    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-[#F5F7FA] px-4 py-2">
                      <PartnerMark id="jiobp" size="sm" />
                    </div>
                  </div>

                  <div
                    className={`mt-6 grid gap-8 ${
                      phase2021List.length > 0 && phase2022List.length > 0
                        ? 'lg:grid-cols-2'
                        : 'lg:grid-cols-1'
                    }`}
                  >
                    {phase2021List.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                            NRO Phase 4: 2021 to 2023
                          </h3>
                          <span className="text-xs font-semibold text-slate-500 tabular-nums">
                            {phase2021List.length} sites
                          </span>
                        </div>
                        <div className="mt-2 h-0.5 w-12 bg-[#F26A1B]" />

                        <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F5F7FA]">
                          {phase2021List.map((project) => (
                            <li
                              key={project.id}
                              className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                            >
                              <span className="flex items-center gap-2.5">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F26A1B]" />
                                <span className="font-display font-bold text-[#0B1F4B] tabular-nums">
                                  {project.code}
                                </span>
                              </span>
                              <span className="text-right font-medium text-slate-700">
                                {project.title}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {phase2022List.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                            NRO Phase 4: 2022 to 2024
                          </h3>
                          <span className="text-xs font-semibold text-slate-500 tabular-nums">
                            {phase2022List.length} sites
                          </span>
                        </div>
                        <div className="mt-2 h-0.5 w-12 bg-[#F26A1B]" />

                        <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F5F7FA]">
                          {phase2022List.map((project) => (
                            <li
                              key={project.id}
                              className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                            >
                              <span className="flex items-center gap-2.5">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F26A1B]" />
                                <span className="font-display font-bold text-[#0B1F4B] tabular-nums">
                                  {project.code}
                                </span>
                              </span>
                              <span className="text-right font-medium text-slate-700">
                                {project.title}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <AssociatedWithStrip variant="surface" heading="Associated With" />
    </div>
  );
}
