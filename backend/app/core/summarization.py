import nltk
from nltk.tokenize import sent_tokenize
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
from .preprocessing import preprocessor

class Summarizer:
    def __init__(self):
        pass

    def summarize(self, text, query, num_sentences=3):
        """
        Query-Focused Extractive Summarization
        1. Split text into sentences.
        2. Calculate TF-IDF for sentences and query.
        3. Rank sentences by similarity to query.
        4. Return top N sentences.
        """
        sentences = sent_tokenize(text)
        if len(sentences) <= num_sentences:
            return text
            
        # Preprocess sentences for vectorization
        clean_sentences = [" ".join(preprocessor.process(s)) for s in sentences]
        clean_query = " ".join(preprocessor.process(query))
        
        # Combine for TF-IDF
        corpus = clean_sentences + [clean_query]
        
        try:
            vectorizer = TfidfVectorizer()
            tfidf_matrix = vectorizer.fit_transform(corpus)
            
            # Calculate similarity between query (last vector) and all sentences
            query_vec = tfidf_matrix[-1]
            sentence_vecs = tfidf_matrix[:-1]
            
            similarities = cosine_similarity(query_vec, sentence_vecs).flatten()
            
            # Get top indices
            top_indices = similarities.argsort()[::-1][:num_sentences]
            top_indices = sorted(top_indices) # Sort back to original order for flow
            
            summary = " ".join([sentences[i] for i in top_indices])
            return summary
            
        except ValueError:
            # Fallback if vocabulary is empty or other error
            return " ".join(sentences[:num_sentences])

    def generate_answer(self, documents, query, max_sentences=4):
        """
        Generate an answer from multiple retrieved documents.
        """
        if not documents:
            return "I couldn't find any relevant documents to answer your question."
            
        # Combine snippets or full text if available
        # Ideally we'd use full text, but snippets might suffice for speed
        combined_text = " ".join([doc.get('snippet', '') or doc.get('Article', '') for doc in documents])
        
        if not combined_text.strip():
             return "I found some documents, but they don't seem to contain enough text to generate an answer."

        # Re-use existing extractive logic on the combined text
        return self.summarize(combined_text, query, num_sentences=max_sentences)

summarizer = Summarizer()
