import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { X } from 'lucide-react';
import { Shell } from '@/components/layout/Shell';
import { Button } from '@/components/base/Button';
import { Chip } from '@/components/base/Chip';
import { EvidenceBlock } from '@/components/base/EvidenceBlock';
import { ResourceRow } from '@/components/base/ResourceRow';
import { PageTransition } from '@/components/ui/SwissMotion';
import { SITE_CONTENT } from '@/config/content';
import { ROUTES } from '@/config/routes';
import { api } from '@/api';
import type { FinalReport, SkillGap, SkillStatus } from '@/types/schema';

const STATUS_BORDER: Record<SkillStatus, string> = {
  matched: '#2E9E6B',
  weak: '#D98A00',
  missing: '#D64545',
  unrecognised: '#9CA3AF',
};

export const SkillGraphPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const reportId = id || 'demo-report-01';
  const navigate = useNavigate();
  const { skillGraph } = SITE_CONTENT;

  const [report, setReport] = useState<FinalReport | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillGap | null>(null);

  useEffect(() => {
    api
      .getReport(reportId)
      .then((data) => {
        setReport(data);
        setSelectedSkill(data.gap_report.skills.find((s) => s.status !== 'matched') || data.gap_report.skills[0] || null);
      })
      .catch(() => {});
  }, [reportId]);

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

    const radiusX = 310;
    const radiusY = 185;
    const skillNodes: Node[] = skills.map((s, idx) => {
      const angle = (idx / skills.length) * Math.PI * 2 - Math.PI / 2;
      const x = 350 + Math.cos(angle) * radiusX;
      const y = 215 + Math.sin(angle) * radiusY;
      return {
        id: s.id || s.skill,
        position: { x, y },
        data: { label: s.skill },
        style: {
          background: '#FFFFFF',
          color: '#0A0A0A',
          border: `2px solid ${STATUS_BORDER[s.status]}`,
          borderRadius: '12px',
          padding: '10px 14px',
          fontWeight: 600,
          fontSize: '12px',
          width: 185,
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(0,0,0,0.05)',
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
  }, [report]);

  const matchingResource = useMemo(() => {
    if (!selectedSkill || !report) return undefined;
    const firstWord = selectedSkill.skill.split(/[&\s]/)[0].toLowerCase();
    return report.resources.find((r) => r.skill.toLowerCase().includes(firstWord));
  }, [selectedSkill, report]);

  return (
    <Shell minimalNav backTo={ROUTES.REPORT(reportId)} backLabel="Back to Report">
      <PageTransition className="swiss-container py-10 max-w-6xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 hairline-b">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent block mb-2">
              Role & Requirement Map
            </span>
            <h1 className="text-3xl font-display font-bold text-ink">{skillGraph.pageTitle}</h1>
            <p className="text-ink-muted text-sm mt-1">{skillGraph.pageSubtitle}</p>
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
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 h-[480px] rounded-2xl border border-rule bg-surface/40 overflow-hidden">
            {report ? (
              <ReactFlow
                nodes={nodes}
                edges={edges}
                fitView
                onNodeClick={(_, node) => {
                  const found = report.gap_report.skills.find(
                    (s) => (s.id || s.skill) === node.id
                  );
                  if (found) setSelectedSkill(found);
                }}
              >
                <Background gap={20} size={1} color="#E5E7EB" />
                <Controls showInteractive={false} />
              </ReactFlow>
            ) : (
              <div className="w-full h-full bg-surface" />
            )}
          </div>

          <aside className="lg:col-span-4 p-5 rounded-2xl border border-rule bg-paper space-y-4">
            <div className="flex items-center justify-between pb-3 hairline-b">
              <h2 className="text-sm font-bold text-ink">{skillGraph.sidePanel.header}</h2>
              {selectedSkill && (
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label={skillGraph.sidePanel.closePanel}
                  className="p-1 rounded hover:bg-surface cursor-pointer"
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
                    <p className="text-xs text-muted">{skillGraph.sidePanel.noResourceAvailable}</p>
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
          <Button variant="secondary" onClick={() => navigate(ROUTES.REPORT(reportId))}>
            {skillGraph.backToReport}
          </Button>
        </div>
      </PageTransition>
    </Shell>
  );
};
