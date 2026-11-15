import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';

export const SkillGraphPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { skillGraph } = SITE_CONTENT;

  return (
    <Shell>
      <div className="swiss-container py-10 max-w-5xl">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(ROUTES.REPORT(id || 'demo-report-01'))}
          className="mb-4"
        >
          {skillGraph.backToReport}
        </Button>
        <h1 className="text-3xl font-display font-bold text-ink mb-1">{skillGraph.pageTitle}</h1>
        <p className="text-muted text-sm mb-8">{skillGraph.pageSubtitle}</p>

        <div className="h-96 rounded-2xl border border-rule bg-mist flex items-center justify-center text-muted text-sm">
          React Flow Skill Graph Placeholder
        </div>
      </div>
    </Shell>
  );
};
