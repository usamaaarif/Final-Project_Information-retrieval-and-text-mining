from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from app.core.preprocessing import preprocessor
from app.core.indexing import indexer

router = APIRouter()

class PreprocessRequest(BaseModel):
    text: str

@router.post("/preprocess")
async def debug_preprocess(request: PreprocessRequest):
    """Expose the preprocessing pipeline steps"""
    text = request.text
    
    # Step 1: Basic Cleaning
    cleaned = preprocessor.basic_clean(text)
    
    # Step 2: Tokenization
    tokens = preprocessor.tokenize(cleaned)
    
    # Step 3: Stopword Removal
    no_stopwords = preprocessor.remove_stopwords(tokens)
    
    # Step 4: Stemming
    stemmed = preprocessor.stem(no_stopwords)
    
    # Step 5: Lemmatization (for comparison)
    lemmatized = preprocessor.lemmatize(no_stopwords)
    
    return {
        "original": text,
        "cleaned": cleaned,
        "tokens": tokens,
        "no_stopwords": no_stopwords,
        "stemmed": stemmed,
        "lemmatized": lemmatized
    }

@router.get("/term/{term}")
async def inspect_term(term: str):
    """Inspect a term in the inverted index"""
    # Process the term first to match index keys
    processed_term = preprocessor.process(term)[0] if preprocessor.process(term) else term.lower()
    
    if processed_term not in indexer.inverted_index:
        return {"found": False, "term": processed_term, "message": "Term not found in index"}
        
    doc_ids = list(indexer.inverted_index[processed_term])
    
    # Get some context (e.g., first 5 docs)
    docs_preview = []
    for doc_id in doc_ids[:5]:
        if doc_id < len(indexer.df):
            docs_preview.append({
                "id": int(doc_id),
                "heading": indexer.df.iloc[doc_id]['Heading']
            })
            
    return {
        "found": True,
        "term": processed_term,
        "doc_frequency": len(doc_ids),
        "posting_list_preview": docs_preview,
        "total_docs_containing": len(doc_ids)
    }
