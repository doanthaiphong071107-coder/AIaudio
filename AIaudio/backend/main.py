from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.routes import router

app = FastAPI()

# CORS (optional but fine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routes FIRST
app.include_router(router)

# Frontend LAST
app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")
