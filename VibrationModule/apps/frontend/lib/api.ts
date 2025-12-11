import axios from 'axios';

// In a real app, this would be an env var. 
// For dev, we assume localhost:8000 (API Gateway) is proxied or accessible.
// Next.js runs on 3000, API on 8000.
// We might need a proxy in next.config.js or CORS.
// For now, we'll use localhost:8000 directly.

const API_URL = 'http://localhost:8000/api';

// Mock token for now (Gateway expects Bearer token)
const TOKEN = 'mock-token';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Authorization': `Bearer ${TOKEN}`
    }
});

export const getMachines = async () => {
    // Mock response if API not ready
    try {
        const res = await api.get('/machines');
        return res.data;
    } catch (e) {
        console.error("API Error", e);
        return ["machine_01", "machine_02", "machine_03", "machine_04", "machine_05"];
    }
};

export const getMetrics = async (machineId: string) => {
    try {
        const res = await api.get(`/metrics/${machineId}`);
        return res.data;
    } catch (e) {
        console.error("API Error", e);
        return [];
    }
};

export const getAlerts = async () => {
    try {
        const res = await api.get('/alerts');
        return res.data;
    } catch (e) {
        console.error("API Error", e);
        return [];
    }
};

export const predictAnomaly = async (metrics: any) => {
    try {
        const res = await api.post('/predict', metrics);
        return res.data;
    } catch (e) {
        console.error("API Error", e);
        // Basic mock prediction so UI can still function in demo mode
        return { is_anomaly: false, anomaly_score: 0.0 };
    }
};

export const queryRAG = async (query: string) => {
    try {
        const res = await api.post('/rag/query', { query });
        return res.data;
    } catch (e) {
        console.error("API Error", e);
        // Mock AI response for offline/demo mode
        return {
            summary: "Backend LLM service is offline, showing demo response only.",
            likely_causes: [
                "Increased overall vibration level compared to baseline",
                "Possible imbalance or misalignment depending on dominant frequency",
            ],
            immediate_actions: [
                "Schedule an on-site inspection for this asset",
                "Verify mounting, alignment, and bearing condition",
            ],
            confidence_score: 0.4,
        };
    }
};
