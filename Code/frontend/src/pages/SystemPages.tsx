import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Clock, FileQuestion } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { EmptyState } from '@/components/base/EmptyState';
import { PageTransition } from '@/components/ui/SwissMotion';
import { ROUTES } from '@/config/routes';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Shell>
      <PageTransition className="swiss-container py-20 max-w-xl">
        <EmptyState
          icon={<FileQuestion className="w-5 h-5 text-accent" aria-hidden="true" />}
          title="Page not found"
          description="The page you requested does not exist or may have moved."
          actionLabel="Back to Home →"
          onAction={() => navigate(ROUTES.HOME)}
        />
      </PageTransition>
    </Shell>
  );
};

export const ReportExpiredPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Shell minimalNav backTo={ROUTES.HOME} backLabel="Home">
      <PageTransition className="swiss-container py-20 max-w-xl">
        <EmptyState
          icon={<Clock className="w-5 h-5 text-warn" aria-hidden="true" />}
          title="Report No Longer Available"
          description="Per our discard-after-processing policy, this report has been deleted or its session expired."
          actionLabel="Start a new analysis →"
          onAction={() => navigate(ROUTES.ANALYZE)}
        />
      </PageTransition>
    </Shell>
  );
};

export const ErrorPage: React.FC<{ onReset?: () => void }> = ({ onReset }) => {
  const navigate = useNavigate();
  return (
    <Shell>
      <PageTransition className="swiss-container py-20 max-w-xl">
        <EmptyState
          icon={<AlertCircle className="w-5 h-5 text-bad" aria-hidden="true" />}
          title="Something went wrong"
          description="An unexpected error interrupted your session. Your uploaded files were not permanently stored."
          actionLabel="Try a new analysis →"
          onAction={() => {
            onReset?.();
            navigate(ROUTES.ANALYZE);
          }}
        />
      </PageTransition>
    </Shell>
  );
};
