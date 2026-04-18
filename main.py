from __future__ import annotations

import random
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from prompts import PROMPTS

app = FastAPI(title="Promt of Fun")

BASE_DIR = Path(__file__).parent
STATIC_DIR = BASE_DIR / "static"

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/prompt")
def get_random_prompt() -> dict:
    prompt = random.choice(PROMPTS)
    return {"prompt": prompt, "total": len(PROMPTS)}
