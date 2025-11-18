from pydantic import BaseModel
from typing import List, Optional

class QueryRequest(BaseModel):
    query: str
    requires_context: Optional[bool] = True

class CacheResult(BaseModel):
    complexity: str
    modelSelected: str
    batchGroup: int
    estimatedCost: float
    cacheHit: bool

class RAGSource(BaseModel):
    title: str
    score: float

class RAGResult(BaseModel):
    documentsRetrieved: int
    vectorSearchScore: float
    keywordBoost: bool
    reranked: bool
    sources: List[RAGSource]

class ComputeResult(BaseModel):
    provider: str
    region: str
    instanceType: str
    executionTime: float
    costReduction: int

class ProcessResponse(BaseModel):
    cache: CacheResult
    rag: RAGResult
    compute: ComputeResult
    finalResponse: str
    timestamp: str
