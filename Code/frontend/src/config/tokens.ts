/**
 * Modern Swiss Design Tokens
 * Sampled from the reference design and official Frontend Design Doc.
 */
export const TOKENS = {
  colors: {
    ink: '#0A0A0A',          // Text, primary button
    paper: '#FFFFFF',        // Page background
    mist: '#F5F5F4',         // Subtle surfaces, table stripes
    rule: '#E5E5E3',         // Hairlines, dividers
    muted: '#6B6B6B',        // Secondary text
    accent: '#F4503E',       // Brand, links, key highlights (Coral)
    accentSoft: '#FDE4DF',   // Tags, soft fills
    ok: '#2E9E6B',           // Matched skill, strong score (Green)
    warn: '#E8A317',         // Weak evidence (Amber)
    bad: '#D93636',          // Missing skill, errors (Red)
  },
  typography: {
    fontSans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontDisplay: "'Inter Tight', 'Inter', system-ui, sans-serif",
    scale: {
      heroDisplay: { size: 'clamp(3rem, 6vw, 4.5rem)', weight: 700, lineHeight: 0.95 },
      h1: { size: '2.5rem', weight: 700, lineHeight: 1.1 },
      h2: { size: '1.5rem', weight: 600, lineHeight: 1.2 },
      body: { size: '1rem', weight: 400, lineHeight: 1.5 },
      caption: { size: '0.8125rem', weight: 500, letterSpacing: '0.04em' },
    },
  },
  layout: {
    maxWidth: '1200px',
    gridColumns: 12,
    gutter: '24px',
    spacingUnit: '8px',
  },
} as const;

export type DesignTokens = typeof TOKENS;
