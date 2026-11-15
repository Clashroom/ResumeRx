# ResumeRx Frontend Development Progress & Checkpoint System

**Repository Target:** `L:\Clashroom\ResumeRX\Code\frontend`  
**Design Document:** `L:\Clashroom\ResumeRX\Resources\ResumeRx Frontend Design Doc.pdf`  
**Design Language:** Modern Swiss (12-column grid, 1200px max width, Inter typography, Coral `#F4503E` accent, `#0A0A0A` ink, hairline rules, flat honest layout)  
**Primary Principle:** *"The report must be understandable in 10 seconds."*

---

## 📌 Checkpoint Methodology & Rollback Protocol

Each screen and architectural milestone is treated as an isolated checkpoint with an associated Git tag. If any screen outcome deviates from expectations or requires redesign, the project can be safely restored to the last verified checkpoint without losing earlier work.

### How to Rollback to a Checkpoint
```bash
# View list of all checkpoints
git tag -l

# To inspect a checkpoint without altering history (detached HEAD):
git checkout checkpoint-<id>

# To completely roll back branch to a saved checkpoint:
git reset --hard checkpoint-<id>
```

---

## 🚀 Checkpoint Master Tracking Matrix

| Checkpoint | Target Screen / Module | Route | Status | Deliverables & Scope | Git Tag |
|---|---|---|---|---|---|
| **CP-0** | **Project Architecture & Literals Config** | Global | **COMPLETED** | Folder structure, Vite+React+TS, Tailwind v4 tokens, `src/config/content.ts`, Data schemas, Mock API | `checkpoint-0-setup` |
| **CP-1** | **Base Design System Components** | Global | **Next** | Modern Swiss buttons (black pill, coral hero CTA), Chips (accent-soft skill pills, status pills with icons), Hairline Card, ScoreGauge (SVG ring), Wordmark | `checkpoint-1-base-components` |
| **CP-2** | **Screen 0: Home Hero** | `/` | Pending | Exact match to reference image: Header/Nav, 7-col hero typography, Coral CTA, 5-col Product Preview Card (87% gauge, skill tags, resources, tilted JD card), 4-col bottom feature strip | `checkpoint-2-home-hero` |
| **CP-3** | **Screen 1: Upload** | `/analyze` | Pending | Two-panel layout (01 Resume drag-and-drop/paste toggle, 02 JD tabs: Paste text, Screenshots with reorderable thumbnails, PDF), client validation, privacy notice | `checkpoint-3-upload` |
| **CP-4** | **Screen 2: Review OCR** | `/review` | Pending | OCR confidence warning banner, large editable text area, source document thumbnails for comparison, fallback manual paste prompt, confirm button | `checkpoint-4-review` |
| **CP-5** | **Screen 3: Progress Pipeline** | `/jobs/:id` | Pending | Live agent execution pipeline (JD Analyst, Resume Parser, Gap Analyzer, Critic, Resource Finder, Tailor, Final Merge), parallel states, retry backoff | `checkpoint-5-progress` |
| **CP-6** | **Screen 4: Report Dashboard** | `/reports/:id` | Pending | 10-second top band (0-100 gauge, verdict, score delta, CTAs), Skill Gap breakdown table with evidence inspection, Strengths/Weaknesses cards, Learning Roadmap | `checkpoint-6-report` |
| **CP-7** | **Screen 5: Tailored Resume (Diff)** | `/reports/:id/resume` | Pending | Side-by-side & combined diff toggle, addition/removal highlighting, honesty flags ("Docker: add only if you have actually used this"), change log, copy/download | `checkpoint-7-tailored-resume` |
| **CP-8** | **Screen 6 & 7: Interview & Graph** | `/reports/:id/interview`<br/>`/reports/:id/graph` | Pending | Targeted question cards with expandable answer hints; React Flow skill network with central role node, evidence side panel | `checkpoint-8-interview-graph` |
| **CP-9** | **End-to-End API Wire-up & Polish** | All | Pending | Toggle switch to FastAPI backend, error boundaries, skeleton loaders, WCAG AA contrast audit, mobile 375px responsive check | `checkpoint-9-api-wireup` |

---

## 📂 Active Folder Structure (Established in CP-0)

