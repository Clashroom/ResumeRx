import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { EmptyState } from '@/components/base/EmptyState';
import { AnimatedTabs, PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import type { FinalReport } from '@/types/schema';
import { cn } from '@/utils/cn';

type QuestionTab = 'all' | 'technical' | 'hr' | 'project';

export const InterviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { interview } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [tab, setTab] = useState<QuestionTab>('all');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    api.getReport(reportId).then(setReport).catch(() => {});
  }, [reportId]);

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

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-4xl">
        <div className="mb-8 pb-6 hairline-b">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent block mb-2">
            Targeted Preparation
          </span>
          <h1 className="text-3xl font-display font-bold text-ink">{interview.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base mt-1.5">{interview.pageSubtitle}</p>

          <div className="mt-5">
            <AnimatedTabs
              layoutId="interview-category-tabs"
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

        {!report ? (
          <div className="h-48 rounded-2xl bg-surface" />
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
                    onClick={() => setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide Answer Hint' : 'Show Answer Hint'}</span>
                    <ChevronDown
                      className={cn('w-3.5 h-3.5 transition-transform duration-150', isOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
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
          <Button variant="secondary" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            {interview.backToReport}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
