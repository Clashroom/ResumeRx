import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Search, BookOpen, X } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { ResourceRow } from '@/components/base/ResourceRow';
import { EmptyState } from '@/components/base/EmptyState';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { CURATED_RESOURCES, RESOURCE_SKILLS } from '@/mock';

export const ResourcesPage: React.FC = () => {
  const { skill: routeSkill } = useParams<{ skill?: string }>();
  const navigate = useNavigate();
  const { resourcesPage } = SITE_CONTENT;

  const [query, setQuery] = useState('');
  const [skillOverride, setSkillOverride] = useState<{ route?: string; skill: string } | null>(null);
  const canonicalRouteSkill = useMemo(() => {
    if (!routeSkill) return 'All';
    const decoded = decodeURIComponent(routeSkill);
    const target = decoded.toLowerCase();
    return (
      RESOURCE_SKILLS.find((s) => {
        const lower = s.toLowerCase();
        return lower === target || target.includes(lower) || lower.includes(target);
      }) ?? 'All'
    );
  }, [routeSkill]);

  const selectedSkill =
    skillOverride && skillOverride.route === routeSkill
      ? skillOverride.skill
      : canonicalRouteSkill;
  const [formatFilter, setFormatFilter] = useState<'all' | 'doc' | 'video' | 'course' | 'practice'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURATED_RESOURCES.filter((res) => {
      if (selectedSkill !== 'All') {
        const target = selectedSkill.toLowerCase();
        const itemSkill = res.skill.toLowerCase();
        if (itemSkill !== target && !target.includes(itemSkill) && !itemSkill.includes(target)) {
          return false;
        }
      }
      if (formatFilter !== 'all' && res.format !== formatFilter) return false;
      if (levelFilter !== 'all' && res.level !== levelFilter) return false;
      if (q) {
        const hay = `${res.title} ${res.skill} ${res.provider || ''} ${res.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedSkill, formatFilter, levelFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const item of filtered) {
      const list = map.get(item.skill) || [];
      list.push(item);
      map.set(item.skill, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const resetFilters = () => {
    setQuery('');
    setSkillOverride({ route: routeSkill, skill: 'All' });
    setFormatFilter('all');
    setLevelFilter('all');
    if (routeSkill) navigate(ROUTES.RESOURCES);
  };

  return (
    <Shell>
      <PageTransition className="swiss-container py-12 max-w-6xl space-y-10">
        <div className="pb-8 hairline-b">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink">
            {resourcesPage.title}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base mt-2 max-w-2xl">
            {resourcesPage.subtitle}
          </p>
        </div>

        {/* Search & Filters */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={resourcesPage.searchPlaceholder}
                aria-label="Search free learning resources"
                className="min-h-[44px] w-full pl-10 pr-12 py-2.5 rounded-xl border border-rule bg-paper text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-muted hover:text-ink absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center gap-3 md:justify-end">
              <select
                value={selectedSkill}
                onChange={(e) => setSkillOverride({ route: routeSkill, skill: e.target.value })}
                aria-label="Filter by skill"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-rule bg-paper text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="All">All Skills ({RESOURCE_SKILLS.length})</option>
                {RESOURCE_SKILLS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as typeof levelFilter)}
                aria-label="Filter by difficulty level"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-rule bg-paper text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <AnimatedTabs
              layoutId="resources-format-tabs"
              ariaLabel="Filter by resource format"
              activeTab={formatFilter}
              onChange={setFormatFilter}
              tabs={[
                { id: 'all', label: 'All Formats' },
                { id: 'doc', label: 'Documentation' },
                { id: 'course', label: 'Courses' },
                { id: 'video', label: 'Videos' },
                { id: 'practice', label: 'Practice Labs' },
              ]}
            />
            <p aria-live="polite" className="text-xs font-medium text-ink-muted tabular-nums">
              Showing {filtered.length} {filtered.length === 1 ? 'resource' : 'resources'}
            </p>
          </div>
        </div>

        {/* Grouped Results */}
        {grouped.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="w-5 h-5" aria-hidden="true" />}
            title={resourcesPage.emptyTitle}
            description={resourcesPage.emptySubtitle}
            actionLabel={resourcesPage.emptyAction}
            onAction={resetFilters}
          />
        ) : (
          <div className="space-y-10">
            {grouped.map(([skillName, items]) => (
              <section key={skillName} className="space-y-3">
                <div className="flex items-center justify-between pb-2 hairline-b">
                  <h2 className="text-lg font-bold font-display text-ink">{skillName}</h2>
                  <span className="text-xs text-muted tabular-nums">
                    {items.length} {items.length === 1 ? 'resource' : 'resources'}
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {items.map((res) => (
                    <ResourceRow key={res.id} resource={res} showSkillTag={false} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </PageTransition>
    </Shell>
  );
};
