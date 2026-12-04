import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Loader2, Circle, AlertCircle, Clock, RotateCcw, X } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import ArrowFillButton from '@/components/ui/arrow-fill-button';
import { Button } from '@/components/base/Button';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SWISS_EASE } from '@/utils/motion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api, USE_MOCK } from '@/api';
import { clearDraftFiles } from '@/state/draftStore';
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
  const location = useLocation();
  const navigate = useNavigate();
  const { progress } = SITE_CONTENT;
  const totalSteps = (location.state as { totalSteps?: number } | null)?.totalSteps === 3 ? 3 : 4;
  const currentStep = totalSteps === 3 ? 2 : 3;

  const [steps, setSteps] = useState<AgentStep[]>(createInitialSteps);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [reconnecting, setReconnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [autoRedirectPaused, setAutoRedirectPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(6);
  const [runKey, setRunKey] = useState(0);
  const unsubRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);

    const unsub = api.subscribeToJobEvents(
      jobId,
      (evt) => {
        setReconnecting(false);
        setSteps((prev) =>
          prev.map((step) =>
            step.id === evt.agent
              ? { ...step, status: evt.status, message: evt.message ?? step.description }
              : step
          )
        );
        if (evt.status === 'failed') {
          window.clearInterval(timer);
          unsubRef.current?.();
          setErrorMsg(evt.message || SITE_CONTENT.progress.streamFailedMessage);
        }
      },
      (err) => {
        setReconnecting(false);
        window.clearInterval(timer);
        setErrorMsg(err.message || SITE_CONTENT.progress.streamFailedMessage);
      },
      (readyReportId) => {
        setReconnecting(false);
        window.clearInterval(timer);
        clearDraftFiles();
        try {
          sessionStorage.removeItem('resumerx_draft');
        } catch {
          // Ignore storage errors
        }
        setReportId(readyReportId);
      },
      () => {
        setReconnecting(true);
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

  // Pause on completion so user can inspect final statuses or click "Stay on stage log"
  useEffect(() => {
    if (!reportId || autoRedirectPaused) return;
    const countdown = window.setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    const t = window.setTimeout(() => {
      navigate(ROUTES.REPORT(reportId));
    }, 6000);
    return () => {
      window.clearInterval(countdown);
      window.clearTimeout(t);
    };
  }, [reportId, autoRedirectPaused, navigate]);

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
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div aria-label="Workflow step" className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">
                Step {currentStep} of {totalSteps}
              </span>
              <span>{progress.pipelineHeader}</span>
              {USE_MOCK && <span className="text-muted">· Demo pipeline</span>}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Elapsed: {elapsedSec}s · Duration varies by document length</span>
            </span>
          </div>
          <h1 className="text-3xl font-display font-bold text-ink">{progress.pageTitle}</h1>
          <p className="text-ink-muted text-sm sm:text-base mt-1.5">{progress.pageSubtitle}</p>

          {/* Snappy progress bar */}
          <div className="mt-5">
            <div aria-live="polite" className="flex items-center justify-between text-xs font-semibold text-ink-muted mb-1.5 tabular-nums">
              <span>{completedCount} of {steps.length} stages complete</span>
              <span>{progressPct}%</span>
            </div>
            <div
              role="progressbar"
              aria-label={progress.pipelineHeader}
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2 w-full rounded-full bg-surface overflow-hidden border border-rule"
            >
              <motion.div
                className="h-full bg-accent rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.22, ease: SWISS_EASE }}
              />
            </div>
          </div>
        </div>

        {reconnecting && !errorMsg && (
          <div role="status" aria-live="polite" className="mb-6 p-4 rounded-xl border border-amber-200 bg-amber-50 text-xs font-medium text-amber-950">
            {progress.streamReconnecting}
          </div>
        )}

        {errorMsg && (
          <div role="alert" className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-sm text-rose-900">
              <AlertCircle className="w-5 h-5 text-bad shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">{progress.streamFailedTitle}</p>
                <p className="text-xs mt-0.5">{errorMsg}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.ANALYZE)}>
                Edit inputs
              </Button>
              <Button variant="secondary" size="sm" onClick={handleRetry}>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{progress.retryButton}</span>
              </Button>
            </div>
          </div>
        )}

        <div
          className="rounded-2xl border border-rule bg-paper divide-y divide-rule overflow-hidden mb-8"
        >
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
                    ? 'text-emerald-700'
                    : step.status === 'running'
                      ? 'text-accent'
                      : step.status === 'failed'
                        ? 'text-rose-700'
                        : 'text-ink-muted'
                )}
              >
                {progress.statusPills[step.status]}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" size="md" onClick={handleCancel}>
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Cancel Analysis</span>
          </Button>
          {reportId ? (
            <div className="flex flex-wrap items-center gap-3">
              {!autoRedirectPaused && (
                <span className="text-xs text-ink-muted tabular-nums">
                  Opening report in {secondsLeft}s
                </span>
              )}
              <span className="sr-only" role="status" aria-live="polite">
                {autoRedirectPaused
                  ? 'Analysis complete. Auto-redirect paused.'
                  : 'Analysis complete. Opening report in 6 seconds, or activate Stay on stage log.'}
              </span>
              {!autoRedirectPaused && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAutoRedirectPaused(true)}
                >
                  Stay on stage log
                </Button>
              )}
              <ArrowFillButton
                variant="primary"
                size="md"
                btnText="Open Report Now"
                onClick={() => navigate(ROUTES.REPORT(reportId))}
              />
            </div>
          ) : !errorMsg ? (
            <Button variant="secondary" size="md" disabled>
              Report ready shortly ({progressPct}%)
            </Button>
          ) : null}
        </div>
      </PageTransition>
    </Shell>
  );
};
