import React, { useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { summarize } from '../api';

const ResultCard = ({ result, query }) => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSummarize = async () => {
        setLoading(true);
        try {
            const summaryText = await summarize(result.snippet, query); // Ideally pass full text ID
            setSummary(summaryText);
        } catch (error) {
            console.error("Summarization failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow mb-4">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-slate-800 flex items-center">
                    <FileText size={20} className="mr-2 text-primary" />
                    {result.heading}
                </h3>
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">
                    {result.score_label}: {result.score.toFixed(4)}
                </span>
            </div>

            <p className="text-slate-600 mb-4 leading-relaxed">
                {result.snippet}
            </p>

            {summary && (
                <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h4 className="text-sm font-semibold text-blue-800 mb-1 flex items-center">
                        <Sparkles size={16} className="mr-1" /> AI Summary
                    </h4>
                    <p className="text-sm text-blue-900">{summary}</p>
                </div>
            )}

            <div className="flex justify-end">
                <button
                    onClick={handleSummarize}
                    disabled={loading || summary}
                    className="text-sm font-medium text-primary hover:text-blue-700 disabled:opacity-50 flex items-center"
                >
                    {loading ? 'Summarizing...' : summary ? 'Summarized' : 'Summarize'}
                </button>
            </div>
        </div>
    );
};

const ResultsList = ({ results, query }) => {
    if (!results) return null;
    if (results.length === 0) {
        return (
            <div className="text-center py-12 text-slate-500">
                No results found. Try a different query.
            </div>
        );
    }

    return (
        <div className="w-full max-w-3xl mx-auto">
            {results.map((result) => (
                <ResultCard key={result.id} result={result} query={query} />
            ))}
        </div>
    );
};

export default ResultsList;
