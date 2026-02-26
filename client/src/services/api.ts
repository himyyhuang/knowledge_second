import axios from 'axios';
import { Document, SearchResult, DocumentVersion, CreateDocumentParams, UpdateDocumentParams } from '@/types';

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 在这里可以添加认证token等
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API请求错误:', error);
    return Promise.reject(error);
  }
);

// 文档API
export const documentApi = {
  // 获取文档列表
  getDocuments: (type?: string, category?: string): Promise<Document[]> => {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (category) params.append('category', category);
    
    return api.get(`/documents?${params.toString()}`);
  },

  // 获取单个文档
  getDocument: (id: string): Promise<Document> => {
    return api.get(`/documents/${id}`);
  },

  // 创建文档
  createDocument: (data: CreateDocumentParams): Promise<Document> => {
    return api.post('/documents', data);
  },

  // 上传文档
  uploadDocument: (file: File, data: { title: string; type?: string; category?: string; author: string }): Promise<Document> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', data.title);
    if (data.type) formData.append('type', data.type);
    if (data.category) formData.append('category', data.category);
    formData.append('author', data.author);
    
    return api.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // 更新文档
  updateDocument: (id: string, data: UpdateDocumentParams): Promise<Document> => {
    return api.put(`/documents/${id}`, data);
  },

  // 删除文档
  deleteDocument: (id: string): Promise<void> => {
    return api.delete(`/documents/${id}`);
  },

  // 获取文档版本历史
  getDocumentVersions: (id: string): Promise<DocumentVersion[]> => {
    return api.get(`/documents/${id}/versions`);
  },

  // 置顶/取消置顶文档
  toggleDocumentTop: (id: string, isTop: boolean): Promise<Document> => {
    return api.patch(`/documents/${id}/top`, { isTop });
  },

  // AI修改文档
  aiModifyDocument: (id: string, modification: string, author: string): Promise<Document> => {
    return api.post(`/documents/${id}/ai-modify`, { modification, author });
  },
};

// 搜索API
export const searchApi = {
  // 搜索文档
  searchDocuments: (query: string, type?: string): Promise<SearchResult[]> => {
    const params = new URLSearchParams();
    params.append('q', query);
    if (type) params.append('type', type);
    
    return api.get(`/search?${params.toString()}`);
  },

  // 获取搜索建议
  getSearchSuggestions: (query: string): Promise<string[]> => {
    const params = new URLSearchParams();
    params.append('q', query);
    
    return api.get(`/search/suggestions?${params.toString()}`);
  },
};

// 帮助API
export const helpApi = {
  // 生成功能使用说明
  generateGuide: (documentId: string, author: string): Promise<Document> => {
    return api.post('/help/generate-guide', { documentId, author });
  },

  // 生成常见问题
  generateFaq: (documentId: string, author: string): Promise<Document> => {
    return api.post('/help/generate-faq', { documentId, author });
  },

  // 获取帮助文档
  getHelpDocuments: (type?: string): Promise<Document[]> => {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    
    return api.get(`/help?${params.toString()}`);
  },
};

// 健康检查API
export const healthApi = {
  checkHealth: (): Promise<{ status: string; timestamp: string }> => {
    return api.get('/health');
  },
};

export default api;