import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTE_PATHS } from '@/config/routes';
import { HomePage } from '@/pages/HomePage';
import { AnalyzePage } from '@/pages/AnalyzePage';
import { ReviewPage } from '@/pages/ReviewPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { ReportPage } from '@/pages/ReportPage';
import { TailoredResumePage } from '@/pages/TailoredResumePage';
import { InterviewPage } from '@/pages/InterviewPage';
import { SkillGraphPage } from '@/pages/SkillGraphPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTE_PATHS.HOME} element={<HomePage />} />
        <Route path={ROUTE_PATHS.ANALYZE} element={<AnalyzePage />} />
        <Route path={ROUTE_PATHS.REVIEW} element={<ReviewPage />} />
        <Route path={ROUTE_PATHS.PROGRESS} element={<ProgressPage />} />
        <Route path={ROUTE_PATHS.REPORT} element={<ReportPage />} />
        <Route path={ROUTE_PATHS.TAILORED_RESUME} element={<TailoredResumePage />} />
        <Route path={ROUTE_PATHS.INTERVIEW} element={<InterviewPage />} />
        <Route path={ROUTE_PATHS.SKILL_GRAPH} element={<SkillGraphPage />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
