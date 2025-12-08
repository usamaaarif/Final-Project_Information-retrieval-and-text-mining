import React, { useState } from 'react';
import { Search, Settings } from 'lucide-react';

const SearchBar = ({ onSearch, methods }) => {
    const [query, setQuery] = useState('');
    const [method, setMethod] = useState('bm25');
    const [showSettings, setShowSettings] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query, method);
    };

    return (
        <div className="w-full max-w-3xl mx-auto mb-8">
            <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for articles..."
                    className="w-full px-6 py-4 text-lg rounded-full shadow-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
                <button
                    type="submit"
                    className="absolute right-2 p-3 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors"
                >
                    <Search size={24} />
                </button>
            </form>

            <div className="flex justify-end mt-2">
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="flex items-center text-sm text-slate-500 hover:text-primary"
                >
                    <Settings size={16} className="mr-1" /> Search Settings
                </button>
            </div>

            {showSettings && (
                <div className="mt-2 p-4 bg-white rounded-lg shadow-md border border-slate-100">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Retrieval Method</label>
                    <select
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-primary focus:border-primary"
                    >
                        {methods.map((m) => (
                            <option key={m} value={m}>{m.toUpperCase()}</option>
                        ))}
                    </select>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
