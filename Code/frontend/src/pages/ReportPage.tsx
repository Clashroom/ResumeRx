import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { ScoreGauge } from '@/components/base/ScoreGauge';
import { Chip } from '@/components/base/Chip';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { MOCK_FINAL_REPORT } from '@/mock';

export const ReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { report } = SITE_CONTENT;
  const reportData = MOCK_FINAL_REPORT;

  return (
    <Shell>
      <div className="swiss-container py-10 max-w-5xl">
        {/* Top Band (10-second view) */}
        <div className="p-8 rounded-2xl border border-rule bg-paper mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <ScoreGauge score={reportData.gap_report.match_score} size={84} strokeWidth={8} showText />
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {report.topBand.matchScoreLabel}
                </span>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                  {reportData.role_title}
                </h1>
                <p className="text-sm text-neutral-600">
                  {reportData.company} • Score progression: {reportData.score_before} → {reportData.score_after}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                onClick={() => navigate(ROUTES.TAILORED_RESUME(id || reportData.id))}
              >
                {report.topBand.ctaTailoredResume}
              </Button>
              <Button variant="secondary">
                {report.topBand.ctaDownloadPdf}
              </Button>
            </div>
          </div>
        </div>

        {/* Section 1: Skill Gap Table preview */}
        <div className="p-6 rounded-2xl border border-rule bg-paper mb-8">
          <h2 className="text-xl font-bold font-display text-ink mb-2">
            {report.gapTable.sectionTitle}
          </h2>
          <p className="text-sm text-muted mb-6">{report.gapTable.sectionSubtitle}</p>
          <div className="space-y-3">
            {reportData.gap_report.skills.map((skill) => (
              <div
                key={skill.id || skill.skill}
                className="flex items-center justify-between p-3 rounded-lg bg-mist/60 border border-rule"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-ink">{skill.skill}</span>
                  <Chip variant="status" status={skill.status} size="sm" />
                </div>
                <span className="text-xs text-muted font-medium">{skill.learnability}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Links to Should-Haves */}
        <div className="flex gap-4">
          <Link
            to={ROUTES.INTERVIEW(id || reportData.id)}
            className="text-xs font-semibold text-accent hover:underline"
          >
            Go to Interview Prep →
          </Link>
          <Link
            to={ROUTES.SKILL_GRAPH(id || reportData.id)}
            className="text-xs font-semibold text-accent hover:underline"
          >
            Go to Skill Graph →
          </Link>
        </div>
      </div>
    </Shell>
  );
};
