# AI-Powered Supervisor Feedback Analyzer

An AI-powered performance analysis platform that analyzes supervisor feedback transcripts using a locally running LLM (Ollama + Llama 3.2) and generates structured psychological and KPI-based assessments.

Built as part of the DeepThought CultureTech Role Simulation Assignment.

---

# Project Overview

This project helps analyze supervisor feedback transcripts and converts unstructured textual feedback into structured insights such as:

* Performance score
* Evidence extraction
* KPI mapping
* Gap analysis
* Follow-up questions

The system uses:

* React frontend
* Node.js + Express backend
* Ollama local LLM integration
* Prompt engineering
* Hallucination guardrails
* KPI validation filtering

---

# Features

## AI-Powered Transcript Analysis

* Uses Ollama with Llama 3.2 locally
* Converts raw feedback into structured JSON output
* Generates performance insights automatically

## Structured Dashboard UI

Displays:

* Overall performance score
* Evidence extracted from transcript
* KPI mapping
* Gap analysis
* Suggested follow-up questions

## Hallucination Guardrails

Implemented multiple AI safety and validation layers:

* Strict JSON schema prompting
* KPI whitelist validation
* Backend filtering for invalid KPIs
* Negative prompting
* Output structure enforcement
* Fallback handling

## Sample Transcript Testing

Includes prebuilt sample transcript buttons for fast testing and demonstrations.

## Premium UI/UX

* Dark modern dashboard
* Glassmorphism UI
* Gradient background
* Animated loading states
* Responsive layout
* Low eye strain color palette

---

# Complete Tech Stack Used

* React.js
* Tailwind CSS
* Axios
* Vite
* Node.js
* Express.js
* REST APIs
* Ollama
* Llama 3.2
* Prompt Engineering
* JSON Structured Output
* JavaScript (ES6)
* npm
* Git
* GitHub
* VS Code

# Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Axios
* Vite

## Backend

* Node.js
* Express.js
* CORS
* REST API Architecture

## AI/LLM

* Ollama
* Llama 3.2
* Prompt Engineering
* JSON Structured Output

---

## Additional Tools & Libraries

* JavaScript (ES6)
* npm
* Git & GitHub
* VS Code

# Project Structure

```bash
supervisor-feedback-analyzer/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── prompts/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── assets/
├── screenshots/
├── README.md
└── .gitignore
```

---

# Architecture Flow

```bash
Supervisor Transcript
        ↓
Prompt Engineering
        ↓
Ollama (Llama 3.2)
        ↓
Structured JSON Output
        ↓
Backend Validation Guardrails
        ↓
Frontend Dashboard Rendering
```

---

# AI Hallucination Control

One of the main goals of this project was reducing AI hallucinations and improving reliability.

## Problems Observed

During experimentation, the AI sometimes:

* Generated invalid KPIs
* Returned inconsistent structures
* Added extra explanations outside JSON
* Produced weak reasoning

## Guardrails Implemented

### 1. Strict Prompt Engineering

Used highly structured prompts with:

* JSON schema rules
* KPI constraints
* scoring instructions
* negative prompting

### 2. KPI Whitelist Validation

Allowed only these KPIs:

* Lead Generation
* Lead Conversion
* Upselling
* Cross-selling
* NPS
* PAT
* TAT
* Quality

### 3. Backend Validation Layer

Added backend filtering to:

* remove hallucinated KPIs
* validate response structure
* enforce allowed values

### 4. Negative Prompting

Used instructions such as:

* “Do not invent KPIs”
* “Return only valid JSON”
* “Do not output extra explanations”

---

# Sample Output

## Input Transcript

```text
Karthik is very sincere and reliable. He maintains production tracking daily and sends updates every evening. He also helped reduce cycle time by suggesting layout improvements near CNC machines. However, he usually follows instructions and rarely pushes back with alternative ideas.
```

## Output

```json
{
  "score": {
    "value": 6,
    "label": "Reliable Executor"
  },
  "evidence": [
    {
      "quote": "He maintains production tracking daily",
      "signal": "positive"
    }
  ],
  "gaps": [
    "Lack of systems building"
  ]
}
```

---

# Installation & Setup

## 1. Clone Repository

```bash
git clone <your-repository-link>
```

---

## 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd backend
npm install
```

---

# Ollama Setup

## Install Ollama

Download from:

[https://ollama.com](https://ollama.com)

---

## Pull Llama 3.2 Model

```bash
ollama run llama3.2
```

Keep Ollama running in background.

---

# Run Project

## Start Backend

```bash
cd backend
npm run dev
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

---

# Learning Outcomes

Through this project I learned:

* Prompt engineering
* Local LLM integration
* AI hallucination control
* Backend validation strategies
* Structured AI workflows
* Full stack AI application development
* Experimentation and iterative improvement

---

# Assignment Context

This project was built as part of the DeepThought CultureTech Role Simulation Assignment.

The assignment focused on:

* Scientific execution
* AI experimentation
* Hallucination handling
* Structured reasoning
* Question → Hypothesis → Experiment workflow

---

# Author

Dhruv Mayank
