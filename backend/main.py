import os
import time
from collections import defaultdict
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, field_validator
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS", "http://localhost:5173"
).split(",")

MAX_CODE_LENGTH = 10_000
RATE_LIMIT_REQUESTS = 10
RATE_LIMIT_WINDOW = 60  # seconds

app = FastAPI(title="AI Debugger API", docs_url=None, redoc_url=None)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

# Simple in-memory rate limiter
rate_limit_store: dict[str, list[float]] = defaultdict(list)

ALLOWED_LANGUAGES = {"python", "javascript", "typescript", "java", "cpp", "c", "go", "rust"}
ALLOWED_MODES = {"normal", "brutal", "interview"}


class DebugRequest(BaseModel):
    code: str
    language: str = "python"
    mode: str = "normal"

    @field_validator("code")
    @classmethod
    def code_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Code cannot be empty")
        if len(v) > MAX_CODE_LENGTH:
            raise ValueError(f"Code exceeds maximum length of {MAX_CODE_LENGTH} characters")
        return v

    @field_validator("language")
    @classmethod
    def valid_language(cls, v: str) -> str:
        if v not in ALLOWED_LANGUAGES:
            raise ValueError(f"Unsupported language: {v}")
        return v

    @field_validator("mode")
    @classmethod
    def valid_mode(cls, v: str) -> str:
        if v not in ALLOWED_MODES:
            raise ValueError(f"Unsupported mode: {v}")
        return v


class DebugResponse(BaseModel):
    explanation: str
    fixed_code: str
    suggestions: list[str]


def check_rate_limit(client_ip: str) -> None:
    now = time.time()
    timestamps = rate_limit_store[client_ip]
    rate_limit_store[client_ip] = [t for t in timestamps if now - t < RATE_LIMIT_WINDOW]
    if len(rate_limit_store[client_ip]) >= RATE_LIMIT_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail=f"Rate limit exceeded. Max {RATE_LIMIT_REQUESTS} requests per {RATE_LIMIT_WINDOW}s.",
        )
    rate_limit_store[client_ip].append(now)


def build_prompt(code: str, language: str, mode: str) -> str:
    base = f"""Analyze the following {language} code for bugs and issues.

Code:
```{language}
{code}
```

Respond in this exact format:

## Explanation
<Clearly explain what bugs or issues exist in the code>

## Fixed Code
```{language}
<Provide the corrected version of the code>
```

## Suggestions
- <suggestion 1>
- <suggestion 2>
- <suggestion 3>
"""

    if mode == "brutal":
        base = f"""You are a brutally honest senior developer doing a code review. Be savage but helpful. Roast the bad practices while explaining what's wrong.

{base}

Be harsh, funny, and direct. Use sarcasm. But still provide genuinely helpful fixes."""

    elif mode == "interview":
        base = f"""You are a technical interviewer at a top tech company. Analyze this code as if the candidate just wrote it in an interview. Give structured feedback on what they did wrong and how it would affect their interview score.

{base}

Frame feedback as interview-style: "A strong candidate would have..." or "This shows a gap in understanding of..." """

    return base


def parse_response(text: str) -> DebugResponse:
    explanation = ""
    fixed_code = ""
    suggestions: list[str] = []

    sections = text.split("## ")
    for section in sections:
        if section.startswith("Explanation"):
            explanation = section.replace("Explanation", "", 1).strip()
        elif section.startswith("Fixed Code"):
            lines = section.split("\n")
            code_lines: list[str] = []
            in_code = False
            for line in lines:
                if line.startswith("```") and not in_code:
                    in_code = True
                    continue
                elif line.startswith("```") and in_code:
                    in_code = False
                    continue
                if in_code:
                    code_lines.append(line)
            fixed_code = "\n".join(code_lines)
        elif section.startswith("Suggestions"):
            content = section.replace("Suggestions", "", 1).strip()
            for line in content.split("\n"):
                line = line.strip()
                if line.startswith("- "):
                    suggestions.append(line[2:])
                elif line.startswith("* "):
                    suggestions.append(line[2:])

    return DebugResponse(
        explanation=explanation or "No issues found.",
        fixed_code=fixed_code or "No changes needed.",
        suggestions=suggestions or ["Code looks good!"],
    )


@app.post("/api/debug", response_model=DebugResponse)
async def debug_code(request: DebugRequest, raw_request: Request):
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not configured")

    client_ip = raw_request.client.host if raw_request.client else "unknown"
    check_rate_limit(client_ip)

    prompt = build_prompt(request.code, request.language, request.mode)

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        return parse_response(response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")


@app.get("/api/health")
async def health():
    return {"status": "ok", "api_configured": bool(api_key)}
