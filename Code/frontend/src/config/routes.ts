/**
 * App Route Definitions
 * Derived from Section 3 (App Map) of Frontend Design Doc.
 */

export const ROUTES = {
  HOME: '/',
  ANALYZE: '/analyze',
  REVIEW: '/review',
  PROGRESS: (id: string = ':id') => `/jobs/${id}`,
  REPORT: (id: string = ':id') => `/reports/${id}`,
  TAILORED_RESUME: (id: string = ':id') => `/reports/${id}/resume`,
  INTERVIEW: (id: string = ':id') => `/reports/${id}/interview`,
  SKILL_GRAPH: (id: string = ':id') => `/reports/${id}/graph`,
} as const;

export const ROUTE_PATHS = {
  HOME: '/',
  ANALYZE: '/analyze',
  REVIEW: '/review',
  PROGRESS: '/jobs/:id',
  REPORT: '/reports/:id',
  TAILORED_RESUME: '/reports/:id/resume',
  INTERVIEW: '/reports/:id/interview',
  SKILL_GRAPH: '/reports/:id/graph',
} as const;
