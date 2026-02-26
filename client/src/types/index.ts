// 文档类型定义
export interface Document {
  id: string;
  title: string;
  content: string;
  type: 'document' | 'help' | 'faq';
  category?: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  isTop: boolean;
  originalFileName?: string;
  filePath?: string;
}

// 文档版本类型定义
export interface DocumentVersion {
  id: string;
  documentId: string;
  content: string;
  author: string;
  createdAt: string;
  changeDescription?: string;
}

// 搜索结果类型定义
export interface SearchResult {
  document: Document;
  relevanceScore: number;
  matchedContent?: string;
}

// 应用状态类型定义
export interface AppState {
  documents: Document[];
  currentDocument: Document | null;
  searchResults: SearchResult[];
  isLoading: boolean;
  error: string | null;
  leftPanelWidth: number;
  showPreviewPanel: boolean;
  activeTab: 'documents' | 'help' | 'faq';
  searchQuery: string;
  suggestions: string[];
  showSuggestions: boolean;
}

// 用户类型定义
export interface User {
  id: string;
  name: string;
  email: string;
}

// API响应类型定义
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 文档编辑器类型定义
export interface EditorState {
  content: string;
  isEditing: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
}

// 搜索参数类型定义
export interface SearchParams {
  query: string;
  type?: string;
  category?: string;
}

// 文档创建参数类型定义
export interface CreateDocumentParams {
  title: string;
  content: string;
  type?: 'document' | 'help' | 'faq';
  category?: string;
  author: string;
}

// 文档更新参数类型定义
export interface UpdateDocumentParams {
  title?: string;
  content?: string;
  type?: 'document' | 'help' | 'faq';
  category?: string;
  author?: string;
  isTop?: boolean;
}