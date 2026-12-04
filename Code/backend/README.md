# ResumeRx Backend

FastAPI backend powering document ingestion (OCR/PDF), the multi-agent resume analysis pipeline, and report generation.

## Setup

```bash
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```
