import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from .indexing import indexer
from .preprocessing import preprocessor

class RetrievalSystem:
    def __init__(self):
        pass

    def boolean_search(self, query):
        """Boolean Search (AND logic for simplicity, or parsing)"""
        # Simple AND implementation for now: terms must exist in doc
        # A full boolean parser would be better but complex
        terms = preprocessor.process(query)
        if not terms:
            return []
        
        # Start with docs containing the first term
        result_docs = indexer.inverted_index[terms[0]]
        
        for term in terms[1:]:
            result_docs = result_docs.intersection(indexer.inverted_index[term])
            
        return self._format_results(list(result_docs), [1.0]*len(result_docs))

    def tfidf_search(self, query, top_k=10):
        """TF-IDF Cosine Similarity Search"""
        query_vec = indexer.tfidf_vectorizer.transform([query])
        similarities = cosine_similarity(query_vec, indexer.tfidf_matrix).flatten()
        top_indices = similarities.argsort()[::-1][:top_k]
        top_scores = similarities[top_indices]
        
        return self._format_results(top_indices, top_scores)

    def bm25_search(self, query, top_k=10):
        """BM25 Search"""
        tokenized_query = preprocessor.process(query)
        scores = indexer.bm25.get_scores(tokenized_query)
        top_indices = np.argsort(scores)[::-1][:top_k]
        top_scores = scores[top_indices]
        
        return self._format_results(top_indices, top_scores)

    def word2vec_search(self, query, top_k=10):
        """Word2Vec Semantic Search"""
        tokens = preprocessor.process(query)
        vectors = [indexer.word2vec_model.wv[word] for word in tokens if word in indexer.word2vec_model.wv]
        
        if not vectors:
            return []
            
        query_vector = np.mean(vectors, axis=0).reshape(1, -1)
        similarities = cosine_similarity(query_vector, indexer.doc_vectors).flatten()
        top_indices = similarities.argsort()[::-1][:top_k]
        top_scores = similarities[top_indices]
        
        return self._format_results(top_indices, top_scores)

    def faiss_search(self, query, top_k=10):
        """FAISS Search"""
        tokens = preprocessor.process(query)
        vectors = [indexer.word2vec_model.wv[word] for word in tokens if word in indexer.word2vec_model.wv]
        
        if not vectors:
            return []
            
        query_vector = np.mean(vectors, axis=0).reshape(1, -1).astype('float32')
        distances, indices = indexer.faiss_index.search(query_vector, top_k)
        
        # FAISS returns distances (L2), we want similarity. Closer is better.
        # Just returning indices and distances
        return self._format_results(indices[0], distances[0], score_label="Distance")

    def _format_results(self, indices, scores, score_label="Score"):
        """Format results for API"""
        results = []
        for idx, score in zip(indices, scores):
            if idx >= len(indexer.df): continue # Safety check
            
            row = indexer.df.iloc[idx]
            results.append({
                "id": int(row['id']),
                "heading": row['Heading'],
                "snippet": row['Article'][:200] + "...",
                "score": float(score),
                "score_label": score_label
            })
        return results

    def search(self, query, method="bm25", top_k=10):
        """Main search entry point"""
        if method == "boolean":
            return self.boolean_search(query)
        elif method == "tfidf":
            return self.tfidf_search(query, top_k)
        elif method == "bm25":
            return self.bm25_search(query, top_k)
        elif method == "word2vec":
            return self.word2vec_search(query, top_k)
        elif method == "faiss":
            return self.faiss_search(query, top_k)
        else:
            return self.bm25_search(query, top_k)

retriever = RetrievalSystem()
