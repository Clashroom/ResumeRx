import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ROUTE_PATHS } from '@/config/routes';
import { HomePage } from '@/pages/HomePage';
import { AnalyzePage } from '@/pages/AnalyzePage';
import { ReviewPage } from '@/pages/ReviewPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { ReportPage } from '@/pages/ReportPage';
import { TailoredResumePage } from '@/pages/TailoredResumePage';
import { InterviewPage } from '@/pages/InterviewPage';
import { SkillGraphPage } from '@/pages/SkillGraphPage';
import { ResourcesPage } from '@/pages/ResourcesPage';
import { AboutPage } from '@/pages/AboutPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { NotFoundPage, ReportExpiredPage, ErrorPage } from '@/pages/SystemPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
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
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
