import finalReportData from './finalReport.json';
import type { FinalReport } from '@/types/schema';

export const MOCK_FINAL_REPORT: FinalReport = finalReportData as unknown as FinalReport;
export * from './mockEvents';
export * from './resourcesLibrary';
