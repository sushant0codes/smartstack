from fastapi.middleware.cors import CORSMiddleware 
from fastapi import FastAPI, HTTPException
from .schemas import ProcessResponse, QueryRequest
from .services import process_pipeline

app = FastAPI(
    title="SmartStack Demo API",
    version="1.0",
    description="Backend API for SmartStack Demo - Query Optimization, RAG Retrieval, and SmartCompute Simulation"
)
# -----------------------------
# CORS MIDDLEWARE
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
) 
# -----------------------------
# MAIN ENDPOINT
# -----------------------------
@app.post("/api/process_query", response_model=ProcessResponse)
async def process_query(req: QueryRequest):
    if not req.query.strip():
        raise HTTPException(status_code=400, detail="query is empty")
    
    result = await process_pipeline(req.query, req.requires_context)
    return result

# -----------------------------
# HEALTH CHECK ENDPOINT
# -----------------------------
@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "time": __import__("datetime").datetime.utcnow().isoformat()
    }

# -----------------------------
# DEVELOPMENT ENTRYPOINT
# -----------------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
