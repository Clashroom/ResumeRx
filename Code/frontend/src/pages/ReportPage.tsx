import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  ChevronDown,
  ThumbsUp,
  ThumbsDown,
  Trash2,
  AlertTriangle,
  Sparkles,
  Network,
  MessageSquare,
  Check,
  BookOpen,
} from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { getScoreBandLabel } from '@/utils/scoreBand';
import { Chip } from '@/components/base/Chip';
import { ResourceRow } from '@/components/base/ResourceRow';
import { EvidenceBlock } from '@/components/base/EvidenceBlock';
import { Modal } from '@/components/base/Modal';
import { EmptyState } from '@/components/base/EmptyState';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api, USE_MOCK } from '@/api';
import { ReportExpiredPage } from '@/pages/SystemPages';
import type { FinalReport, SkillStatus } from '@/types/schema';
import { cn } from '@/utils/cn';

type GapFilter = 'all' | 'matched' | 'weak' | 'missing';
type GapSort = 'default' | 'importance' | 'status' | 'learnability';

function parseLearnabilityHours(val: string): number {
  const num = parseFloat(val);
  if (Number.isNaN(num)) return 9999;
  const lower = val.toLowerCase();
  if (lower.includes('week')) return num * 10;
  if (lower.includes('day')) return num * 2;
  return num;
}

