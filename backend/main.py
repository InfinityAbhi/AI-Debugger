import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = FastAPI(title="AI Debugger API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)


class DebugRequest(BaseModel):
    code: str
    language: str = "python"
    mode: str = "normal"  # "normal", "brutal", "interview"


class DebugResponse(BaseModel):
    explanation: str
    fixed_code: str
    suggestions: list[str]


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
    suggestions = []

    sections = text.split("## ")
    for section in sections:
        if section.startswith("Explanation"):
            explanation = section.replace("Explanation", "", 1).strip()
        elif section.startswith("Fixed Code"):
            lines = section.split("\n")
            code_lines = []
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


@app.post("/debug", response_model=DebugResponse)
async def debug_code(request: DebugRequest):
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not configured")

    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty")

    prompt = build_prompt(request.code, request.language, request.mode)

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        return parse_response(response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini API error: {str(e)}")


@app.get("/health")
async def health():
    return {"status": "ok", "api_configured": bool(api_key)}
