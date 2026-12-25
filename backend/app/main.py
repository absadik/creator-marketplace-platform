from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Creator Marketplace API",
    description="Backend API for the managed creator advertising marketplace.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "ok",
        "service": "creator-marketplace-api",
        "version": "0.1.0",
    }

@app.get("/", tags=["Root"])
async def root():
    return {
        "message": "Creator Marketplace API is running.",
        "docs": "/docs",
    }
    
