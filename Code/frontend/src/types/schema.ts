/**
 * ResumeRx Core TypeScript Data Contracts
 * Defined per Section 5 & 6 of Implementation Plan and Frontend Design Doc.
 */

export type SkillStatus = 'matched' | 'weak' | 'missing';
export type SkillImportance = 'essential' | 'preferred';
export type SkillSeverity = 'high' | 'medium' | 'low';

export interface SkillGap {
  id?: string;
  skill: string;
  status: SkillStatus;
  importance: SkillImportance;
  jd_evidence: string;
  resume_evidence: string;
  severity: SkillSeverity;
  learnability: string; // e.g. "8 hours", "2 weeks"
}

export interface GapReport {
  match_score: number; // 0 to 100
  essential_match_score?: number;
  preferred_match_score?: number;
  skills: SkillGap[];
}

export interface CritiqueItem {
  point: string;
  quote?: string;
  suggestion: string;
}

export interface Critique {
  strengths: CritiqueItem[];
  weaknesses: CritiqueItem[];
}

export interface Resource {
  id?: string;
  skill: string;
  title: string;
  url: string;
  format: 'video' | 'doc' | 'course' | 'interactive' | string;
  level: 'beginner' | 'intermediate' | 'advanced' | string;
  estimated_hours: number | string;
  is_free: boolean;
}

export interface ResumeDiff {
  id: string;
  section: string;
  type: 'addition' | 'removal' | 'modification' | 'unchanged';
  original_text: string;
  tailored_text: string;
  reason: string;
}

export interface HonestyFlag {
  skill: string;
  message: string;
  source?: string;
}

export interface InterviewQuestion {
  id: string;
  type: 'technical' | 'hr' | 'project';
  question: string;
  target_skill?: string;
  target_project?: string;
  answer_hint: string;
}

export interface FinalReport {
  id: string;
  role_title: string;
  company?: string;
  score_before: number;
  score_after: number;
  verdict: string; // e.g. "Strong Match!", "Promising", "Needs Attention"
  created_at: string;
  gap_report: GapReport;
  critique: Critique;
  tailored_resume: string;
  diff: ResumeDiff[];
  honesty_flags?: HonestyFlag[];
  resources: Resource[];
  interview_questions?: InterviewQuestion[];
}

export type AgentStatus = 'waiting' | 'running' | 'done' | 'failed';

export type AgentName =
  | 'jd_analyst'
  | 'resume_parser'
  | 'gap_analyzer'
  | 'resume_critic'
  | 'resource_finder'
  | 'resume_tailor'
  | 'final_merge'
  | 'interview_coach';

export interface AgentStep {
  id: AgentName;
  name: string;
  description: string;
  status: AgentStatus;
  message?: string;
  durationMs?: number;
}

export interface AgentEvent {
  job_id: string;
  agent: AgentName;
  status: AgentStatus;
  message?: string;
  timestamp: string;
  report_id?: string;
}
