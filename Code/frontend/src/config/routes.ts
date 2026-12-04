/**
 * App Route Definitions
 * Aligned with ResumeRx Frontend Guide Sitemap (Section 3).
 */

export const ROUTES = {
  HOME: '/',
  ANALYZE: '/analyze',
  REVIEW: '/review',
  PROGRESS: (id: string = ':id') => `/jobs/${id}`,
  REPORT: (id: string = ':id') => `/reports/${id}`,
  REPORT_EXPIRED: '/report-expired',
  TAILORED_RESUME: (id: string = ':id') => `/reports/${id}/resume`,
  INTERVIEW: (id: string = ':id') => `/reports/${id}/interview`,
  SKILL_GRAPH: (id: string = ':id') => `/reports/${id}/graph`,
  RESOURCES: '/resources',
  RESOURCES_SKILL: (skill: string = ':skill') => `/resources/${encodeURIComponent(skill)}`,
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  ERROR: '/error',
} as const;

export const ROUTE_PATHS = {
  HOME: '/',
  ANALYZE: '/analyze',
  REVIEW: '/review',
  PROGRESS: '/jobs/:id',
  REPORT: '/reports/:id',
  REPORT_EXPIRED: '/report-expired',
  TAILORED_RESUME: '/reports/:id/resume',
  INTERVIEW: '/reports/:id/interview',
  SKILL_GRAPH: '/reports/:id/graph',
  RESOURCES: '/resources',
  RESOURCES_SKILL: '/resources/:skill',
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  ERROR: '/error',
} as const;
