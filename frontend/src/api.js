import axios from 'axios';

const API_BASE_URL = '/api';

export const analyzeCode = async (code, language) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/review/analyze`, { code, language });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.error || 'Failed to communicate with reviewer service.');
    }
};
