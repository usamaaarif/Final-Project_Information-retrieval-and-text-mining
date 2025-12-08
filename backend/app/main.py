from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import router
from app.api.debug import router as debug_router
from app.core.indexing import indexer
import uvicorn

app = FastAPI(title="IR System API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include router
app.include_router(router, prefix="/api")
app.include_router(debug_router, prefix="/api/debug")

@app.on_event("startup")
async def startup_event():
    # Initialize index on startup
    indexer.initialize()

@app.get("/")
async def root():
    return {"message": "IR System API is running"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
