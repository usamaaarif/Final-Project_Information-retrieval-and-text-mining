import React, { useState } from 'react';
import { Upload, X, Check } from 'lucide-react';
import { uploadPDF } from '../api';
import PipelineVisualizer from './PipelineVisualizer';

const UploadModal = ({ isOpen, onClose, onUploadComplete }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [debugInfo, setDebugInfo] = useState(null);

    if (!isOpen) return null;

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        setDebugInfo(null);
        try {
            const response = await uploadPDF(file);
            setSuccess(true);
            // Show visualizer if debug info is present
            if (response.debug) {
                setDebugInfo(response.debug);
            } else {
                // Fallback if no debug info
                setTimeout(() => {
                    setSuccess(false);
                    setFile(null);
                    onClose();
                }, 2000);
            }
        } catch (error) {
            console.error("Upload failed", error);
            setUploading(false);
        }
    };

    const handleClose = () => {
        if (success && debugInfo && onUploadComplete) {
            onUploadComplete({
                heading: file ? file.name : "Uploaded Document",
                snippet: `Document ID: ${debugInfo.doc_id}. Tokens: ${debugInfo.token_count}. Unique Terms: ${debugInfo.unique_terms}.`,
                score: 1.0,
                score_label: "NEW"
            });
        }
        setFile(null);
        setSuccess(false);
        setDebugInfo(null);
        setUploading(false);
        onClose();
    };

    // If we have debug info, show the visualizer instead of the upload form
    if (debugInfo) {
        return <PipelineVisualizer debugInfo={debugInfo} onClose={handleClose} />;
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-[#1E1F20] border border-[#444746] rounded-2xl p-8 w-full max-w-md shadow-2xl relative">
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-[#C4C7C5] hover:text-white"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-[#E3E3E3]">Upload Document</h2>

                <div className="border-2 border-dashed border-[#444746] rounded-xl p-8 text-center mb-6 hover:border-[#A8C7FA] transition-colors group">
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="hidden"
                        id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                        <Upload size={48} className="text-[#C4C7C5] mb-4 group-hover:text-[#A8C7FA] transition-colors" />
                        <span className="text-[#E3E3E3] font-medium">
                            {file ? file.name : "Click to upload PDF"}
                        </span>
                        <span className="text-[#80868B] text-sm mt-2">Supported format: PDF</span>
                    </label>
                </div>

                <button
                    onClick={handleUpload}
                    disabled={!file || uploading}
                    className={`w-full py-3 rounded-lg font-semibold text-[#000] transition-all ${success ? 'bg-green-500 text-white' : 'bg-[#A8C7FA] hover:bg-[#D3E3FD]'
                        } disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center`}
                >
                    {uploading ? 'Uploading...' : success ? <><Check className="mr-2" /> Uploaded</> : 'Upload'}
                </button>
            </div>
        </div>
    );
};

export default UploadModal;
