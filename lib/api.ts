import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AskQuestionResponse {
  queryId: string;
  answer: string;
  trace: {
    steps: any[];
    contradictions: any[];
    documentsUsed: any[];
    totalDuration: number;
  };
}

export interface UploadDocumentData {
  topic: string;
  title: string;
  content: string;
  keywords?: string[];
  source?: string;
}

export const apiService = {
  askQuestion: async (question: string): Promise<AskQuestionResponse> => {
    const response = await api.post('/ask', { question });
    return response.data;
  },

  getTrace: async (queryId: string) => {
    const response = await api.get(`/trace/${queryId}`);
    return response.data;
  },

  uploadDocument: async (data: UploadDocumentData) => {
    const response = await api.post('/upload', data);
    return response.data;
  },

  getAllDocuments: async () => {
    const response = await api.get('/documents');
    return response.data;
  },

  deleteDocument: async (id: string) => {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
  },
};