import React, { useState, useEffect } from 'react';
import { Plus, Search, FileText, Sparkles, X, ChevronRight, MoreHorizontal, Share, Settings, MessageSquare, Activity } from 'lucide-react';
import { search, getStats, summarize } from './api';
import UploadModal from './components/UploadModal';
import IRLab from './components/IRLab';

const SourceCard = ({ result, index, onClick, method }) => (
  <div
    onClick={onClick}
    className="group p-3 rounded-xl bg-[#1E1F20] hover:bg-[#28292A] border border-transparent hover:border-[#444746] cursor-pointer transition-all mb-2"
  >
    <div className="flex items-start space-x-3">
      <div className="p-2 bg-[#333537] rounded-lg text-[#A8C7FA] group-hover:text-white transition-colors">
        <FileText size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-[#E3E3E3] truncate pr-2">{result.heading}</h4>
        <div className="flex items-center mt-1 space-x-2">
          <span className="text-[10px] bg-[#A8C7FA]/10 text-[#A8C7FA] px-1.5 py-0.5 rounded font-medium">
            Source {index + 1}
          </span>
          <span className="text-[10px] text-[#C4C7C5] truncate flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1"></span>
            {result.score_label || 'Score'}: {result.score ? result.score.toFixed(4) : 'N/A'}
          </span>
        </div>
        <div className="mt-1">
          <span className="text-[9px] uppercase tracking-wider text-[#80868B] border border-[#444746] px-1 rounded">
            {method}
          </span>
        </div>
      </div>
    </div>
  </div>
);

const Citation = ({ id, text, onClick }) => (
  <sup
    onClick={onClick}
    className="inline-flex items-center justify-center w-5 h-5 ml-0.5 text-[10px] font-bold rounded-full bg-[#333537] text-[#E3E3E3] hover:bg-[#A8C7FA] hover:text-[#000] cursor-pointer transition-colors select-none border border-[#444746]"
  >
    {id}
  </sup>
);

const ChatMessage = ({ role, content, sources, onCitationClick, method, answer }) => {
  return (
    <div className={`flex space-x-4 ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
      {role === 'ai' && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#A8C7FA] to-[#7Cacf8] flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-900/20">
          <Sparkles size={16} className="text-[#000]" />
        </div>
      )}

      <div className={`max-w-2xl ${role === 'user' ? 'bg-[#28292A] text-[#E3E3E3]' : 'text-[#E3E3E3]'} rounded-2xl p-4 leading-relaxed`}>
        {role === 'ai' ? (
          <div>
            {/* AI Answer Section */}
            {answer && (
              <div className="mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center space-x-2 mb-2">
                  <MessageSquare size={16} className="text-[#A8C7FA]" />
                  <h4 className="text-sm font-bold text-[#E3E3E3]">AI Answer</h4>
                </div>
                <div className="text-sm text-[#E3E3E3] leading-7 bg-[#1E1F20] p-4 rounded-xl border border-[#444746] shadow-inner">
                  {answer}
                </div>
              </div>
            )}

            <p className="mb-4 text-xs text-[#C4C7C5] uppercase tracking-wider font-bold">
              Found {sources.length} sources using <span className="text-[#A8C7FA]">{method ? method.toUpperCase() : 'SEARCH'}</span>
            </p>

            <div className="space-y-4">
              {sources.slice(0, 3).map((source, idx) => (
                <div key={idx} className="relative pl-4 border-l-2 border-[#A8C7FA]/50 hover:border-[#A8C7FA] transition-colors">
                  <p className="text-sm leading-6">
                    <span className="font-semibold text-[#E3E3E3]">{source.heading}</span>: "
                    {source.snippet}"
                    <Citation id={idx + 1} onClick={() => onCitationClick(source)} />
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#444746]">
              <h4 className="text-xs font-bold text-[#C4C7C5] uppercase tracking-wider mb-3">Sources Used</h4>
              <div className="flex flex-wrap gap-2">
                {sources.map((s, i) => (
                  <div key={i} onClick={() => onCitationClick(s)} className="flex items-center space-x-2 bg-[#1E1F20] border border-[#444746] hover:border-[#A8C7FA] rounded-full px-3 py-1 cursor-pointer transition-colors">
                    <span className="w-4 h-4 rounded-full bg-[#444746] text-[10px] flex items-center justify-center text-[#E3E3E3]">{i + 1}</span>
                    <span className="text-xs text-[#C4C7C5] max-w-[100px] truncate">{s.heading}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
};

const CitationPopup = ({ source, onClose }) => {
  if (!source) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1E1F20] w-full max-w-2xl max-h-[80vh] rounded-2xl border border-[#444746] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-4 border-b border-[#444746] bg-[#1E1F20]">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#A8C7FA]/10 rounded-lg text-[#A8C7FA]">
              <FileText size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#E3E3E3] line-clamp-1">{source.heading}</h3>
              <p className="text-xs text-[#C4C7C5]">{source.score_label || 'Relevance'}: {source.score?.toFixed(4)}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#333537] rounded-full text-[#C4C7C5] transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#131314] font-serif leading-relaxed text-[#E3E3E3]">
          <p className="whitespace-pre-wrap">{source.snippet || source.Article || "No content available."}</p>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [query, setQuery] = useState('');
  const [searchMethod, setSearchMethod] = useState('bm25');
  const [sources, setSources] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSource, setActiveSource] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isLabOpen, setIsLabOpen] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(setStats).catch(console.error);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const newQuery = query;
    const currentMethod = searchMethod;
    setQuery('');
    setIsLoading(true);

    // Add user message
    setChatHistory(prev => [...prev, { role: 'user', content: newQuery }]);

    try {
      const { results, answer } = await search(newQuery, currentMethod);
      setSources(results);

      // Simulate AI thinking delay
      setTimeout(() => {
        setChatHistory(prev => [...prev, { role: 'ai', sources: results, method: currentMethod, answer: answer }]);
        setIsLoading(false);
      }, 800);

    } catch (error) {
      console.error("Search failed", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#131314] text-[#E3E3E3] font-sans overflow-hidden">

      {/* LEFT SIDEBAR - SOURCES */}
      <aside className="w-80 bg-[#1E1F20] border-r border-[#444746] flex flex-col flex-shrink-0 z-20">
        <div className="h-16 flex items-center px-5 border-b border-[#444746]">
          <span className="font-bold text-xl tracking-tight text-[#E3E3E3]">
            Notebook
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-xs font-bold text-[#C4C7C5] uppercase tracking-wider">Sources</h3>
            <span className="text-xs text-[#C4C7C5]">{sources.length} found</span>
          </div>

          <button
            onClick={() => setIsUploadOpen(true)}
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 mb-6 bg-[#28292A] border border-[#444746] rounded-xl text-[#E3E3E3] hover:bg-[#333537] transition-all group"
          >
            <Plus size={16} className="text-[#A8C7FA] group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Add Source</span>
          </button>

          <div className="space-y-1">
            {sources.length === 0 ? (
              <div className="text-center py-10 px-4 border border-dashed border-[#444746] rounded-xl">
                <p className="text-xs text-[#C4C7C5]">No sources yet. Start searching to find documents.</p>
              </div>
            ) : (
              sources.map((result, idx) => (
                <SourceCard
                  key={idx}
                  result={result}
                  index={idx}
                  method={searchMethod}
                  onClick={() => setActiveSource(result)}
                />
              ))
            )}
          </div>
        </div>
      </aside>

      {/* CENTER - CHAT INTERFACE */}
      <main className="flex-1 flex flex-col relative min-w-0 bg-[#131314]">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-[#444746] bg-[#131314]/80 backdrop-blur-md z-10">
          <div className="flex items-center space-x-2 text-[#C4C7C5]">
            <span className="text-sm">Untitled Notebook</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsLabOpen(true)}
              className="flex items-center space-x-2 px-3 py-1.5 bg-[#28292A] hover:bg-[#333537] rounded-full text-[#A8C7FA] text-xs font-medium border border-[#444746] transition-colors"
            >
              <Activity size={14} />
              <span>System Internals</span>
            </button>
            <button className="p-2 hover:bg-[#1E1F20] rounded-full text-[#C4C7C5] transition-colors"><Share size={18} /></button>
            <button className="p-2 hover:bg-[#1E1F20] rounded-full text-[#C4C7C5] transition-colors"><MoreHorizontal size={18} /></button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-8 pb-32 scroll-smooth custom-scrollbar">
          <div className="max-w-3xl mx-auto space-y-8">
            {chatHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
                <div className="w-16 h-16 bg-[#1E1F20] rounded-2xl flex items-center justify-center shadow-xl shadow-black/20">
                  <Sparkles size={32} className="text-[#A8C7FA]" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-[#E3E3E3] mb-2">What do you want to know?</h1>
                  <p className="text-[#C4C7C5] max-w-md mx-auto">
                    Search through {stats?.total_documents || '...'} documents using advanced IR models.
                  </p>
                </div>
              </div>
            ) : (
              chatHistory.map((msg, idx) => (
                <ChatMessage
                  key={idx}
                  role={msg.role}
                  content={msg.content}
                  sources={msg.sources}
                  method={msg.method}
                  answer={msg.answer}
                  onCitationClick={setActiveSource}
                />
              ))
            )}
            {isLoading && (
              <div className="flex items-center space-x-3 text-[#C4C7C5] animate-pulse">
                <div className="w-8 h-8 rounded-full bg-[#1E1F20] flex items-center justify-center">
                  <Sparkles size={16} />
                </div>
                <span className="text-sm">Running {searchMethod.toUpperCase()} retrieval...</span>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#131314] via-[#131314] to-transparent">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#A8C7FA]/10 to-[#7Cacf8]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-[#1E1F20] border border-[#444746] rounded-full flex items-center p-2 shadow-2xl shadow-black/50 focus-within:border-[#A8C7FA]/50 transition-colors">

                {/* Method Selector */}
                <div className="pl-2 pr-2 border-r border-[#444746]">
                  <select
                    value={searchMethod}
                    onChange={(e) => setSearchMethod(e.target.value)}
                    className="bg-transparent text-xs font-medium text-[#A8C7FA] focus:outline-none cursor-pointer uppercase"
                  >
                    <option value="bm25">BM25</option>
                    <option value="tfidf">TF-IDF</option>
                    <option value="word2vec">Word2Vec</option>
                    <option value="boolean">Boolean</option>
                    <option value="faiss">FAISS</option>
                  </select>
                </div>

                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask a question about your documents..."
                  className="flex-1 bg-transparent border-none text-[#E3E3E3] placeholder-[#C4C7C5] px-4 py-3 focus:ring-0 text-base"
                />
                <button
                  type="submit"
                  disabled={!query.trim()}
                  className="p-3 bg-[#A8C7FA] text-[#000] rounded-full hover:bg-[#D3E3FD] disabled:opacity-50 disabled:hover:bg-[#A8C7FA] transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </form>
            <div className="text-center mt-3">
              <p className="text-[10px] text-[#C4C7C5]">AI can make mistakes. Check important info.</p>
            </div>
          </div>
        </div>
      </main>

      {/* CITATION POPUP OVERLAY */}
      <CitationPopup source={activeSource} onClose={() => setActiveSource(null)} />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadComplete={(newDoc) => {
          setSources(prev => [newDoc, ...prev]);
          setActiveSource(newDoc);
        }}
      />
      <IRLab isOpen={isLabOpen} onClose={() => setIsLabOpen(false)} />
    </div>
  );
}

export default App;
