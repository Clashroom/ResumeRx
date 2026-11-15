import type { FinalReport, AgentEvent } from '@/types/schema';
import { MOCK_FINAL_REPORT, MOCK_AGENT_EVENTS } from '@/mock';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'; // Defaults to true for MVP demo

export interface ExtractResponse {
  text: string;
  confidence: number;
  word_count: number;
}

export interface AnalyzeResponse {
  job_id: string;
}

export const api = {
  /**
   * POST /api/extract
   * Sends scanned PDFs or screenshot images for OCR extraction
   */
  async extractText(files: File[]): Promise<ExtractResponse> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 800));
      return {
        text: `Acme Cloud Systems — Senior Full-Stack Engineer\n\nAbout the Role:\nWe are looking for an experienced Senior Full-Stack Engineer to architect our next-generation cloud infrastructure.\n\nRequirements:\n• 5+ years building performant web applications with modern React and strict TypeScript.\n• Deep relational schema design experience, query optimization, and connection pooling in Postgres.\n• Design distributed event-driven systems handling high-concurrency background workflows.\n• Containerized multi-stage builds and automated deployment workflows (Docker).\n• Manage deployment manifests, ingress controllers, and autoscaling across multi-tenant K8s clusters (Kubernetes).\n• Experience authoring GitHub Actions workflows and maintaining unit/integration test coverage.\n• In-memory caching patterns, invalidation strategies, and pub/sub message brokers (Redis).`,
        confidence: 0.94,
        word_count: 108,
      };
    }

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    const response = await fetch(`${API_BASE_URL}/api/extract`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) throw new Error(`Extract failed with status ${response.status}`);
    return response.json();
  },

  /**
   * POST /api/analyze
   * Initiates multi-agent analysis pipeline
   */
  async startAnalyze(payload: {
    resume_file?: File;
    resume_text?: string;
    jd_text: string;
  }): Promise<AnalyzeResponse> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 500));
      return { job_id: 'job-demo-123' };
    }

    const formData = new FormData();
    if (payload.resume_file) {
      formData.append('resume_file', payload.resume_file);
    } else if (payload.resume_text) {
      formData.append('resume_text', payload.resume_text);
    }
    formData.append('jd_text', payload.jd_text);

    const response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) throw new Error(`Analysis submission failed: ${response.status}`);
    return response.json();
  },

  /**
   * Connects to SSE stream or simulates stream for /jobs/:id/events
   */
  subscribeToJobEvents(
    jobId: string,
    onEvent: (event: AgentEvent) => void,
    onError: (err: Error) => void,
    onComplete: (reportId: string) => void
  ): () => void {
    if (USE_MOCK) {
      let isCancelled = false;
      const timers: ReturnType<typeof setTimeout>[] = [];

      MOCK_AGENT_EVENTS.forEach((mockEvt, index) => {
        const timer = setTimeout(() => {
          if (isCancelled) return;
          const fullEvt: AgentEvent = {
            ...mockEvt,
            job_id: jobId,
          };
          onEvent(fullEvt);
          if (mockEvt.report_id) {
            onComplete(mockEvt.report_id);
          }
        }, (index + 1) * 1100);
        timers.push(timer);
      });

      return () => {
        isCancelled = true;
        timers.forEach(clearTimeout);
      };
    }

    const eventSource = new EventSource(`${API_BASE_URL}/api/jobs/${jobId}/events`);

    eventSource.onmessage = (event) => {
      try {
        const data: AgentEvent = JSON.parse(event.data);
        onEvent(data);
        if (data.report_id) {
          eventSource.close();
          onComplete(data.report_id);
        }
      } catch (e) {
        onError(e as Error);
      }
    };

    eventSource.onerror = () => {
      onError(new Error('EventSource failed connection'));
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  },

  /**
   * GET /api/reports/{id}
   */
  async getReport(reportId: string): Promise<FinalReport> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return {
        ...MOCK_FINAL_REPORT,
        id: reportId,
      };
    }

    const response = await fetch(`${API_BASE_URL}/api/reports/${reportId}`);
    if (!response.ok) throw new Error(`Failed to fetch report: ${response.status}`);
    return response.json();
  },

  /**
   * DELETE /api/reports/{id}
   */
  async deleteReport(reportId: string): Promise<boolean> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 300));
      return true;
    }

    const response = await fetch(`${API_BASE_URL}/api/reports/${reportId}`, {
      method: 'DELETE',
    });
    return response.ok;
  },
};
