import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { MOCK_FINAL_REPORT } from '@/mock';

export const InterviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { interview } = SITE_CONTENT;
  const questions = MOCK_FINAL_REPORT.interview_questions || [];

  return (
    <Shell>
      <div className="swiss-container py-10 max-w-4xl">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(ROUTES.REPORT(id || 'demo-report-01'))}
          className="mb-4"
        >
          {interview.backToReport}
        </Button>
        <h1 className="text-3xl font-display font-bold text-ink mb-1">{interview.pageTitle}</h1>
        <p className="text-muted text-sm mb-8">{interview.pageSubtitle}</p>

        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id} className="p-6 rounded-2xl border border-rule bg-paper">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent block mb-2">
                {q.type}
              </span>
              <h2 className="text-base font-bold text-ink mb-3">{q.question}</h2>
              <div className="p-3 bg-mist rounded-lg text-xs text-neutral-700">
                <span className="font-semibold block mb-1">Hint:</span>
                {q.answer_hint}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
};
