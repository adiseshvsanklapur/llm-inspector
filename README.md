# LLM Inspector: Hypothesis-Driven Model Evaluation

[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/react-18.0+-61DAFB.svg)](https://reactjs.org/)
[![Ollama](https://img.shields.io/badge/ollama-local-black.svg)](https://ollama.com/)

> A research-grade evaluation platform demonstrating engineering discipline in Large Language Model (LLM) development.

## Overview

This project transforms ad-hoc prompt testing into a comprehensive research platform that enforces hypothesis-driven development, rigorous evaluation, and honest documentation of model performance.

## Quick Start

```bash
# 1. Start Backend
cd server
pip install -r requirements.txt
uvicorn main:app --reload

# 2. Start Frontend
cd client
npm install
npm run dev
```

## Project Highlights
### Evaluation Rigor
- **LLM-as-a-Judge**: Automated scoring system using a reference model to grade outputs on a 1-10 scale.
- **Bulk Processing**: Batch testing capabilities to move beyond anecdotal "vibes-based" evaluation.
- **Latency Tracking**: Precise measurement of inference time for performance profiling.

### Production-Quality Architecture
- **Local-First Design**: Zero-dependency inference using Ollama (privacy-preserving).
- **Full-Stack Monorepo**: Clean separation of concerns (FastAPI backend, React frontend).
- **Persistent State**: History tracking to enable longitudinal analysis of prompt improvement.

## Project Structure

```
LLM-Inspector/
├── client/                 # React Frontend
│   ├── src/pages/         # Inspector, BulkEval, History
│   └── src/components/    # Reusable UI components
├── server/                 # FastAPI Backend
│   ├── api/               # REST endpoints
│   ├── services/          # LLM & Evaluator logic
│   └── models.py          # Pydantic schemas
```

## Key Features

### 1. The Inspector
Real-time, interactive testing of prompts. Instant feedback loop with automated grading and explanation.

![Inspector Screenshot](client/public/assets/images/inspector.png)
*Real-time evaluation with LLM-as-a-Judge scoring*

### 2. Bulk Evaluation
Batch processing pipeline for dataset benchmarking. Allows for statistical validation of prompt changes.

![Bulk Eval Screenshot](client/public/assets/images/bulk_eval.png)
*Batch processing of multiple prompts with side-by-side metrics*

### 3. History & Persistence
Longitudinal tracking of all experiments. Enables "Iterative Prompt Engineering" by comparing different model performances.

![History Screenshot](client/public/assets/images/history.png)
*Searchable history of all past evaluations*

## Technical Stack

- **Backend**: Python 3.10, FastAPI, Pydantic
- **Frontend**: React, Vite, TailwindCSS, Lucide Icons
- **AI/ML**: Ollama (Local Inference), Llama 3.2, Mistral
- **Storage**: In-memory