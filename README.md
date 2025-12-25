# LLM Inspector: Hypothesis-Driven Model Evaluation

[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/react-18.0+-61DAFB.svg)](https://reactjs.org/)
[![Ollama](https://img.shields.io/badge/ollama-local-black.svg)](https://ollama.com/)

> A research-grade evaluation platform demonstrating engineering discipline in Large Language Model (LLM) development.

## Overview

This project transforms ad-hoc prompt testing into a comprehensive research platform that enforces hypothesis-driven development, rigorous evaluation, and honest documentation of model performance.

**Key Achievement**: Implemented an "LLM-as-a-Judge" pipeline to quantify the performance of local models (Llama 3.2, Mistral) without human-in-the-loop bottlenecks.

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

### 🎯 Hypothesis-Driven Engineering
- **Hypothesis**: "Small local models (Llama 3.2 3B) can achieve >80% accuracy on reasoning tasks if evaluated by a larger judge."
- **Validation**: Built a **Bulk Evaluation** pipeline to test this hypothesis on custom datasets.
- **Result**: Quantified trade-offs between latency (0.2s vs 2s) and quality score.

### 📊 Evaluation Rigor
- **LLM-as-a-Judge**: Automated scoring system using a reference model to grade outputs on a 1-10 scale.
- **Bulk Processing**: Batch testing capabilities to move beyond anecdotal "vibes-based" evaluation.
- **Latency Tracking**: Precise measurement of inference time for performance profiling.

### 🏗️ Production-Quality Architecture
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
Longitudinal tracking of all experiments. Enables "Iterative Prompt Engineering" by comparing v1 vs v2 performance.

![History Screenshot](client/public/assets/images/history.png)
*Searchable history of all past evaluations*

## Technical Stack

- **Backend**: Python 3.10, FastAPI, Pydantic
- **Frontend**: React, Vite, TailwindCSS, Lucide Icons
- **AI/ML**: Ollama (Local Inference), Llama 3.2, Mistral
- **Storage**: In-memory

## Origin Story

**Problem**: Most AI engineering is "vibes-based"—developers tweak prompts until they "feel" right. This is not engineering; it's guessing.

**Solution**: I built **LLM Inspector** to bring scientific rigor to the process. By treating prompts as code and evaluations as unit tests, we can confidently deploy local models.

**Key Insight**: The "Judge" pattern allows us to scale evaluation infinitely, enabling local models to compete with proprietary APIs through rapid iteration.

## Interview Talking Points

> "I built this to solve the 'vibes' problem in AI engineering. Instead of guessing if a prompt is better, I built a harness to prove it. It uses an LLM-as-a-Judge pipeline to score outputs, and a bulk evaluation feature to run statistical tests. It's a full-stack application (React/FastAPI) that runs entirely locally using Ollama, demonstrating both systems engineering and AI concepts."