export const ReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { report } = SITE_CONTENT;

  const [loadState, setLoadState] = useState<{
    id: string | null;
    data: FinalReport | null;
    error: string | null;
    expired?: boolean;
  }>({ id: null, data: null, error: null });
  const [filter, setFilter] = useState<GapFilter>('all');
  const [sortBy, setSortBy] = useState<GapSort>('default');
  const [expandedSkills, setExpandedSkills] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>('summary');
  const feedbackStorageKey = `resumerx_critique_votes_${reportId}`;
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>(() => {
    try {
      const saved = sessionStorage.getItem(feedbackStorageKey);
      return saved ? (JSON.parse(saved) as Record<string, 'up' | 'down'>) : {};
    } catch {
      return {};
    }
  });
  const [reloadKey, setReloadKey] = useState(0);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const loading = loadState.id !== reportId;
  const reportData = loadState.id === reportId ? loadState.data : null;
  const error = loadState.id === reportId ? loadState.error : null;

  useEffect(() => {
    try {
      if (Object.keys(feedback).length === 0) {
        sessionStorage.removeItem(feedbackStorageKey);
      } else {
        sessionStorage.setItem(feedbackStorageKey, JSON.stringify(feedback));
      }
    } catch {
      // Ignore storage errors
    }
  }, [feedback, feedbackStorageKey]);

  useEffect(() => {
    let active = true;
    api
      .getReport(reportId)
      .then((data) => {
        if (!active) return;
        setLoadState({ id: reportId, data, error: null });
        const firstGap = data.gap_report.skills.find((s) => s.status !== 'matched');
        const firstKey = firstGap?.id || firstGap?.skill;
        setExpandedSkills(firstKey ? { [firstKey]: true } : {});
      })
      .catch((err) => {
        if (!active) return;
        const status = (err as { status?: number })?.status;
        setLoadState({
          id: reportId,
          data: null,
          error: err instanceof Error ? err.message : 'Could not load report.',
          expired: status === 404 || status === 410,
        });
      });
    return () => {
      active = false;
    };
  }, [reportId, reloadKey]);

  useEffect(() => {
    if (!reportData) return;
    const sectionIds = ['summary', 'requirements', 'skill-gaps', 'suggestions', 'roadmap', 'unrecognised'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-12% 0px -55% 0px', threshold: 0.05 }
    );
    for (const secId of sectionIds) {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    }
    const handleScrollBottom = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('unrecognised');
      }
    };
    window.addEventListener('scroll', handleScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, [reportData]);

  useEffect(() => {
    if (hasDownloaded || !reportData || reportId === 'demo-report-01') return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [hasDownloaded, reportData, reportId]);

  const counts = useMemo(() => {
    const skills = reportData?.gap_report.skills || [];
    return {
      all: skills.length,
      matched: skills.filter((s) => s.status === 'matched').length,
      weak: skills.filter((s) => s.status === 'weak').length,
      missing: skills.filter((s) => s.status === 'missing').length,
    };
  }, [reportData]);

  const filteredSkills = useMemo(() => {
    const skills = reportData?.gap_report.skills || [];
    const subset = filter === 'all' ? [...skills] : skills.filter((s) => s.status === filter);
    if (sortBy === 'importance') {
      const rank = { essential: 0, preferred: 1 };
      subset.sort((a, b) => rank[a.importance] - rank[b.importance]);
    } else if (sortBy === 'status') {
      const rank: Record<SkillStatus, number> = { missing: 0, weak: 1, unrecognised: 2, matched: 3 };
      subset.sort((a, b) => rank[a.status] - rank[b.status]);
    } else if (sortBy === 'learnability') {
      subset.sort((a, b) => parseLearnabilityHours(a.learnability) - parseLearnabilityHours(b.learnability));
    }
    return subset;
  }, [reportData, filter, sortBy]);

  const handlePrintPdf = () => {
    setHasDownloaded(true);
    window.print();
  };

  const handleDelete = async () => {
    setDeleteError(null);
    setDeleting(true);
    try {
      const ok = await api.deleteReport(reportId);
      if (!ok) {
        setDeleteError('Could not delete report right now. Please try again.');
        return;
      }
      try {
        sessionStorage.removeItem(feedbackStorageKey);
        sessionStorage.removeItem(`resumerx_diff_votes_${reportId}`);
      } catch {
        // Ignore storage errors
      }
      setDeleteOpen(false);
      navigate(ROUTES.REPORT_EXPIRED);
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : 'Unable to delete report right now.'
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="New Analysis">
        <div
          role="status"
          aria-label="Loading diagnostic report"
          className="swiss-container py-14 max-w-6xl space-y-6 animate-pulse motion-reduce:animate-none"
        >
          <div className="h-44 rounded-2xl bg-surface border border-rule" />
          <div className="h-72 rounded-2xl bg-surface border border-rule" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-36 rounded-2xl bg-surface border border-rule" />
            <div className="h-36 rounded-2xl bg-surface border border-rule" />
          </div>
        </div>
      </Shell>
    );
  }

  if (loadState.expired) {
    return <ReportExpiredPage />;
  }

  if (error || !reportData) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="New Analysis">
        <div className="swiss-container py-16 max-w-xl">
          <EmptyState
            icon={<AlertTriangle className="w-5 h-5 text-warn" aria-hidden="true" />}
            title={error ? 'Could not load diagnostic report' : SITE_CONTENT.common.notFoundTitle}
            description={error || SITE_CONTENT.common.notFoundMessage}
            actionLabel={error ? 'Retry' : SITE_CONTENT.common.backToAnalyze}
            onAction={() => {
              if (error) {
                setLoadState({ id: null, data: null, error: null });
                setReloadKey((k) => k + 1);
              } else {
                navigate(ROUTES.ANALYZE);
              }
            }}
          />
        </div>
      </Shell>
    );
  }

  const bandLabel = getScoreBandLabel(reportData.gap_report.match_score);
  const verdictStatus: SkillStatus =
    reportData.gap_report.match_score >= 80
      ? 'matched'
      : reportData.gap_report.match_score >= 60
        ? 'weak'
        : 'missing';
  const gapSkills = reportData.gap_report.skills.filter(
    (s) => s.status === 'missing' || s.status === 'weak'
  );
  const missingGapCount = gapSkills.filter((s) => s.status === 'missing').length;
  const weakGapCount = gapSkills.filter((s) => s.status === 'weak').length;
  const estimatedGapHours = Math.round(
    gapSkills.reduce((sum, gap) => sum + parseLearnabilityHours(gap.learnability), 0)
  );
  const unrecognised = reportData.gap_report.unrecognised_skills || [];

  const statusChipKey = (status: SkillStatus) => status;
  const allFilteredExpanded =
    filteredSkills.length > 0 &&
    filteredSkills.every((s) => Boolean(expandedSkills[s.id || s.skill]));

  const toggleAllFiltered = () => {
    const nextState = !allFilteredExpanded;
    setExpandedSkills((prev) => {
      const copy = { ...prev };
      for (const s of filteredSkills) {
        copy[s.id || s.skill] = nextState;
      }
      return copy;
    });
  };

  return (
    <Shell minimalNav backTo={ROUTES.HOME} backLabel="Home" showNewAnalysis>
      <PageTransition className="swiss-container py-8 lg:py-10 max-w-6xl">
        {/* Discard-after-processing notice */}
        <div className="mb-6 p-3.5 rounded-xl border border-amber-200 bg-amber-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950 no-print">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-warn shrink-0" aria-hidden="true" />
            <span>
              <strong>Discard-after-processing active:</strong> Your report isn’t saved permanently. Download it as PDF before you leave.
              {USE_MOCK && ' (Demo mode sample data active.)'}
            </span>
          </div>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="min-h-[44px] px-3 -my-2 inline-flex items-center font-semibold text-ink underline hover:text-accent shrink-0 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Download PDF now
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sticky Left Navigation (first in DOM & visually at lg+ for natural Tab order) */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-6 space-y-5 no-print">
            <nav aria-label="Report sections" className="p-4 rounded-2xl border border-rule bg-paper space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted px-2.5 pb-2">
                Report Sections
              </p>
              {[
                { href: '#summary', label: '1. Summary & Score' },
                { href: '#requirements', label: '2. Skill Gap Breakdown' },
                { href: '#skill-gaps', label: '3. Priority Study Plan' },
                { href: '#suggestions', label: '4. Resume Critique' },
                { href: '#roadmap', label: '5. Learning Roadmap' },
                { href: '#unrecognised', label: '6. Unrecognised Skills' },
              ].map((item) => {
                const isCurrent = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={cn(
                      'min-h-[44px] flex items-center px-2.5 py-2 rounded-lg text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                      isCurrent
                        ? 'font-semibold text-accent bg-accent-soft/45'
                        : 'font-medium text-ink-muted hover:text-ink hover:bg-surface'
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="p-4 rounded-2xl border border-rule bg-surface/60 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Deep Dives
              </p>
              <Link
                to={ROUTES.TAILORED_RESUME(reportId)}
                className="min-h-[44px] flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Tailored Resume & Diff
                </span>
                <span>→</span>
              </Link>
              <Link
                to={ROUTES.INTERVIEW(reportId)}
                className="min-h-[44px] flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Interview Prep
                </span>
                <span>→</span>
              </Link>
              <Link
                to={ROUTES.SKILL_GRAPH(reportId)}
                className="min-h-[44px] flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="inline-flex items-center gap-2">
                  <Network className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Interactive Skill Graph
                </span>
                <span>→</span>
              </Link>
            </div>
          </aside>

          {/* Main Report Flow */}
          <div className="lg:col-span-9 print:col-span-12 space-y-10">
            {/* 1. Summary Band (10-second view) */}
            <section id="summary" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 hairline-b">
                <div className="flex items-center gap-5">
                  <ScoreGauge
                    score={reportData.gap_report.match_score}
                    size={92}
                    strokeWidth={8}
                    showText
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">
                        {reportData.score_after === reportData.gap_report.match_score &&
                        reportData.score_before < reportData.score_after
                          ? report.topBand.tailoredScoreLabel
                          : report.topBand.matchScoreLabel}
                      </span>
                      <Chip variant="status" status={verdictStatus} size="sm">
                        {reportData.verdict || bandLabel}
                      </Chip>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                      {reportData.role_title}
                    </h1>
                    <p className="text-sm text-ink-muted mt-1">
                      {reportData.company} · Baseline match:{' '}
                      <strong className="text-ink tabular-nums whitespace-nowrap">
                        {reportData.score_before}% → {reportData.score_after}% tailored
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
                  <ArrowFillButton
                    variant="primary"
                    size="md"
                    btnText={report.topBand.ctaTailoredResume.replace(/\s*→\s*$/, '')}
                    href={ROUTES.TAILORED_RESUME(reportId)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(ROUTES.TAILORED_RESUME(reportId));
                    }}
                  />
                  <Button variant="secondary" size="md" onClick={handlePrintPdf} className="inline-flex items-center gap-2">
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </Button>
                </div>
              </div>

              {(typeof reportData.gap_report.essential_match_score === 'number' ||
                typeof reportData.gap_report.preferred_match_score === 'number') && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6">
                  {typeof reportData.gap_report.essential_match_score === 'number' && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                        <span>{report.topBand.essentialSkillsBadge}</span>
                        <span className="tabular-nums">{reportData.gap_report.essential_match_score}%</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={report.topBand.essentialSkillsBadge}
                        aria-valuenow={reportData.gap_report.essential_match_score}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 rounded-full bg-surface overflow-hidden print:border print:border-ink/40"
                      >
                        <div
                          className="h-full rounded-full bg-ok print:[print-color-adjust:exact] print:[-webkit-print-color-adjust:exact]"
                          style={{ width: `${reportData.gap_report.essential_match_score}%` }}
                        />
                      </div>
                    </div>
                  )}
                  {typeof reportData.gap_report.preferred_match_score === 'number' && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                        <span>{report.topBand.preferredSkillsBadge}</span>
                        <span className="tabular-nums">{reportData.gap_report.preferred_match_score}%</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={report.topBand.preferredSkillsBadge}
                        aria-valuenow={reportData.gap_report.preferred_match_score}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 rounded-full bg-surface overflow-hidden print:border print:border-ink/40"
                      >
                        <div
                          className="h-full rounded-full bg-accent print:[print-color-adjust:exact] print:[-webkit-print-color-adjust:exact]"
                          style={{ width: `${reportData.gap_report.preferred_match_score}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted mt-5 pt-4 hairline-t">
                <span>
                  {reportData.confidence_note ||
                    'Scores weight must-have requirements above good-to-have skills based on verified resume evidence.'}
                </span>
                <Link
                  to={`${ROUTES.ABOUT}#rubric`}
                  className="no-print min-h-[44px] -my-2 inline-flex items-center font-semibold text-accent hover:underline shrink-0 rounded px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  How scoring works →
                </Link>
              </div>
            </section>

            {/* Mobile Quick Navigation & Deep Dives Strip (right below 10-sec Summary on <lg) */}
            <nav aria-label="Quick report navigation" className="lg:hidden flex flex-wrap gap-2 no-print">
              <Link
                to={ROUTES.TAILORED_RESUME(reportId)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rule bg-paper text-xs font-semibold text-ink hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Tailored Resume</span>
              </Link>
              <Link
                to={ROUTES.INTERVIEW(reportId)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rule bg-paper text-xs font-semibold text-ink hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <MessageSquare className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Interview Prep</span>
              </Link>
              <Link
                to={ROUTES.SKILL_GRAPH(reportId)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rule bg-paper text-xs font-semibold text-ink hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Network className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Skill Graph</span>
              </Link>
            </nav>

            {/* 2. Requirements Map & Expandable Evidence */}
            <section id="requirements" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper">
              <div className="flex flex-col gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold font-display text-ink">
                    {report.gapTable.sectionTitle}
                  </h2>
                  <p className="text-sm text-ink-muted mt-1">
                    {report.gapTable.sectionSubtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 no-print">
                  <AnimatedTabs
                    layoutId="report-gap-filter"
                    ariaLabel="Filter requirements by match status"
                    activeTab={filter}
                    onChange={setFilter}
                    tabs={[
                      { id: 'all', label: 'All', count: counts.all },
                      { id: 'matched', label: 'Matched', count: counts.matched },
                      { id: 'weak', label: 'Weak', count: counts.weak },
                      { id: 'missing', label: 'Missing', count: counts.missing },
                    ]}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      type="button"
                      onClick={toggleAllFiltered}
                    >
                      {allFilteredExpanded ? 'Collapse all' : 'Expand all'}
                    </Button>
                    <label htmlFor="requirements-sort" className="text-xs text-ink-muted">
                      Sort by
                    </label>
                    <select
                      id="requirements-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as GapSort)}
                      className="min-h-[44px] rounded-lg border border-rule bg-surface px-3 py-2 text-xs font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <option value="default">Default order</option>
                      <option value="importance">Importance (Must-have first)</option>
                      <option value="status">Status (Gaps first)</option>
                      <option value="learnability">Est. learnability (Fastest first)</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <p>
                    <strong className="text-ink">Est. learnability:</strong> approximate study time needed to reach interview-ready proficiency.
                  </p>
                  <p aria-live="polite" className={cn('tabular-nums font-medium', filter !== 'all' && 'no-print')}>
                    Showing {filteredSkills.length} {filteredSkills.length === 1 ? 'requirement' : 'requirements'}
                  </p>
                </div>
              </div>

              {filteredSkills.length === 0 ? (
                <div className="py-8 text-center border-y border-rule space-y-2 no-print">
                  <p className="text-sm font-semibold text-ink">
                    No requirements in this category
                  </p>
                  <p className="text-xs text-ink-muted">
                    Switch back to All to inspect all extracted requirements.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setFilter('all')}>
                    Show all requirements
                  </Button>
                </div>
              ) : (
                <div className={cn('divide-y divide-rule border-y border-rule', filter !== 'all' && 'no-print')}>
                  {filteredSkills.map((skill, idx) => {
                    const rowKey = skill.id || skill.skill;
                    const panelId = `evidence-panel-${idx}`;
                    const isOpen = Boolean(expandedSkills[rowKey]);
                    return (
                      <div key={rowKey} className="py-1 break-inside-avoid">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setExpandedSkills((prev) => ({
                              ...prev,
                              [rowKey]: !prev[rowKey],
                            }))
                          }
                          className="w-full py-3.5 px-2 flex flex-wrap items-center justify-between gap-3 text-left rounded-lg hover:bg-surface/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                            <span className="text-sm font-semibold text-ink">{skill.skill}</span>
                            <Chip variant="status" status={statusChipKey(skill.status)} size="sm" />
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface text-ink-muted border border-rule">
                              {skill.importance === 'essential' ? 'Must-have' : 'Good-to-have'}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted shrink-0">
                            <span>Est. {skill.learnability}</span>
                            <ChevronDown
                              className={cn(
                                'w-4 h-4 transition-transform duration-150 motion-reduce:transition-none',
                                isOpen && 'rotate-180 text-accent'
                              )}
                              aria-hidden="true"
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.16, ease: SWISS_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-4 px-2 pt-1">
                                <EvidenceBlock
                                  source="jd"
                                  label={report.gapTable.evidenceDrawer.jdEvidenceTitle}
                                  quote={skill.jd_evidence}
                                />
                                <EvidenceBlock
                                  source="resume"
                                  label={report.gapTable.evidenceDrawer.resumeEvidenceTitle}
                                  quote={skill.resume_evidence}
                                  emptyFallback={report.gapTable.evidenceDrawer.noResumeEvidence}
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        {!isOpen && (
                          <div className="hidden print:grid grid-cols-2 gap-3 pb-4 px-2 pt-1">
                            <EvidenceBlock
                              source="jd"
                              label={report.gapTable.evidenceDrawer.jdEvidenceTitle}
                              quote={skill.jd_evidence}
                            />
                            <EvidenceBlock
                              source="resume"
                              label={report.gapTable.evidenceDrawer.resumeEvidenceTitle}
                              quote={skill.resume_evidence}
                              emptyFallback={report.gapTable.evidenceDrawer.noResumeEvidence}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {filter !== 'all' && reportData.gap_report.skills.length > 0 && (
                <div className="hidden print:block divide-y divide-rule border-y border-rule">
                  {reportData.gap_report.skills.map((skill) => (
                    <div key={skill.id || skill.skill} className="py-2 break-inside-avoid space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink">{skill.skill}</span>
                          <Chip variant="status" status={statusChipKey(skill.status)} size="sm" />
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface text-ink-muted border border-rule">
                            {skill.importance === 'essential' ? 'Must-have' : 'Good-to-have'}
                          </span>
                        </div>
                        <span className="text-xs text-muted">Est. {skill.learnability}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pb-2 px-2">
                        <EvidenceBlock
                          source="jd"
                          label={report.gapTable.evidenceDrawer.jdEvidenceTitle}
                          quote={skill.jd_evidence}
                        />
                        <EvidenceBlock
                          source="resume"
                          label={report.gapTable.evidenceDrawer.resumeEvidenceTitle}
                          quote={skill.resume_evidence}
                          emptyFallback={report.gapTable.evidenceDrawer.noResumeEvidence}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 3. Priority Study Plan Summary */}
            <section id="skill-gaps" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold font-display text-ink">
                    Priority Study Plan
                  </h2>
                  <p className="text-sm text-ink-muted mt-1">
                    {gapSkills.length > 0
                      ? `${missingGapCount} missing and ${weakGapCount} weak skills — roughly ${estimatedGapHours} hours of focused study to close.`
                      : 'All extracted requirements are strongly evidenced in your resume.'}
                  </p>
                </div>
                {gapSkills.length > 0 && (
                  <a
                    href="#roadmap"
                    className="no-print min-h-[44px] px-2 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Open learning roadmap →
                  </a>
                )}
              </div>

              {gapSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {gapSkills.map((gap) => (
                    <a
                      key={gap.id || gap.skill}
                      href="#roadmap"
                      className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border border-rule bg-surface/60 hover:border-accent/50 text-xs font-semibold text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{gap.skill}</span>
                      <span className="text-ink-muted font-normal tabular-nums">({gap.learnability})</span>
                    </a>
                  ))}
                </div>
              )}
            </section>

            {/* 4. Resume Critique & Suggestions */}
            <section id="suggestions" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper space-y-6">
              <div>
                <h2 className="text-xl font-bold font-display text-ink">
                  {report.critique.sectionTitle}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  {report.critique.sectionSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                    <Check className="w-4 h-4 text-ok" aria-hidden="true" />
                    <span>{report.critique.strengthsHeading}</span>
                  </h3>
                  {reportData.critique.strengths.map((item, idx) => (
                    <div key={`${item.point}-${idx}`} className="p-4 rounded-xl border border-rule bg-surface/40 space-y-2 break-inside-avoid">
                      <p className="text-sm font-semibold text-ink">{item.point}</p>
                      {item.quote && (
                        <p className="text-xs text-ink-muted italic">“{item.quote}”</p>
                      )}
                      <p className="text-xs text-ink-muted">
                        <strong className="text-emerald-800">Why it works: </strong>
                        {item.suggestion}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-warn" aria-hidden="true" />
                    <span>{report.critique.weaknessesHeading}</span>
                  </h3>
                  {reportData.critique.weaknesses.map((item, idx) => {
                    const feedbackKey = `${item.point}-${idx}`;
                    const vote = feedback[feedbackKey];
                    return (
                      <div key={feedbackKey} className="p-4 rounded-xl border border-rule bg-paper space-y-2 break-inside-avoid">
                        <p className="text-sm font-semibold text-ink">{item.point}</p>
                        {item.quote && (
                          <p className="text-xs text-ink-muted italic">“{item.quote}”</p>
                        )}
                        <p className="text-xs text-ink leading-relaxed">
                          <span className="font-semibold text-accent">{report.critique.suggestionLabel}</span>
                          {item.suggestion}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
                          <span className="text-xs text-ink-muted">Helpful?</span>
                          <button
                            type="button"
                            aria-label={`Mark suggestion helpful: ${item.point}`}
                            aria-pressed={vote === 'up'}
                            onClick={() =>
                              setFeedback((f) => {
                                if (f[feedbackKey] === 'up') {
                                  const next = { ...f };
                                  delete next[feedbackKey];
                                  return next;
                                }
                                return { ...f, [feedbackKey]: 'up' };
                              })
                            }
                            className={cn(
                              'min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border text-xs cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                              vote === 'up'
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                                : 'border-rule text-ink-muted hover:text-ink'
                            )}
                          >
                            <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Mark suggestion not helpful: ${item.point}`}
                            aria-pressed={vote === 'down'}
                            onClick={() =>
                              setFeedback((f) => {
                                if (f[feedbackKey] === 'down') {
                                  const next = { ...f };
                                  delete next[feedbackKey];
                                  return next;
                                }
                                return { ...f, [feedbackKey]: 'down' };
                              })
                            }
                            className={cn(
                              'min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border text-xs cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                              vote === 'down'
                                ? 'bg-rose-50 border-rose-300 text-rose-700'
                                : 'border-rule text-ink-muted hover:text-ink'
                            )}
                          >
                            <ThumbsDown className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {vote && (
                            <span className="text-xs font-medium text-ink-muted ml-1">
                              Feedback noted
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 5. Learning Roadmap */}
            <section id="roadmap" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold font-display text-ink">
                    {report.learningRoadmap.sectionTitle}
                  </h2>
                  <p className="text-sm text-ink-muted mt-1">
                    {report.learningRoadmap.sectionSubtitle}
                  </p>
                </div>
                <Link
                  to={ROUTES.RESOURCES}
                  className="no-print min-h-[44px] inline-flex items-center px-2 text-xs font-semibold text-accent hover:underline shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Browse full library →
                </Link>
              </div>

              {reportData.resources.length > 0 ? (
                <div className="space-y-3">
                  {reportData.resources.map((res) => (
                    <ResourceRow key={res.id || res.title} resource={res} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<BookOpen className="w-5 h-5" aria-hidden="true" />}
                  title="No vetted resource available yet"
                  description="We only surface free, verified learning links. Check the public library for related fundamentals."
                  actionLabel="Open Resources Library"
                  onAction={() => navigate(ROUTES.RESOURCES)}
                />
              )}
            </section>

            {/* 6. Unrecognised Skills */}
            <section id="unrecognised" className="p-6 sm:p-8 rounded-2xl border border-rule bg-surface/50 space-y-3">
              <h2 className="text-lg font-bold font-display text-ink">
                Unrecognised Skills
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted">
                Terms found in your documents that are not yet in our skill taxonomy are listed plainly instead of guessed — you can compare them directly against the{' '}
                <a href="#requirements" className="font-semibold text-accent hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  Requirements Map
                </a>
                .
              </p>
              {unrecognised.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {unrecognised.map((term) => (
                    <Chip key={term} variant="status" status="unrecognised" size="sm">
                      {term}
                    </Chip>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted">All detected terms matched known skills in our taxonomy.</p>
              )}
            </section>

            {/* Report Management Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 hairline-t no-print">
              <ArrowFillButton
                variant="danger"
                size="sm"
                btnText={report.footer.deleteReportButton}
                circleIcon={Trash2}
                onClick={() => {
                  setDeleteError(null);
                  setDeleteOpen(true);
                }}
              />
            </div>
          </div>
        </div>
      </PageTransition>

      <Modal
        open={deleteOpen}
        onClose={() => {
          setDeleteError(null);
          setDeleteOpen(false);
        }}
        title={report.footer.deleteConfirmTitle}
        footer={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setDeleteError(null);
                setDeleteOpen(false);
              }}
            >
              {report.footer.deleteConfirmCancel}
            </Button>
            <ArrowFillButton
              variant="danger"
              size="sm"
              btnText={deleting ? 'Deleting...' : report.footer.deleteConfirmConfirm}
              circleIcon={Trash2}
              onClick={handleDelete}
              disabled={deleting}
            />
          </>
        }
      >
        <div className="space-y-3">
          <p>{report.footer.deleteConfirmDescription}</p>
          {deleteError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 text-xs font-medium text-rose-900"
            >
              {deleteError}
            </div>
          )}
        </div>
      </Modal>
    </Shell>
  );
};
