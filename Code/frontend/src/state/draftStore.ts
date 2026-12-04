/**
 * Ephemeral in-memory File holder across `/analyze` <-> `/review` SPA routes.
 * Keeps `File` instances intact without serializing binaries to `sessionStorage`.
 */
export interface DraftFilesState {
  resumeFile: File | null;
  jdScreenshots: File[];
  jdPdf: File | null;
  rawResumeText?: string;
  reviewedJdText?: string;
}

const state: DraftFilesState = {
  resumeFile: null,
  jdScreenshots: [],
  jdPdf: null,
  rawResumeText: undefined,
  reviewedJdText: undefined,
};

export function getDraftFiles(): DraftFilesState {
  return state;
}

export function setDraftFiles(patch: Partial<DraftFilesState>): void {
  if ('resumeFile' in patch) state.resumeFile = patch.resumeFile ?? null;
  if ('jdScreenshots' in patch) state.jdScreenshots = patch.jdScreenshots ?? [];
  if ('jdPdf' in patch) state.jdPdf = patch.jdPdf ?? null;
  if ('rawResumeText' in patch) state.rawResumeText = patch.rawResumeText;
  if ('reviewedJdText' in patch) state.reviewedJdText = patch.reviewedJdText;
}

export function clearDraftFiles(): void {
  state.resumeFile = null;
  state.jdScreenshots = [];
  state.jdPdf = null;
  state.rawResumeText = undefined;
  state.reviewedJdText = undefined;
}
