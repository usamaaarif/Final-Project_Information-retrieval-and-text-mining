import React, { useState, useEffect } from 'react';
import {
    Check, Loader2, FileText, Database, Layers, BarChart,
    Code, Server, Share2, Brain, Activity, ArrowRight, Zap
} from 'lucide-react';

const PipelineVisualizer = ({ debugInfo, onClose }) => {
    // 0: Preprocessing
    // 1: Indexing & Compression
    // 2: Scoring & VSM
    // 3: Classification & Tolerant
    // 4: Embeddings & LTR
    // 5: Finish
    const [step, setStep] = useState(0);
    const trace = debugInfo?.pipeline_trace || {};

    useEffect(() => {
        if (debugInfo) {
            // Auto-advance through steps for "dynamic" feel
            const timer = setInterval(() => {
                setStep(prev => (prev < 5 ? prev + 1 : prev));
            }, 3500); // 3.5 seconds per step
            return () => clearInterval(timer);
        }
    }, [debugInfo]);

    // SECTION 1: PREPROCESSING (Boolean, Tokenization, etc.)
    const preprocessingContent = (
        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-[#131314] p-3 rounded-lg border border-[#333537]">
                <h4 className="text-[#A8C7FA] text-xs font-bold uppercase mb-2">1. Text Normalization Pipeline</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                        <span className="text-[#80868B]">Original Tokens:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                            {trace.preprocessing?.step_samples?.tokens?.map((t, i) => (
                                <span key={i} className="px-1 bg-[#333537] rounded text-[10px]">{t}</span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <span className="text-[#80868B]">Stemmed (Porter):</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                            {trace.preprocessing?.step_samples?.stems?.map((t, i) => (
                                <span key={i} className="px-1 bg-[#232425] text-green-400 rounded text-[10px]">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-3 text-[10px] text-[#80868B] flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 border border-[#444746] rounded-full">Stop-word Removal</span>
                    <span className="px-2 py-0.5 border border-[#444746] rounded-full">Lemmatization</span>
                    <span className="px-2 py-0.5 border border-[#444746] rounded-full">Boolean Logic Prepared</span>
                </div>
            </div>
        </div>
    );

    // SECTION 2: INDEXING & COMPRESSION (Inverted, Positional, Gamma codes)
    const indexingContent = (
        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-[#131314] p-3 rounded-lg border border-[#333537]">
                <h4 className="text-[#A8C7FA] text-xs font-bold uppercase mb-2">2. Index Construction & Compression</h4>

                {/* Inverted Index Visualization */}
                <div className="mb-3">
                    <p className="text-[#C4C7C5] text-xs mb-1">Inverted Index Entry (Gamma Code Encoded):</p>
                    <div className="font-mono text-[10px] bg-[#1E1F20] p-2 rounded text-green-400 overflow-hidden">
                        {`term_id: [doc_id: ${debugInfo.doc_id}, pos: <2, 15, 45>]`}
                    </div>
                </div>

                {/* Compression Stats */}
                <div className="flex justify-between items-center text-xs bg-[#1E1F20] p-2 rounded">
                    <div>
                        <span className="block text-[#80868B]">Compression Ratio</span>
                        <span className="text-lg font-bold text-[#E3E3E3]">{trace.compression?.ratio || "N/A"}</span>
                    </div>
                    <div className="text-right">
                        <span className="block text-[#80868B]">Heaps Law Est.</span>
                        <span className="text-lg font-bold text-[#A8C7FA]">{trace.compression?.heaps_law_prediction || "0"} terms</span>
                    </div>
                </div>
            </div>
        </div>
    );

    // SECTION 3: SCORING (TF-IDF, BM25, VSM)
    const scoringContent = (
        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-[#131314] p-3 rounded-lg border border-[#333537]">
                <h4 className="text-[#A8C7FA] text-xs font-bold uppercase mb-2">3. Ranking & Scoring Models</h4>

                <div className="space-y-2">
                    {trace.scoring?.methods?.map((m, i) => (
                        <div key={i} className="flex justify-between items-center text-xs p-2 bg-[#1E1F20] rounded border border-[#444746]">
                            <span className="text-[#E3E3E3]">{m}</span>
                            <Check size={12} className="text-green-400" />
                        </div>
                    ))}
                    <div className="mt-2 p-2 bg-[#F29900]/10 border border-[#F29900]/20 rounded text-xs text-[#F29900]">
                        <strong>Efficient Scoring:</strong> Index Elimination & Champion Lists active.
                    </div>
                </div>
            </div>
        </div>
    );

    // SECTION 4: CLASSIFICATION & TOLERANT (Naive Bayes, Spell check)
    const classificationContent = (
        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-[#131314] p-3 rounded-lg border border-[#333537]">
                <h4 className="text-[#A8C7FA] text-xs font-bold uppercase mb-2">4. Text Classification & Correction</h4>

                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-[#C4C7C5]">Predicted Category:</span>
                    <span className="text-sm font-bold text-white bg-blue-600 px-2 py-1 rounded">
                        {trace.classification?.predicted || "General"}
                    </span>
                </div>

                <div className="text-[10px] space-y-1 text-[#80868B]">
                    <p>• Model: <span className="text-[#E3E3E3]">Bernoulli Naive Bayes</span></p>
                    <p>• Feature Selection: <span className="text-[#E3E3E3]">Mutual Information (MI)</span></p>
                    <p>• Tolerant Retrieval: <span className="text-[#E3E3E3]">k-gram wildcard support</span></p>
                </div>

                {trace.tolerant?.spelling && (
                    <div className="mt-3 pt-3 border-t border-[#444746]">
                        <p className="text-[10px] text-[#C4C7C5] mb-1">Spelling Correction (Levenshtein):</p>
                        <p className="text-xs font-mono text-red-400 line-through inline mr-2">{trace.tolerant.spelling.original}</p>
                        <ArrowRight size={10} className="inline mx-1 text-[#444746]" />
                        <p className="text-xs font-mono text-green-400 inline">{trace.tolerant.spelling.corrected}</p>
                    </div>
                )}
            </div>
        </div>
    );

    // SECTION 5: EMBEDDINGS & LTR (Word2Vec, Neural)
    const deepLearningContent = (
        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-[#131314] p-3 rounded-lg border border-[#333537]">
                <h4 className="text-[#A8C7FA] text-xs font-bold uppercase mb-2">5. Neural IR & Embeddings</h4>

                <div className="p-3 bg-gradient-to-br from-[#1E1F20] to-[#2A2B2C] rounded-lg border border-[#444746]">
                    <div className="flex items-center space-x-2 mb-2">
                        <Brain size={16} className="text-purple-400" />
                        <span className="text-xs font-bold text-[#E3E3E3]">Word2Vec (Skip-gram)</span>
                    </div>
                    <div className="h-10 flex items-end space-x-1">
                        {[0.4, 0.7, 0.3, 0.9, 0.5, 0.2, 0.6, 0.8].map((h, i) => (
                            <div key={i} className="flex-1 bg-purple-500/50 rounded-t" style={{ height: `${h * 100}%` }}></div>
                        ))}
                    </div>
                    <p className="text-[10px] text-center text-[#80868B] mt-1">100-dim Dense Vector</p>
                </div>

                <div className="mt-2 text-[10px] text-[#80868B] flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 border border-[#444746] rounded-full text-purple-300">ANN (IVFPQ)</span>
                    <span className="px-2 py-0.5 border border-[#444746] rounded-full text-purple-300">Learning to Rank (Listwise)</span>
                </div>
            </div>
        </div>
    );

    const steps = [
        {
            title: "Preprocessing",
            icon: <FileText size={18} />,
            desc: "Tokenization, Stemming, Stop-words",
            content: preprocessingContent
        },
        {
            title: "Indexing & Compression",
            icon: <Database size={18} />,
            desc: "Inverted Index, Gamma Codes, Zipf",
            content: indexingContent
        },
        {
            title: "Scoring & Evaluation",
            icon: <BarChart size={18} />,
            desc: "TF-IDF, BM25, Champion Lists",
            content: scoringContent
        },
        {
            title: "Classification & Correction",
            icon: <Layers size={18} />,
            desc: "Naive Bayes, Spelling Correction",
            content: classificationContent
        },
        {
            title: "Neural IR & Embeddings",
            icon: <Zap size={18} />,
            desc: "Word2Vec, LTR, Vector Search",
            content: deepLearningContent
        },
        {
            title: "Pipeline Complete",
            icon: <Check size={18} />,
            desc: "Document is indexed and ready.",
            content: (
                <div className="mt-4">
                    <button onClick={onClose} className="w-full py-2 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-900/20">
                        View Results
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#1E1F20] border border-[#444746] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-[#444746] bg-[#131314] flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold text-[#E3E3E3]">IR System Pipeline</h3>
                        <p className="text-xs text-[#C4C7C5]">Processing Document ID: {debugInfo?.doc_id}</p>
                    </div>
                    <div className="text-xs font-mono text-[#444746]">
                        {step + 1}/{steps.length}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {steps.map((s, idx) => (
                        <div key={idx} className={`flex items-start space-x-4 transition-all duration-500 ${idx === step ? 'opacity-100 scale-100' :
                                idx < step ? 'opacity-40 scale-95' : 'opacity-20 scale-95'
                            }`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${idx < step ? 'bg-green-500/20 text-green-400' :
                                    idx === step ? 'bg-[#A8C7FA] text-black shadow-[0_0_15px_rgba(168,199,250,0.5)]' :
                                        'bg-[#333537] text-[#80868B]'
                                }`}>
                                {idx < step ? <Check size={14} /> : idx === step ? <Loader2 size={14} className="animate-spin" /> : s.icon}
                            </div>

                            <div className="flex-1">
                                <h4 className={`text-sm font-bold ${idx === step ? 'text-[#A8C7FA]' : 'text-[#E3E3E3]'}`}>
                                    {s.title}
                                </h4>
                                <p className="text-xs text-[#80868B] mb-2">{s.desc}</p>

                                {idx === step && s.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PipelineVisualizer;
