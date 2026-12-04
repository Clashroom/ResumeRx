# ResumeRx

AI-powered resume analysis, skill-gap detection, learning roadmap, and tailored resume assistant.

## Folder Structure

```text
Code/
├── frontend/          # React + TypeScript + Vite + Tailwind CSS v4
├── backend/           # FastAPI + multi-agent analysis pipeline
│   ├── app/
│   │   ├── agents/    # JD Analyst, Resume Parser, Gap Analyzer, Critic, Resource Finder, Tailor
│   │   ├── api/       # FastAPI route handlers
│   │   ├── core/      # App configuration & settings
│   │   ├── schemas/   # Pydantic request/response models
│   │   └── services/  # OCR, PDF parsing, storage helpers
│   ├── tests/         # Backend unit & integration tests
│   └── uploads/       # Temporary uploaded resumes/JDs (gitignored)
├── datasets/          # Datasets for evaluation, taxonomy, and samples
│   ├── raw/           # Raw source datasets (gitignored)
│   ├── processed/     # Cleaned/transformed datasets (gitignored)
│   ├── samples/       # Small sample resumes & job descriptions
│   └── taxonomy/      # Skill & role taxonomy references
├── scripts/           # Helper scripts (dataset prep, dev utilities)
├── docs/              # Architecture & API documentation
├── .env.example       # Environment variable template
├── .env               # Local environment variables (gitignored)
└── .gitignore         # Git ignore rules
```

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```
