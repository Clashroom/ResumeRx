import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Loader2, Circle, AlertCircle, Clock, X } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import type { AgentName, AgentStatus, AgentStep } from '@/types/schema';
import { cn } from '@/utils/cn';

const AGENT_ORDER: AgentName[] = [
  'jd_analyst',
  'resume_parser',
  'gap_analyzer',
  'resume_critic',
  'resource_finder',
  'resume_tailor',
  'interview_coach',
  'final_merge',
];

function createInitialSteps(): AgentStep[] {
  const { agents } = SITE_CONTENT.progress;
  return AGENT_ORDER.map((key) => ({
    id: key,
    name: agents[key].name,
    description: agents[key].description,
    status: 'waiting' as AgentStatus,
  }));
}

export const ProgressPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const jobId = id || 'job-demo-123';
  const navigate = useNavigate();
  const { progress } = SITE_CONTENT;

  const [steps, setSteps] = useState<AgentStep[]>(createInitialSteps);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [runKey, setRunKey] = useState(0);
  const unsubRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);

    const unsub = api.subscribeToJobEvents(
      jobId,
      (evt) => {
        setSteps((prev) =>
          prev.map((step) =>
            step.id === evt.agent
              ? { ...step, status: evt.status, message: evt.message ?? step.description }
              : step
          )
        );
      },
      (err) => {
        setErrorMsg(err.message || SITE_CONTENT.progress.streamFailedMessage);
      },
      (readyReportId) => {
        window.clearInterval(timer);
        setReportId(readyReportId);
      }
    );
    unsubRef.current = unsub;

    return () => {
      window.clearInterval(timer);
      unsub();
    };
  }, [jobId, runKey]);

  const handleRetry = () => {
    setSteps(createInitialSteps());
    setElapsedSec(0);
    setErrorMsg(null);
    setReportId(null);
    setRunKey((k) => k + 1);
  };

  // Brief 700ms pause on completion so user sees all steps turn green, then navigate
  useEffect(() => {
    if (!reportId) return;
    const t = window.setTimeout(() => {
      navigate(ROUTES.REPORT(reportId));
    }, 800);
    return () => window.clearTimeout(t);
  }, [reportId, navigate]);

  const completedCount = steps.filter((s) => s.status === 'done').length;
  const progressPct = Math.round((completedCount / steps.length) * 100);

  const handleCancel = () => {
    unsubRef.current?.();
    navigate(ROUTES.ANALYZE);
  };

  const renderStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case 'done':
        return (
          <span className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-ok flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
          </span>
        );
      case 'running':
        return (
          <span className="w-7 h-7 rounded-full bg-accent-soft border border-accent/30 text-accent flex items-center justify-center shrink-0">
            <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          </span>
        );
      case 'failed':
        return (
          <span className="w-7 h-7 rounded-full bg-rose-50 border border-rose-200 text-bad flex items-center justify-center shrink-0">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
          </span>
        );
      default:
        return (
          <span className="w-7 h-7 rounded-full bg-surface border border-rule text-muted flex items-center justify-center shrink-0">
            <Circle className="w-3 h-3" aria-hidden="true" />
          </span>
        );
    }
  };

  return (
    <Shell minimalNav backTo={ROUTES.ANALYZE} backLabel="Cancel & Back">
      <PageTransition className="swiss-container py-10 max-w-3xl">
        <div className="mb-8 pb-6 hairline-b">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">
              Step 3 of 4 · {progress.pipelineHeader}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Elapsed: {elapsedSec}s · Duration varies by document length</span>
            </span>
          </div>
          <h1 className="text-3xl font-display font-bold text-ink">{progress.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base mt-1.5">{progress.pageSubtitle}</p>

          {/* Snappy progress bar */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-muted mb-1.5 tabular-nums">
              <span>{completedCount} of {steps.length} stages complete</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-surface overflow-hidden border border-rule">
              <motion.div
                className="h-full bg-accent rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.22, ease: SWISS_EASE }}
              />
            </div>
          </div>
        </div>

        {errorMsg && (
          <div role="alert" className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-sm text-rose-900">
              <AlertCircle className="w-5 h-5 text-bad shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">{progress.streamFailedTitle}</p>
                <p className="text-xs mt-0.5">{errorMsg}</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={handleRetry}>
              {progress.retryButton}
            </Button>
          </div>
        )}

        <div className="rounded-2xl border border-rule bg-paper divide-y divide-rule overflow-hidden mb-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className={cn(
                'px-5 py-4 flex items-start justify-between gap-4 transition-colors duration-150',
                step.status === 'running' && 'bg-accent-soft/25'
              )}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                {renderStatusIcon(step.status)}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{step.name}</p>
                  <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                    {step.message || step.description}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  'text-xs font-semibold shrink-0 pt-1',
                  step.status === 'done'
                    ? 'text-ok'
                    : step.status === 'running'
                      ? 'text-accent'
                      : step.status === 'failed'
                        ? 'text-bad'
                        : 'text-muted'
                )}
              >
                {progress.statusPills[step.status]}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <Button variant="secondary" onClick={handleCancel}>
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Cancel Analysis</span>
          </Button>
          <Button
            variant="hero"
            onClick={() => navigate(ROUTES.REPORT(reportId || 'demo-report-01'))}
          >
            {reportId ? 'Open Report Now →' : 'Preview Sample Report →'}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
