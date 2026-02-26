import { create } from 'zustand';
import { Document, SearchResult, AppState } from '@/types';
import { documentApi, searchApi } from '@/services/api';

interface AppStore extends AppState {
  // Actions
  setDocuments: (documents: Document[]) => void;
  setCurrentDocument: (document: Document | null) => void;
  setSearchResults: (results: SearchResult[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setLeftPanelWidth: (width: number) => void;
  setShowPreviewPanel: (show: boolean) => void;
  setActiveTab: (tab: 'documents' | 'help' | 'faq') => void;
  setSearchQuery: (query: string) => void;
  setSuggestions: (suggestions: string[]) => void;
  setShowSuggestions: (show: boolean) => void;
  
  // Async actions
  fetchDocuments: (type?: string, category?: string) => Promise<void>;
  fetchDocument: (id: string) => Promise<void>;
  searchDocuments: (query: string, type?: string) => Promise<void>;
  fetchSuggestions: (query: string) => Promise<void>;
  clearSearch: () => void;
  updateDocument: (id: string, data: any) => Promise<void>;
}

const initialLeftPanelWidth = typeof window !== 'undefined' && window.innerWidth > 768 
  ? window.innerWidth * 0.35 
  : window.innerWidth;

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  documents: [],
  currentDocument: null,
  searchResults: [],
  isLoading: false,
  error: null,
  leftPanelWidth: initialLeftPanelWidth,
  showPreviewPanel: false,
  activeTab: 'documents',
  searchQuery: '',
  suggestions: [],
  showSuggestions: false,

  // Actions
  setDocuments: (documents) => set({ documents }),
  setCurrentDocument: (document) => set({ currentDocument: document }),
  setSearchResults: (results) => set({ searchResults: results }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setLeftPanelWidth: (width) => set({ leftPanelWidth: width }),
  setShowPreviewPanel: (show) => set({ showPreviewPanel: show }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSuggestions: (suggestions) => set({ suggestions }),
  setShowSuggestions: (show) => set({ showSuggestions: show }),

  // Async actions
  fetchDocuments: async (type, category) => {
    try {
      set({ isLoading: true, error: null });
      const documents = await documentApi.getDocuments(type, category);
      set({ documents, isLoading: false });
    } catch (error) {
      console.error('获取文档列表失败:', error);
      set({ error: '获取文档列表失败', isLoading: false });
    }
  },

  fetchDocument: async (id) => {
    try {
      set({ isLoading: true, error: null });
      const document = await documentApi.getDocument(id);
      set({ currentDocument: document, isLoading: false, showPreviewPanel: true });
    } catch (error) {
      console.error('获取文档失败:', error);
      set({ error: '获取文档失败', isLoading: false });
    }
  },

  searchDocuments: async (query, type) => {
    try {
      set({ isLoading: true, error: null });
      const results = await searchApi.searchDocuments(query, type);
      set({ searchResults: results, isLoading: false });
    } catch (error) {
      console.error('搜索失败:', error);
      set({ error: '搜索失败', isLoading: false });
    }
  },

  fetchSuggestions: async (query) => {
    try {
      if (!query.trim()) {
        set({ suggestions: [], showSuggestions: false });
        return;
      }
      
      const suggestions = await searchApi.getSearchSuggestions(query);
      set({ suggestions, showSuggestions: suggestions.length > 0 });
    } catch (error) {
      console.error('获取搜索建议失败:', error);
      set({ suggestions: [], showSuggestions: false });
    }
  },

  clearSearch: () => {
    set({
      searchResults: [],
      searchQuery: '',
      suggestions: [],
      showSuggestions: false
    });
  },

  updateDocument: async (id: string, data: any) => {
    try {
      const updatedDocument = await documentApi.updateDocument(id, data);
      setCurrentDocument(updatedDocument);
      
      // 更新文档列表中的对应文档
      set(state => ({
        documents: state.documents.map(doc => 
          doc.id === id ? updatedDocument : doc
        )
      }));
    } catch (error) {
      console.error('更新文档失败:', error);
      set({ error: '更新文档失败' });
    }
  },
}));