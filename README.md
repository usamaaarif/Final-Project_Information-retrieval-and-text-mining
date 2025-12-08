# Comprehensive Information Retrieval System

This project implements a full-stack **Hybrid Search Engine** capable of Keyword (BM25/TF-IDF) and Semantic (Word2Vec/FAISS) retrieval. It features an interactive **Pipeline Visualizer** to demonstrate IR concepts (Tokenization, Indexing, Compression) in real-time, and an **Extractive QA** module that answers user questions based on document content.

## 🚀 Key Features

### 1. Full-Stack Search Application
- **Frontend**: Modern React (Vite) + TailwindCSS interface with dark mode.
- **Backend**: High-performance FastAPI server handling indexing and retrieval.
- **Persistence**: Uploaded documents are saved to `Articles.csv` and persist across restarts.

### 2. Educational Pipeline Visualizer
A unique feature that "opens the black box" of the search engine. When you upload a PDF, it dynamically visualizes:
1.  **Preprocessing**: Shows raw text transforming into tokens, stems, and lemmas.
2.  **Indexing**: Simulates Inverted Index updating and Gamma Code compression stats.
3.  **Scoring & Ranking**: Breaks down TF-IDF and BM25 scores.
4.  **Classification**: Predicts document category (e.g., Sports, Tech) using Naive Bayes.
5.  **Neural Embeddings**: Visualizes the 100-dim Word2Vec vector for the document.

### 3. Advanced Retrieval Models
Switch between models instantly using the UI dropdown:
- **Boolean Search**: Precise keyword matching.
- **TF-IDF & BM25**: Statistical probabilistic ranking.
- **Word2Vec & FAISS**: Semantic search finding conceptually similar documents.

### 4. AI-Powered QA
- **Ask & Answer**: The system doesn't just list links. It extracts and synthesizes an answer from the top retrieved documents to directly address your query.

---

## 🛠️ System Architecture

```mermaid
graph LR
    A[React Frontend] <-->|JSON| B[FastAPI Backend]
    B <--> C[Python IR Modules]
    C -->|Reads/Writes| D[Articles.csv]
    
    subgraph "Core IR Logic"
    C1[Preprocessing]
    C2[Inverted Index]
    C3[Neural Models (Gensim/FAISS)]
    end
```

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn app.main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to use the application.

---

## 📂 Project Structure

```
├── backend/
│   ├── app/
│   │   ├── api/            # API Endpoints (search, upload)
│   │   ├── core/           # Core IR Logic (indexing.py, retrieval.py)
│   │   └── main.py         # FastAPI Entrypoint
│   ├── data/               # Persistent Data (Articles.csv)
│   └── tests/              # API Test Scripts
├── frontend/
│   ├── src/
│   │   ├── components/     # React Components (PipelineVisualizer.jsx)
│   │   ├── api/            # API Client
│   │   └── App.jsx         # Main Interface
└── assignment.ipynb        # Original Notebook with Technical Report
```

## 📄 Documentation & Reports
- **Technical Report**: A detailed breakdown of the system architecture and evaluation is available in the last section of `assignment.ipynb`.
- **Presentation**: Slides summarizing the project are located in `presentation.md`.

## 🤖 AI Attribution
- **Code Assistance**: Parts of the boilerplate and frontend UI were improved with the help of **Claude 3.5 Sonnet** and **GitHub Copilot**.
- **Debugging**: **Google Gemini** assisted in resolving server reload loops and frontend rendering issues.
