from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from pydantic import BaseModel
from typing import List, Optional
from app.core.retrieval import retriever
from app.core.indexing import indexer
from app.core.summarization import summarizer
from app.core.utils import extract_text_from_pdf

router = APIRouter()

class SearchRequest(BaseModel):
    query: str
    method: str = "bm25"
    top_k: int = 10

class SummarizeRequest(BaseModel):
    text: str
    query: str

@router.post("/search")
async def search(request: SearchRequest):
    results = retriever.search(request.query, request.method, request.top_k)
    
    # Generate an "AI Answer" from the top results
    # We take top 5 results to feed into the summarizer
    answer = summarizer.generate_answer(results[:5], request.query)
    
    return {"results": results, "answer": answer}

@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="File must be a PDF")
    
    content = await file.read()
    text = extract_text_from_pdf(content)
    
    if not text.strip():
        raise HTTPException(status_code=400, detail="Could not extract text from PDF")
        
    debug_info = indexer.add_document(text, heading=file.filename)
    
    return {
        "message": "File uploaded and indexed successfully", 
        "doc_id": debug_info["doc_id"],
        "debug": debug_info
    }

@router.post("/summarize")
async def summarize(request: SummarizeRequest):
    summary = summarizer.summarize(request.text, request.query)
    return {"summary": summary}

@router.get("/stats")
async def get_stats():
    return {
        "total_documents": len(indexer.df),
        "vocab_size": len(indexer.inverted_index),
        "methods": ["boolean", "tfidf", "bm25", "word2vec", "faiss"]
    }
