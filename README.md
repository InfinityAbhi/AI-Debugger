# AI Debugger

An AI-powered code debugging tool that analyzes your code, identifies bugs, provides fixes, and offers suggestions — powered by Google Gemini.

![React](https://img.shields.io/badge/React-18-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green) ![Gemini](https://img.shields.io/badge/Gemini-1.5--Flash-orange)

## Features

- **Paste & Debug** — Paste any code and get instant AI analysis
- **Multi-language Support** — Python, JavaScript, TypeScript, Java, C++, C, Go, Rust
- **3 Feedback Modes:**
  - **Normal** — Clear, helpful debugging
  - **Brutal Mode** — Roasts your bad code while fixing it
  - **Interview Mode** — Feedback as if from a tech interviewer
- **Copy Fixed Code** — One-click copy of the corrected version
- **Clean Dark UI** — Developer-friendly interface

## Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | React + TypeScript (Vite) |
| Backend  | Python + FastAPI    |
| AI       | Google Gemini 1.5 Flash |

## Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Add your Gemini API key to .env
uvicorn main:app --reload
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Create a new API key
3. Add it to `backend/.env`

## Project Structure

```
ai-debugger/
├── backend/
│   ├── main.py              # FastAPI server + Gemini integration
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Main app component
│   │   ├── App.css           # All styles
│   │   └── components/
│   │       ├── Header.tsx
│   │       ├── CodeInput.tsx  # Code editor + controls
│   │       └── DebugOutput.tsx # Results display
│   └── package.json
└── README.md
```

## License

MIT
