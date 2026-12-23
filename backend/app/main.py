from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from . import models
from .routes import router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="TaskFlow API", version="1.0.0", description="REST API for TaskFlow mobile app")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this list before production deployment.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(router)

@app.get("/health")
def health():
    return {"status": "ok"}
