import type { AgentEvent } from '@/types/schema';

/**
 * Mock pipeline events simulating backend agent progression
 * Used for /jobs/:id screen demo mode.
 */
export const MOCK_AGENT_EVENTS: Omit<AgentEvent, 'job_id'>[] = [
  {
    agent: 'jd_analyst',
    status: 'running',
    message: 'Analyzing job description requirements & seniority level...',
    timestamp: '2026-11-15T10:00:01.000Z',
  },
  {
    agent: 'resume_parser',
    status: 'running',
    message: 'Parsing resume text, work history, and declared skills...',
    timestamp: '2026-11-15T10:00:02.000Z',
  },
  {
    agent: 'jd_analyst',
    status: 'done',
    message: 'Extracted 7 key skill requirements (4 essential, 3 preferred)',
    timestamp: '2026-11-15T10:00:04.000Z',
  },
  {
    agent: 'resume_parser',
    status: 'done',
    message: 'Successfully structured 5 years of verified experience & projects',
    timestamp: '2026-11-15T10:00:05.000Z',
  },
  {
    agent: 'gap_analyzer',
    status: 'running',
    message: 'Cross-referencing resume evidence against essential requirements...',
    timestamp: '2026-11-15T10:00:06.000Z',
  },
  {
    agent: 'gap_analyzer',
    status: 'done',
    message: 'Match score calculated: 81% (identified 2 weak skills, 1 missing)',
    timestamp: '2026-11-15T10:00:08.000Z',
  },
  {
    agent: 'resume_critic',
    status: 'running',
    message: 'Evaluating narrative clarity and quantitative impact metrics...',
    timestamp: '2026-11-15T10:00:09.000Z',
  },
  {
    agent: 'resource_finder',
    status: 'running',
    message: 'Querying verified free learning index for gap remediation...',
    timestamp: '2026-11-15T10:00:09.500Z',
  },
  {
    agent: 'resume_critic',
    status: 'done',
    message: 'Generated 3 key strengths and 3 high-impact improvement recommendations',
    timestamp: '2026-11-15T10:00:11.000Z',
  },
  {
    agent: 'resource_finder',
    status: 'done',
    message: 'Matched 4 high-quality free resources with estimated completion hours',
    timestamp: '2026-11-15T10:00:12.000Z',
  },
  {
    agent: 'resume_tailor',
    status: 'running',
    message: 'Restructuring bullet points with authentic evidence and verified achievements...',
    timestamp: '2026-11-15T10:00:13.000Z',
  },
  {
    agent: 'resume_tailor',
    status: 'done',
    message: 'Tailored resume generated with zero hallucinated credentials',
    timestamp: '2026-11-15T10:00:15.000Z',
  },
  {
    agent: 'interview_coach',
    status: 'running',
    message: 'Synthesizing targeted interview questions from resume and JD diff...',
    timestamp: '2026-11-15T10:00:16.000Z',
  },
  {
    agent: 'interview_coach',
    status: 'done',
    message: 'Prepared 4 targeted technical and behavioral questions with answer hints',
    timestamp: '2026-11-15T10:00:17.500Z',
  },
  {
    agent: 'final_merge',
    status: 'running',
    message: 'Finalizing cohesive report plan and preparing download package...',
    timestamp: '2026-11-15T10:00:18.000Z',
  },
  {
    agent: 'final_merge',
    status: 'done',
    message: 'Report ready! Auto-navigating to report summary...',
    timestamp: '2026-11-15T10:00:19.000Z',
    report_id: 'demo-report-01',
  },
];
