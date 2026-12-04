import { Component, lazy, Suspense, useEffect, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ROUTE_PATHS } from '@/config/routes';
import { RouteLoader } from '@/components/ui/RouteLoader';
import { HomePage } from '@/pages/HomePage';

const AnalyzePage = lazy(() =>
  import('@/pages/AnalyzePage').then((m) => ({ default: m.AnalyzePage }))
);
const ReviewPage = lazy(() =>
  import('@/pages/ReviewPage').then((m) => ({ default: m.ReviewPage }))
);
const ProgressPage = lazy(() =>
  import('@/pages/ProgressPage').then((m) => ({ default: m.ProgressPage }))
);
const ReportPage = lazy(() =>
  import('@/pages/ReportPage').then((m) => ({ default: m.ReportPage }))
);
const TailoredResumePage = lazy(() =>
  import('@/pages/TailoredResumePage').then((m) => ({ default: m.TailoredResumePage }))
);
const InterviewPage = lazy(() =>
  import('@/pages/InterviewPage').then((m) => ({ default: m.InterviewPage }))
);
const SkillGraphPage = lazy(() =>
  import('@/pages/SkillGraphPage').then((m) => ({ default: m.SkillGraphPage }))
);
const ResourcesPage = lazy(() =>
  import('@/pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const ReportExpiredPage = lazy(() =>
  import('@/pages/SystemPages').then((m) => ({ default: m.ReportExpiredPage }))
);
const ErrorPage = lazy(() =>
  import('@/pages/SystemPages').then((m) => ({ default: m.ErrorPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/SystemPages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteSuspenseFallback() {
  return (
    <div className="min-h-screen bg-paper" role="status" aria-label="Loading page">
      <div className="fixed top-0 inset-x-0 h-[2.5px] bg-accent/20 overflow-hidden">
        <div className="h-full w-1/3 bg-accent animate-pulse motion-reduce:animate-none" />
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const existing = document.querySelector(hash);
    if (existing) {
      existing.scrollIntoView();
      return;
    }
    // Wait briefly for React.lazy route chunks to mount the target element
    const observer = new MutationObserver(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 1500);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [pathname, hash]);
  return null;
}

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled visually via ErrorPage fallback
  }

  render() {
    if (this.state.hasError) {
      return (
        <Suspense fallback={<RouteSuspenseFallback />}>
          <ErrorPage onReset={() => this.setState({ hasError: false })} />
        </Suspense>
      );
    }
    return this.props.children;
  }
}

function RoutedRoutes() {
  const { pathname } = useLocation();
  return (
    <RouteErrorBoundary key={pathname}>
      <Suspense fallback={<RouteSuspenseFallback />}>
        <Routes>
          <Route path={ROUTE_PATHS.HOME} element={<HomePage />} />
          <Route path={ROUTE_PATHS.ANALYZE} element={<AnalyzePage />} />
          <Route path={ROUTE_PATHS.REVIEW} element={<ReviewPage />} />
          <Route path={ROUTE_PATHS.PROGRESS} element={<ProgressPage />} />
          <Route path={ROUTE_PATHS.REPORT} element={<ReportPage />} />
          <Route path={ROUTE_PATHS.REPORT_EXPIRED} element={<ReportExpiredPage />} />
          <Route path={ROUTE_PATHS.TAILORED_RESUME} element={<TailoredResumePage />} />
          <Route path={ROUTE_PATHS.INTERVIEW} element={<InterviewPage />} />
          <Route path={ROUTE_PATHS.SKILL_GRAPH} element={<SkillGraphPage />} />
          <Route path={ROUTE_PATHS.RESOURCES} element={<ResourcesPage />} />
          <Route path={ROUTE_PATHS.RESOURCES_SKILL} element={<ResourcesPage />} />
          <Route path={ROUTE_PATHS.ABOUT} element={<AboutPage />} />
          <Route path={ROUTE_PATHS.PRIVACY} element={<PrivacyPage />} />
          <Route path={ROUTE_PATHS.TERMS} element={<TermsPage />} />
          <Route path={ROUTE_PATHS.ERROR} element={<ErrorPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <RouteLoader />
        <RoutedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
