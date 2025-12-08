import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const search = async (query, method = 'bm25', top_k = 10) => {
    const response = await axios.post(`${API_URL}/search`, { query, method, top_k });
    return response.data; // Now returns { results: [], answer: "..." }
};

export const uploadPDF = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

export const summarize = async (text, query) => {
    const response = await axios.post(`${API_URL}/summarize`, { text, query });
    return response.data.summary;
};

export const getStats = async () => {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
};

export const preprocessText = async (text) => {
    const response = await axios.post(`${API_URL}/debug/preprocess`, { text });
    return response.data;
};

export const inspectTerm = async (term) => {
    const response = await axios.get(`${API_URL}/debug/term/${term}`);
    return response.data;
};
