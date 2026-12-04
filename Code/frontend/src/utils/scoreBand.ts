import { TOKENS } from '@/config/tokens';

export function getScoreBandLabel(score: number): string {
  const normalized = Math.min(100, Math.max(0, score));
  const band = TOKENS.scoreBands.find((b) => normalized >= b.min && normalized <= b.max);
  return band ? band.label : 'Needs Attention';
}
