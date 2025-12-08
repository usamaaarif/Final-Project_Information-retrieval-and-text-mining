import React, { useState } from 'react';
import { X, Activity, Search, Database, ArrowRight, Layers } from 'lucide-react';
import { preprocessText, inspectTerm } from '../api';

const IRLab = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('preprocess'); // 'preprocess' or 'index'

    // Preprocessing State
    const [inputText, setInputText] = useState('Information Retrieval is fascinating!');
    const [preprocessResult, setPreprocessResult] = useState(null);
    const [loadingPreprocess, setLoadingPreprocess] = useState(false);

    // Index Inspection State
    const [searchTerm, setSearchTerm] = useState('');
    const [termResult, setTermResult] = useState(null);
    const [loadingTerm, setLoadingTerm] = useState(false);

    if (!isOpen) return null;

    const handlePreprocess = async () => {
        if (!inputText.trim()) return;
        setLoadingPreprocess(true);
        try {
            const result = await preprocessText(inputText);
            setPreprocessResult(result);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingPreprocess(false);
        }
    };

    const handleInspectTerm = async (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;
        setLoadingTerm(true);
        try {
            const result = await inspectTerm(searchTerm);
            setTermResult(result);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingTerm(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#1E1F20] border border-[#444746] rounded-2xl w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="p-4 border-b border-[#444746] flex justify-between items-center bg-[#131314]">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-[#A8C7FA]/10 rounded-lg">
                            <Activity size={20} className="text-[#A8C7FA]" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-[#E3E3E3]">IR System Internals</h2>
                            <p className="text-xs text-[#C4C7C5]">Visualize the pipeline and index structure</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-[#C4C7C5] hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-[#444746] bg-[#1E1F20]">
                    <button
                        onClick={() => setActiveTab('preprocess')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'preprocess' ? 'border-[#A8C7FA] text-[#A8C7FA]' : 'border-transparent text-[#C4C7C5] hover:text-[#E3E3E3]'}`}
                    >
                        Preprocessing Pipeline
                    </button>
                    <button
                        onClick={() => setActiveTab('index')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'index' ? 'border-[#A8C7FA] text-[#A8C7FA]' : 'border-transparent text-[#C4C7C5] hover:text-[#E3E3E3]'}`}
                    >
                        Index Inspector
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-[#131314]">

                    {/* PREPROCESSING TAB */}
                    {activeTab === 'preprocess' && (
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-sm font-medium text-[#C4C7C5]">Input Text</label>
                                <div className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        className="flex-1 bg-[#1E1F20] border border-[#444746] rounded-xl px-4 py-3 text-[#E3E3E3] focus:border-[#A8C7FA] focus:outline-none"
                                        placeholder="Enter text to process..."
                                    />
                                    <button
                                        onClick={handlePreprocess}
                                        disabled={loadingPreprocess}
                                        className="px-6 py-3 bg-[#A8C7FA] text-[#000] font-medium rounded-xl hover:bg-[#D3E3FD] transition-colors disabled:opacity-50"
                                    >
                                        {loadingPreprocess ? 'Processing...' : 'Run Pipeline'}
                                    </button>
                                </div>
                            </div>

                            {preprocessResult && (
                                <div className="grid gap-6">
                                    {/* Step 1: Cleaning */}
                                    <div className="relative pl-8 border-l-2 border-[#444746]">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#444746] border-2 border-[#131314]"></div>
                                        <h4 className="text-sm font-bold text-[#A8C7FA] mb-2">1. Basic Cleaning</h4>
                                        <div className="bg-[#1E1F20] p-3 rounded-lg border border-[#444746] font-mono text-sm text-[#E3E3E3]">
                                            {preprocessResult.cleaned}
                                        </div>
                                        <p className="text-xs text-[#80868B] mt-1">Lowercase, remove special characters.</p>
                                    </div>

                                    {/* Step 2: Tokenization */}
                                    <div className="relative pl-8 border-l-2 border-[#444746]">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#444746] border-2 border-[#131314]"></div>
                                        <h4 className="text-sm font-bold text-[#A8C7FA] mb-2">2. Tokenization</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {preprocessResult.tokens.map((t, i) => (
                                                <span key={i} className="px-2 py-1 bg-[#333537] rounded text-xs text-[#E3E3E3] border border-[#444746]">{t}</span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Step 3: Stopwords */}
                                    <div className="relative pl-8 border-l-2 border-[#444746]">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#444746] border-2 border-[#131314]"></div>
                                        <h4 className="text-sm font-bold text-[#A8C7FA] mb-2">3. Stopword Removal</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {preprocessResult.no_stopwords.map((t, i) => (
                                                <span key={i} className="px-2 py-1 bg-[#333537] rounded text-xs text-[#E3E3E3] border border-[#444746]">{t}</span>
                                            ))}
                                        </div>
                                        <p className="text-xs text-[#80868B] mt-1">Removed common words (is, the, etc.)</p>
                                    </div>

                                    {/* Step 4: Stemming */}
                                    <div className="relative pl-8 border-l-2 border-[#444746]">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#A8C7FA] border-2 border-[#131314]"></div>
                                        <h4 className="text-sm font-bold text-[#A8C7FA] mb-2">4. Stemming (Porter)</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {preprocessResult.stemmed.map((t, i) => (
                                                <span key={i} className="px-2 py-1 bg-[#A8C7FA]/20 text-[#A8C7FA] rounded text-xs border border-[#A8C7FA]/30 font-bold">{t}</span>
                                            ))}
                                        </div>
                                        <p className="text-xs text-[#80868B] mt-1">Reduced to root form (fascin &rarr; fascin).</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* INDEX INSPECTOR TAB */}
                    {activeTab === 'index' && (
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-sm font-medium text-[#C4C7C5]">Inspect Term</label>
                                <form onSubmit={handleInspectTerm} className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="flex-1 bg-[#1E1F20] border border-[#444746] rounded-xl px-4 py-3 text-[#E3E3E3] focus:border-[#A8C7FA] focus:outline-none"
                                        placeholder="Enter a word (e.g., 'cricket')..."
                                    />
                                    <button
                                        type="submit"
                                        disabled={loadingTerm}
                                        className="px-6 py-3 bg-[#A8C7FA] text-[#000] font-medium rounded-xl hover:bg-[#D3E3FD] transition-colors disabled:opacity-50"
                                    >
                                        <Search size={18} />
                                    </button>
                                </form>
                            </div>

                            {termResult && (
                                <div className="bg-[#1E1F20] rounded-xl border border-[#444746] overflow-hidden">
                                    <div className="p-4 border-b border-[#444746] bg-[#28292A] flex justify-between items-center">
                                        <div>
                                            <h3 className="text-lg font-bold text-[#E3E3E3] flex items-center">
                                                <Database size={18} className="mr-2 text-[#A8C7FA]" />
                                                {termResult.term}
                                            </h3>
                                            <p className="text-xs text-[#C4C7C5] mt-1">
                                                {termResult.found ? `Found in ${termResult.total_docs_containing} documents` : 'Not found in index'}
                                            </p>
                                        </div>
                                        {termResult.found && (
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">Indexed</span>
                                        )}
                                    </div>

                                    {termResult.found && (
                                        <div className="p-4">
                                            <h4 className="text-xs font-bold text-[#80868B] uppercase tracking-wider mb-3">Posting List (Preview)</h4>
                                            <div className="space-y-2">
                                                {termResult.posting_list_preview.map((doc, i) => (
                                                    <div key={i} className="flex items-center justify-between p-3 bg-[#131314] rounded-lg border border-[#333537]">
                                                        <div className="flex items-center space-x-3">
                                                            <span className="w-6 h-6 rounded bg-[#333537] text-[#C4C7C5] text-xs flex items-center justify-center font-mono">
                                                                {doc.id}
                                                            </span>
                                                            <span className="text-sm text-[#E3E3E3] truncate max-w-[300px]">{doc.heading}</span>
                                                        </div>
                                                        <ArrowRight size={14} className="text-[#444746]" />
                                                    </div>
                                                ))}
                                                {termResult.total_docs_containing > 5 && (
                                                    <div className="text-center text-xs text-[#80868B] py-2">
                                                        + {termResult.total_docs_containing - 5} more documents
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default IRLab;