```
L:\Clashroom\ResumeRX\Code\frontend\
├── index.html                   # HTML entry point with Inter & Inter Tight fonts
├── package.json                 # Dependencies (React 19, Tailwind v4, Lucide, React Router, React Flow)
├── vite.config.ts               # Vite configuration with @tailwindcss/vite and @/* alias
├── tsconfig.app.json            # Strict TypeScript configuration with @/* paths
├── PROGRESS.md                  # Checkpoint tracking and rollback registry
├── src/
│   ├── api/
│   │   ├── client.ts            # API client with USE_MOCK fallback toggle for 100% unblocked demo
│   │   └── index.ts
│   ├── config/
│   │   ├── content.ts           # ★ MASTER LITERALS CONFIG (Headings, buttons, labels, tags, errors)
│   │   ├── routes.ts            # Application route constants and paths
│   │   ├── tokens.ts            # Modern Swiss design tokens (colors, typography scales, layout)
│   │   └── index.ts
│   ├── types/
│   │   ├── schema.ts            # Full data contracts (FinalReport, GapReport, ParsedResume, ParsedJD, AgentEvent)
│   │   └── index.ts
│   ├── mock/
│   │   ├── finalReport.json     # Complete realistic mock report matching Section 5 schema
│   │   ├── mockEvents.ts        # Simulated SSE events for agent pipeline progression
│   │   └── index.ts
│   ├── components/
│   │   ├── base/                # Foundational atoms: Button, Chip, ScoreGauge, Card, Wordmark
│   │   ├── layout/              # Structural chrome: Navbar, Footer, SwissContainer
│   │   ├── hero/                # Screen 0 components: HeroPreviewCard, FeaturePillars, GeometricBackground
│   │   ├── upload/              # Screen 1 components: ResumeDropzone, JdInputTabs, FilePreview
│   │   ├── review/              # Screen 2 components: OcrEditor, ThumbnailStrip
│   │   ├── progress/            # Screen 3 components: AgentPipeline, AgentStepRow
│   │   ├── report/              # Screen 4 components: TopBand, SkillGapTable, CritiqueSection, Roadmap
│   │   ├── diff/                # Screen 5 components: DiffViewer, HonestyFlags, ChangeList
│   │   ├── interview/           # Screen 6 components: QuestionCard, HintAccordion
│   │   └── graph/               # Screen 7 components: SkillGraphView (React Flow)
│   ├── hooks/                   # Custom hooks: useJobEvents, useReport
│   ├── pages/                   # Top-level screen components matching the App Map
│   ├── utils/
│   │   └── cn.ts                # Centralized clsx + tailwind-merge helper
│   ├── index.css                # Tailwind v4 @theme, Modern Swiss color variables & hairline utilities
│   ├── App.tsx                  # Router integration
│   └── main.tsx                 # React DOM mount point
```

---

## 📝 Checkpoint 0 Verification & Summary

- **Objective:** Create the folder structure and configuration file where we can easily change literals such as headings, button texts, etc. of the pages.
- **Completed Deliverables:**
  1. Scaffolded React + TypeScript + Vite project at `L:\Clashroom\ResumeRX\Code\frontend`.
  2. Configured Tailwind CSS v4 with `@tailwindcss/vite` and exact Modern Swiss design tokens (`ink`, `paper`, `mist`, `rule`, `muted`, `accent`, `accent-soft`, `ok`, `warn`, `bad`).
  3. Created `src/config/content.ts` with comprehensive coverage of all UI copy, headings, button labels, badge texts, placeholders, step indicators, agent pipeline descriptions, table columns, honesty notes, and error strings.
  4. Created `src/types/schema.ts` defining strict TypeScript interfaces matching Sections 5 & 6 of the Design Doc and Implementation Plan.
  5. Created `src/mock/finalReport.json` and `src/mock/mockEvents.ts` for instantaneous, unblocked UI development.
  6. Created `src/api/client.ts` implementing the API contract with built-in mock fallback.
  7. Created `src/utils/cn.ts` combining `clsx` and `tailwind-merge` for safe class overrides.
  8. Created `PROGRESS.md` with the Checkpoint System and rollback documentation.
  9. Verified TypeScript build (`npm run build`) runs cleanly with zero errors.
