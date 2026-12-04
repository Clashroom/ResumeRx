/**
 * Modern Swiss Design Tokens
 * Sampled from the finished Hero and aligned with ResumeRx Frontend Guide (Draft v1).
 */
export const TOKENS = {
  colors: {
    ink: '#0A0A0A',          // Primary text, black pill CTA
    inkMuted: '#4B5563',     // Secondary body text (WCAG AA+ on white)
    paper: '#FFFFFF',        // Page background
    surface: '#F4F5F7',      // Subtle panels, input backgrounds
    mist: '#F5F5F4',         // Subtle surfaces, table stripes
    rule: 'rgba(10, 10, 10, 0.11)', // Hairlines, borders, dividers
    muted: '#575B62',        // Tertiary metadata / captions (WCAG AA+)
    accent: '#2B56D2',       // Brand cobalt blue ("Rx", primary links/CTAs)
    accentSoft: '#E7EEFC',   // Soft skill chips, hover tints
    brandShape: '#6E87CB',   // Periwinkle decorative shapes only (never text)
    ok: '#2E9E6B',           // Matched skill, strong score
    warn: '#B45309',         // Weak evidence, partial match (WCAG AA+)
    bad: '#C82828',          // Missing skill, errors (WCAG AA+)
  },
  typography: {
    fontSans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontDisplay: "'Inter Tight', 'Inter', system-ui, sans-serif",
    scale: {
      heroDisplay: { size: 'clamp(3rem, 6vw, 4.5rem)', weight: 800, lineHeight: 1.0 },
      h1: { size: 'clamp(2rem, 4vw, 3.25rem)', weight: 700, lineHeight: 1.08 },
      h2: { size: 'clamp(1.625rem, 3vw, 2.5rem)', weight: 700, lineHeight: 1.14 },
      h3: { size: '1.375rem', weight: 600, lineHeight: 1.25 },
      bodyLarge: { size: '1.125rem', weight: 400, lineHeight: 1.55 },
      body: { size: '1rem', weight: 400, lineHeight: 1.55 },
      small: { size: '0.875rem', weight: 500, lineHeight: 1.45 },
      label: { size: '0.75rem', weight: 600, letterSpacing: '0.06em' },
    },
  },
  layout: {
    maxWidth: '1360px',
    gridColumns: 12,
    gutter: '24px',
    spacingUnit: '8px',
  },
  scoreBands: [
    { min: 80, max: 100, label: 'Strong Match', tone: 'ok' as const },
    { min: 60, max: 79, label: 'Promising Fit', tone: 'warn' as const },
    { min: 0, max: 59, label: 'Needs Attention', tone: 'bad' as const },
  ],
} as const;

export type DesignTokens = typeof TOKENS;
