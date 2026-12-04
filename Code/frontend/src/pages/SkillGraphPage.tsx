import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { AlertTriangle, ArrowLeft, X } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { EmptyState } from '@/components/base/EmptyState';
import { EvidenceBlock } from '@/components/base/EvidenceBlock';
import { ResourceRow } from '@/components/base/ResourceRow';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import { CURATED_RESOURCES } from '@/mock';
import { ReportExpiredPage } from '@/pages/SystemPages';
import type { FinalReport, SkillGap, SkillStatus } from '@/types/schema';

const STATUS_BORDER: Record<SkillStatus, string> = {
  matched: '#2E9E6B',
  weak: '#B45309',
  missing: '#C82828',
  unrecognised: '#575B62',
};

export const SkillGraphPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { skillGraph } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadExpired, setLoadExpired] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillGap | null>(null);

  useEffect(() => {
    let active = true;
    api
      .getReport(reportId)
      .then((data) => {
        if (!active) return;
        setReport(data);
        setLoadError(null);
        setSelectedSkill(data.gap_report.skills.find((s) => s.status !== 'matched') || data.gap_report.skills[0] || null);
      })
      .catch((err) => {
        if (!active) return;
        const status = (err as { status?: number })?.status;
        setLoadExpired(status === 404 || status === 410);
        setLoadError(err instanceof Error ? err.message : 'Could not load skill graph.');
      });
    return () => {
      active = false;
    };
  }, [reportId, reloadKey]);

  const { nodes, edges } = useMemo<{ nodes: Node[]; edges: Edge[] }>(() => {
    if (!report) return { nodes: [], edges: [] };
    const skills = report.gap_report.skills;

    const centerNode: Node = {
      id: 'role-center',
      position: { x: 320, y: 210 },
      data: { label: `${report.role_title} (${report.gap_report.match_score}%)` },
      style: {
        background: '#0A0A0A',
        color: '#FFFFFF',
        border: '2px solid #0A0A0A',
        borderRadius: '14px',
        padding: '12px 18px',
        fontWeight: 700,
        fontSize: '13px',
        width: 220,
        textAlign: 'center',
      },
    };

    const radiusX = Math.max(310, skills.length * 36);
    const radiusY = Math.max(185, skills.length * 22);
    const skillNodes: Node[] = skills.map((s, idx) => {
      const nodeKey = s.id || s.skill;
      const selectedKey = selectedSkill ? selectedSkill.id || selectedSkill.skill : null;
      const isActive = selectedKey === nodeKey;
      const angle = (idx / skills.length) * Math.PI * 2 - Math.PI / 2;
      const x = 350 + Math.cos(angle) * radiusX;
      const y = 215 + Math.sin(angle) * radiusY;
      return {
        id: nodeKey,
        position: { x, y },
        data: { label: s.skill },
        style: {
          background: isActive ? '#E7EEFC' : '#FFFFFF',
          color: '#0A0A0A',
          border: `2px solid ${isActive ? '#2B56D2' : STATUS_BORDER[s.status]}`,
          boxShadow: isActive ? '0 6px 16px -6px rgba(43, 86, 210, 0.28)' : undefined,
          borderRadius: '12px',
          padding: '10px 14px',
          fontWeight: isActive ? 700 : 600,
          fontSize: '12px',
          width: 185,
          cursor: 'pointer',
        },
      };
    });

    const graphEdges: Edge[] = skills.map((s) => ({
      id: `edge-${s.id || s.skill}`,
      source: 'role-center',
      target: s.id || s.skill,
      animated: s.status === 'missing',
      style: {
        stroke: STATUS_BORDER[s.status],
        strokeWidth: s.importance === 'essential' ? 2 : 1.3,
        strokeDasharray: s.status === 'missing' ? '5 4' : undefined,
      },
    }));

    return { nodes: [centerNode, ...skillNodes], edges: graphEdges };
  }, [report, selectedSkill]);

  const matchingResource = useMemo(() => {
    if (!selectedSkill || !report) return undefined;
    const target = selectedSkill.skill.toLowerCase();
    const firstWord = target.split(/[&\s]/)[0];
    const matchFn = (r: { skill: string }) => {
      const s = r.skill.toLowerCase();
      return s === target || target.includes(s) || s.includes(firstWord);
    };
    return report.resources.find(matchFn) ?? CURATED_RESOURCES.find(matchFn);
  }, [selectedSkill, report]);

  if (loadExpired) {
    return <ReportExpiredPage />;
  }

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-6xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 hairline-b">
          <div>
            <h1 className="text-3xl font-display font-bold text-ink">{skillGraph.pageTitle}</h1>
            <p className="text-ink-muted text-sm mt-1">
              {skillGraph.pageSubtitle} Select any node below or click on the canvas (use + / − controls or mouse wheel to zoom).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-ok" aria-hidden="true" />
              Matched
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-warn" aria-hidden="true" />
              Weak Evidence
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-bad" aria-hidden="true" />
              Missing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-ink-muted" aria-hidden="true" />
              Unrecognised
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-ink" aria-hidden="true" />
              Target Role
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" aria-hidden="true" />
              Selected Node
            </span>
            <span className="text-ink-muted">· Dashed = Missing Gap · Bold line = Must-have</span>
          </div>
        </div>

        {report && (
          <nav aria-label="Skill node selector" className="flex flex-wrap items-center gap-2">
            <button
              id="skill-graph-role-reset"
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-pressed={selectedSkill === null}
              className={`min-h-[44px] px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                selectedSkill === null
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink border-rule hover:bg-surface'
              }`}
            >
              {report.role_title} ({report.gap_report.match_score}%)
            </button>
            {report.gap_report.skills.map((skill) => {
              const isSelected =
                selectedSkill !== null &&
                (selectedSkill.id || selectedSkill.skill) === (skill.id || skill.skill);
              return (
                <button
                  key={skill.id || skill.skill}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-accent text-paper border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-surface'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: isSelected ? '#FFFFFF' : STATUS_BORDER[skill.status] }}
                    aria-hidden="true"
                  />
                  <span>{skill.skill}</span>
                </button>
              );
            })}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 h-[420px] sm:h-[480px] rounded-2xl border border-rule bg-surface/40 overflow-hidden">
            {loadError ? (
              <div className="h-full flex items-center justify-center p-6">
                <EmptyState
                  icon={<AlertTriangle className="w-5 h-5 text-warn" aria-hidden="true" />}
                  title="Could not load skill graph"
                  description={loadError}
                  actionLabel="Retry"
                  onAction={() => {
                    setLoadError(null);
                    setReloadKey((k) => k + 1);
                  }}
                />
              </div>
            ) : report ? (
              <ReactFlow
                nodes={nodes}
                edges={edges}
                fitView
                onNodeClick={(_, node) => {
                  if (node.id === 'role-center') {
                    setSelectedSkill(null);
                    return;
                  }
                  const found = report.gap_report.skills.find(
                    (s) => (s.id || s.skill) === node.id
                  );
                  if (found) setSelectedSkill(found);
                }}
              >
                <Background gap={20} size={1} color="rgba(10, 10, 10, 0.12)" />
                <Controls showInteractive={false} />
              </ReactFlow>
            ) : (
              <div
                className="w-full h-full bg-surface animate-pulse motion-reduce:animate-none"
                role="status"
                aria-label="Loading skill graph"
              />
            )}
          </div>

          <aside
            aria-live="polite"
            className="lg:col-span-4 p-5 rounded-2xl border border-rule bg-paper space-y-4"
          >
            <div className="flex items-center justify-between pb-3 hairline-b">
              <h2 className="text-sm font-bold text-ink">{skillGraph.sidePanel.header}</h2>
              {selectedSkill && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSkill(null);
                    window.requestAnimationFrame(() => {
                      document.getElementById('skill-graph-role-reset')?.focus();
                    });
                  }}
                  aria-label={skillGraph.sidePanel.closePanel}
                  className="min-w-[44px] min-h-[44px] -my-2 -mr-2 inline-flex items-center justify-center rounded-lg hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="w-4 h-4 text-muted" aria-hidden="true" />
                </button>
              )}
            </div>

            {selectedSkill ? (
              <div className="space-y-4">
                <div>
                  <p className="text-base font-bold text-ink">{selectedSkill.skill}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <Chip variant="status" status={selectedSkill.status} size="sm" />
                    <Chip variant="neutral" size="sm">
                      {selectedSkill.importance === 'essential' ? 'Must-have' : 'Good-to-have'}
                    </Chip>
                  </div>
                </div>

                <EvidenceBlock
                  source="jd"
                  label="JD Requirement"
                  quote={selectedSkill.jd_evidence}
                />

                <EvidenceBlock
                  source="resume"
                  label={skillGraph.sidePanel.evidenceTitle}
                  quote={selectedSkill.resume_evidence}
                />

                <div>
                  <p className="text-xs font-semibold text-ink mb-2">
                    {skillGraph.sidePanel.topResourceTitle}
                  </p>
                  {matchingResource ? (
                    <ResourceRow resource={matchingResource} showSkillTag={false} className="p-3" />
                  ) : (
                    <div className="space-y-2">
                      <p className="text-xs text-muted">{skillGraph.sidePanel.noResourceAvailable}</p>
                      <Link
                        to={ROUTES.RESOURCES}
                        className="min-h-[44px] inline-flex items-center text-xs font-semibold text-accent hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        Browse free learning library →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-ink-muted">
                Click any skill node in the graph to inspect matched evidence and learning links.
              </p>
            )}
          </aside>
        </div>

        <div>
          <Button variant="secondary" size="md" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{skillGraph.backToReport.replace(/^[←→\s]+|[←→\s]+$/g, '')}</span>
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
