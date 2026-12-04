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
import { api } from '@/api';
import type { FinalReport, SkillStatus } from '@/types/schema';
import { cn } from '@/utils/cn';

type GapFilter = 'all' | 'matched' | 'weak' | 'missing';

export const ReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { report } = SITE_CONTENT;

  const [loadState, setLoadState] = useState<{
    id: string | null;
    data: FinalReport | null;
    error: string | null;
  }>({ id: null, data: null, error: null });
  const [filter, setFilter] = useState<GapFilter>('all');
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const loading = loadState.id !== reportId;
  const reportData = loadState.id === reportId ? loadState.data : null;
  const error = loadState.id === reportId ? loadState.error : null;

  useEffect(() => {
    let active = true;
    api
      .getReport(reportId)
      .then((data) => {
        if (!active) return;
        setLoadState({ id: reportId, data, error: null });
        const firstGap = data.gap_report.skills.find((s) => s.status !== 'matched');
        setExpandedSkillId(firstGap?.id || firstGap?.skill || null);
      })
      .catch((err) => {
        if (!active) return;
        setLoadState({
          id: reportId,
          data: null,
          error: err instanceof Error ? err.message : 'Could not load report.',
        });
      });
    return () => {
      active = false;
    };
  }, [reportId]);

  useEffect(() => {
    if (hasDownloaded || !reportData) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [hasDownloaded, reportData]);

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
    if (filter === 'all') return skills;
    return skills.filter((s) => s.status === filter);
  }, [reportData, filter]);

  const handlePrintPdf = () => {
    setHasDownloaded(true);
    window.print();
  };

  const handleDelete = async () => {
    setDeleting(true);
    await api.deleteReport(reportId);
    setDeleting(false);
    setDeleteOpen(false);
    navigate(ROUTES.REPORT_EXPIRED);
  };

  if (loading) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="New Analysis">
        <div className="swiss-container py-14 max-w-6xl space-y-6">
          <div className="h-40 rounded-2xl bg-surface" />
          <div className="h-72 rounded-2xl bg-surface" />
        </div>
      </Shell>
    );
  }

  if (error || !reportData) {
    return (
      <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="New Analysis">
        <div className="swiss-container py-16 max-w-xl">
          <EmptyState
            icon={<AlertTriangle className="w-5 h-5 text-warn" aria-hidden="true" />}
            title={SITE_CONTENT.common.notFoundTitle}
            description={error || SITE_CONTENT.common.notFoundMessage}
            actionLabel={SITE_CONTENT.common.backToAnalyze}
            onAction={() => navigate(ROUTES.ANALYZE)}
          />
        </div>
      </Shell>
    );
  }

  const bandLabel = getScoreBandLabel(reportData.gap_report.match_score);
  const gapSkills = reportData.gap_report.skills.filter(
    (s) => s.status === 'missing' || s.status === 'weak'
  );
  const unrecognised = reportData.gap_report.unrecognised_skills || [];

  const statusChipKey = (status: SkillStatus) => status;

  return (
    <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="Analyze Another" showNewAnalysis>
      <PageTransition className="swiss-container py-8 lg:py-10 max-w-6xl">
        {/* Discard-after-processing notice */}
        <div className="mb-6 p-3.5 rounded-xl border border-amber-200 bg-amber-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950 no-print">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-warn shrink-0" aria-hidden="true" />
            <span>
              <strong>Discard-after-processing active:</strong> Your report isn’t saved permanently. Download it as PDF before you leave.
            </span>
          </div>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="font-semibold text-ink underline hover:text-accent shrink-0 cursor-pointer text-left sm:text-right"
          >
            Download PDF now
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Side Navigation (Guide §8.4) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-6 space-y-5 no-print">
            <nav aria-label="Report sections" className="p-4 rounded-2xl border border-rule bg-paper space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted px-2.5 pb-2">
                Report Sections
              </p>
              {[
                { href: '#summary', label: '1. Summary & Score' },
                { href: '#requirements', label: '2. Requirements Map' },
                { href: '#skill-gaps', label: '3. Skill Gaps' },
                { href: '#suggestions', label: '4. Critique & Suggestions' },
                { href: '#roadmap', label: '5. Learning Roadmap' },
                { href: '#unrecognised', label: '6. Unrecognised Skills' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-2.5 py-2 rounded-lg text-xs font-medium text-ink-muted hover:text-ink hover:bg-surface transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="p-4 rounded-2xl border border-rule bg-surface/60 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                Deep Dives
              </p>
              <Link
                to={ROUTES.TAILORED_RESUME(reportId)}
                className="flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Tailored Resume & Diff
                </span>
                <span>→</span>
              </Link>
              <Link
                to={ROUTES.INTERVIEW(reportId)}
                className="flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Interview Prep
                </span>
                <span>→</span>
              </Link>
              <Link
                to={ROUTES.SKILL_GRAPH(reportId)}
                className="flex items-center justify-between p-2.5 rounded-xl bg-paper border border-rule text-xs font-semibold text-ink hover:border-accent/50 transition-colors"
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
          <div className="lg:col-span-9 space-y-10">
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
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                        {report.topBand.matchScoreLabel}
                      </span>
                      <Chip variant="status" status="matched" size="sm">
                        {reportData.verdict || bandLabel}
                      </Chip>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                      {reportData.role_title}
                    </h1>
                    <p className="text-sm text-ink-muted mt-1">
                      {reportData.company} · Tailored potential:{' '}
                      <strong className="text-ink tabular-nums whitespace-nowrap">
                        {reportData.score_before}% → {reportData.score_after}%
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
                  <Button
                    variant="hero"
                    size="md"
                    onClick={() => navigate(ROUTES.TAILORED_RESUME(reportId))}
                  >
                    {report.topBand.ctaTailoredResume}
                  </Button>
                  <Button variant="secondary" size="md" onClick={handlePrintPdf}>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                    <span>{report.topBand.essentialSkillsBadge}</span>
                    <span className="tabular-nums">{reportData.gap_report.essential_match_score ?? 85}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full rounded-full bg-ok"
                      style={{ width: `${reportData.gap_report.essential_match_score ?? 85}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                    <span>{report.topBand.preferredSkillsBadge}</span>
                    <span className="tabular-nums">{reportData.gap_report.preferred_match_score ?? 75}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${reportData.gap_report.preferred_match_score ?? 75}%` }}
                    />
                  </div>
                </div>
              </div>

              {reportData.confidence_note && (
                <p className="text-xs text-ink-muted mt-5 pt-4 hairline-t">
                  {reportData.confidence_note}
                </p>
              )}
            </section>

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
                <div>
                  <AnimatedTabs
                    layoutId="report-gap-filter"
                    activeTab={filter}
                    onChange={setFilter}
                    tabs={[
                      { id: 'all', label: 'All', count: counts.all },
                      { id: 'matched', label: 'Matched', count: counts.matched },
                      { id: 'weak', label: 'Weak', count: counts.weak },
                      { id: 'missing', label: 'Missing', count: counts.missing },
                    ]}
                  />
                </div>
              </div>

              <div className="divide-y divide-rule border-y border-rule">
                {filteredSkills.map((skill) => {
                  const rowKey = skill.id || skill.skill;
                  const isOpen = expandedSkillId === rowKey;
                  return (
                    <div key={rowKey} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedSkillId(isOpen ? null : rowKey)}
                        className="w-full py-3.5 px-2 flex flex-wrap items-center justify-between gap-3 text-left rounded-lg hover:bg-surface/60 transition-colors cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                          <span className="text-sm font-semibold text-ink">{skill.skill}</span>
                          <Chip variant="status" status={statusChipKey(skill.status)} size="sm" />
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface text-ink-muted border border-rule">
                            {skill.importance === 'essential' ? 'Must-have' : 'Good-to-have'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted shrink-0">
                          <span>Est. {skill.learnability}</span>
                          <ChevronDown
                            className={cn(
                              'w-4 h-4 transition-transform duration-150',
                              isOpen && 'rotate-180 text-accent'
                            )}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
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
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Skill Gaps Priority Summary */}
            <section id="skill-gaps" className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper">
              <h2 className="text-xl font-bold font-display text-ink mb-2">
                Priority Skill Gaps
              </h2>
              <p className="text-sm text-ink-muted mb-5">
                Missing or under-evidenced skills ordered by requirement severity.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gapSkills.map((gap) => (
                  <div
                    key={gap.id || gap.skill}
                    className="p-4 rounded-xl border border-rule bg-surface/50 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-ink">{gap.skill}</span>
                      <Chip variant="status" status={gap.status} size="sm" />
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      <strong className="text-ink">Why it matters: </strong>
                      {gap.jd_evidence}
                    </p>
                    <p className="text-xs text-muted">
                      Importance: <span className="capitalize text-ink font-medium">{gap.importance}</span> · Est. learnability: {gap.learnability}
                    </p>
                  </div>
                ))}
              </div>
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
                  {reportData.critique.strengths.map((item) => (
                    <div key={item.point} className="p-4 rounded-xl border border-rule bg-surface/40 space-y-2">
                      <p className="text-sm font-semibold text-ink">{item.point}</p>
                      {item.quote && (
                        <p className="text-xs text-ink-muted italic">“{item.quote}”</p>
                      )}
                      <p className="text-xs text-ink-muted">{item.suggestion}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-warn" aria-hidden="true" />
                    <span>{report.critique.weaknessesHeading}</span>
                  </h3>
                  {reportData.critique.weaknesses.map((item) => {
                    const vote = feedback[item.point];
                    return (
                      <div key={item.point} className="p-4 rounded-xl border border-rule bg-paper space-y-2">
                        <p className="text-sm font-semibold text-ink">{item.point}</p>
                        {item.quote && (
                          <p className="text-xs text-ink-muted italic">“{item.quote}”</p>
                        )}
                        <p className="text-xs text-ink leading-relaxed">
                          <span className="font-semibold text-accent">{report.critique.suggestionLabel}</span>
                          {item.suggestion}
                        </p>
                        <div className="flex items-center gap-2 pt-1 no-print">
                          <span className="text-[11px] text-muted">Helpful?</span>
                          <button
                            type="button"
                            aria-label="Thumbs up suggestion"
                            onClick={() => setFeedback((f) => ({ ...f, [item.point]: 'up' }))}
                            className={cn(
                              'p-1.5 rounded-lg border text-xs cursor-pointer transition-colors',
                              vote === 'up'
                                ? 'bg-emerald-50 border-emerald-300 text-ok'
                                : 'border-rule text-muted hover:text-ink'
                            )}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label="Thumbs down suggestion"
                            onClick={() => setFeedback((f) => ({ ...f, [item.point]: 'down' }))}
                            className={cn(
                              'p-1.5 rounded-lg border text-xs cursor-pointer transition-colors',
                              vote === 'down'
                                ? 'bg-rose-50 border-rose-300 text-bad'
                                : 'border-rule text-muted hover:text-ink'
                            )}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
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
                  className="text-xs font-semibold text-accent hover:underline shrink-0"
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
                Terms found in your documents that are not yet in our skill taxonomy are listed plainly instead of guessed.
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
              <Button variant="secondary" size="sm" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="w-3.5 h-3.5 text-bad" aria-hidden="true" />
                <span>{report.footer.deleteReportButton}</span>
              </Button>
              <div className="flex items-center gap-3">
                <Button variant="primary" size="sm" onClick={handlePrintPdf}>
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title={report.footer.deleteConfirmTitle}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteOpen(false)}>
              {report.footer.deleteConfirmCancel}
            </Button>
            <Button variant="primary" size="sm" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : report.footer.deleteConfirmConfirm}
            </Button>
          </>
        }
      >
        {report.footer.deleteConfirmDescription}
      </Modal>
    </Shell>
  );
};
