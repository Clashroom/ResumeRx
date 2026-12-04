import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, ArrowLeft, ChevronDown, MessageSquare } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { EmptyState } from '@/components/base/EmptyState';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import { ReportExpiredPage } from '@/pages/SystemPages';
import type { FinalReport } from '@/types/schema';
import { cn } from '@/utils/cn';

type QuestionTab = 'all' | 'technical' | 'hr' | 'project';

export const InterviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { interview } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadExpired, setLoadExpired] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [tab, setTab] = useState<QuestionTab>('all');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    api
      .getReport(reportId)
      .then((data) => {
        if (!active) return;
        setReport(data);
        setLoadError(null);
      })
      .catch((err) => {
        if (!active) return;
        const status = (err as { status?: number })?.status;
        setLoadExpired(status === 404 || status === 410);
        setLoadError(err instanceof Error ? err.message : 'Could not load interview questions.');
      });
    return () => {
      active = false;
    };
  }, [reportId, reloadKey]);

  const questions = useMemo(() => report?.interview_questions ?? [], [report]);
  const filtered = useMemo(() => {
    if (tab === 'all') return questions;
    return questions.filter((q) => q.type === tab);
  }, [questions, tab]);

  const counts = useMemo(
    () => ({
      all: questions.length,
      technical: questions.filter((q) => q.type === 'technical').length,
      hr: questions.filter((q) => q.type === 'hr').length,
      project: questions.filter((q) => q.type === 'project').length,
    }),
    [questions]
  );

  if (loadExpired) {
    return <ReportExpiredPage />;
  }

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-4xl">
        <div className="mb-8 pb-6 hairline-b">
          <h1 className="text-3xl font-display font-bold text-ink">{interview.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base mt-1.5">{interview.pageSubtitle}</p>

          <div className="mt-5">
            <AnimatedTabs
              layoutId="interview-category-tabs"
              ariaLabel="Question category filter"
              activeTab={tab}
              onChange={setTab}
              tabs={[
                { id: 'all', label: 'All', count: counts.all },
                { id: 'technical', label: interview.tabs.technical, count: counts.technical },
                { id: 'project', label: interview.tabs.project, count: counts.project },
                { id: 'hr', label: interview.tabs.hr, count: counts.hr },
              ]}
            />
          </div>
        </div>

        {loadError ? (
          <EmptyState
            icon={<AlertTriangle className="w-5 h-5 text-warn" aria-hidden="true" />}
            title="Could not load interview questions"
            description={loadError}
            actionLabel="Retry"
            onAction={() => {
              setLoadError(null);
              setReloadKey((k) => k + 1);
            }}
          />
        ) : !report ? (
          <div
            className="h-48 rounded-2xl bg-surface animate-pulse motion-reduce:animate-none"
            role="status"
            aria-label="Loading interview questions"
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="w-5 h-5" aria-hidden="true" />}
            title="No questions in this category"
            description={interview.emptyState}
            actionLabel="Show all questions"
            onAction={() => setTab('all')}
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((q) => {
              const isOpen = !!openHints[q.id];
              return (
                <div key={q.id} className="p-6 rounded-2xl border border-rule bg-paper">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      {q.type === 'hr' ? interview.tabs.hr : q.type}
                    </span>
                    {q.target_skill && (
                      <Chip variant="skill" size="sm">
                        {interview.questionCard.skillBadgeLabel} {q.target_skill}
                      </Chip>
                    )}
                    {q.target_project && (
                      <Chip variant="neutral" size="sm">
                        {interview.questionCard.projectBadgeLabel} {q.target_project}
                      </Chip>
                    )}
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-ink leading-snug mb-4">
                    {q.question}
                  </h2>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`interview-hint-${q.id}`}
                    onClick={() => setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-xs font-semibold text-accent hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>
                      {isOpen ? interview.questionCard.hideHint : interview.questionCard.showHint}
                    </span>
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-150 motion-reduce:transition-none',
                        isOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`interview-hint-${q.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.16, ease: SWISS_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 p-4 rounded-xl bg-surface border border-rule text-xs sm:text-sm text-ink-muted leading-relaxed">
                          <span className="font-semibold text-ink block mb-1">Recommended talking points:</span>
                          {q.answer_hint}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-8">
          <Button variant="secondary" size="md" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{interview.backToReport.replace(/^[←→\s]+|[←→\s]+$/g, '')}</span>
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
