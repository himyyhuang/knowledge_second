import React, { useState, useEffect } from 'react';
import { FileText, Plus, Search, MoreVertical, Clock, User, Star, ChevronDown } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { Document } from '@/types';

const DocumentList: React.FC = () => {
  const {
    documents,
    currentDocument,
    searchResults,
    searchQuery,
    activeTab,
    isLoading,
    fetchDocuments,
    fetchDocument,
    setActiveTab,
    setCurrentDocument,
    setShowPreviewPanel
  } = useAppStore();

  const [localDocuments, setLocalDocuments] = useState<Document[]>([]);
  const [showDocumentMenu, setShowDocumentMenu] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'updatedAt' | 'title' | 'author'>('updatedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    fetchDocuments(activeTab === 'documents' ? undefined : activeTab);
  }, [activeTab, fetchDocuments]);

  useEffect(() => {
    // 如果有搜索查询，显示搜索结果，否则显示所有文档
    const docs = searchQuery ? searchResults.map(r => r.document) : documents;
    
    // 排序文档
    const sortedDocs = [...docs].sort((a, b) => {
      let aValue: any = a[sortBy];
      let bValue: any = b[sortBy];
      
      if (sortBy === 'updatedAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    setLocalDocuments(sortedDocs);
  }, [documents, searchResults, searchQuery, sortBy, sortOrder]);

  const handleDocumentClick = (document: Document) => {
    if (currentDocument?.id === document.id) {
      // 如果点击的是当前文档，切换预览面板
      setShowPreviewPanel(true);
    } else {
      fetchDocument(document.id);
    }
  };

  const handleSort = (field: 'updatedAt' | 'title' | 'author') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      const hours = Math.floor(diffTime / (1000 * 60 * 60));
      if (hours === 0) {
        const minutes = Math.floor(diffTime / (1000 * 60));
        return minutes === 0 ? '刚刚' : `${minutes}分钟前`;
      }
      return `${hours}小时前`;
    } else if (diffDays === 1) {
      return '昨天';
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  const getTabLabel = () => {
    switch (activeTab) {
      case 'documents':
        return '项目文档';
      case 'help':
        return '功能使用说明';
      case 'faq':
        return '常见问题';
      default:
        return '文档';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-border">
      {/* 头部 */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">{getTabLabel()}</h2>
          <button
            className="flex items-center gap-2 px-3 py-1 border border-border rounded hover:bg-secondary"
            title="新增文档"
          >
            <Plus size={16} />
            <span className="text-sm">新增</span>
          </button>
        </div>
        
        {/* 搜索框 */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light" />
          <input
            type="text"
            placeholder="搜索文档..."
            className="w-full pl-10 pr-4 py-2 border border-border rounded focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* 标签页切换 */}
      <div className="flex border-b border-border">
        <button
          className={`flex-1 py-2 text-sm border-b-2 transition-colors ${
            activeTab === 'documents'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
          onClick={() => setActiveTab('documents')}
        >
          项目文档
        </button>
        <button
          className={`flex-1 py-2 text-sm border-b-2 transition-colors ${
            activeTab === 'help'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
          onClick={() => setActiveTab('help')}
        >
          使用说明
        </button>
        <button
          className={`flex-1 py-2 text-sm border-b-2 transition-colors ${
            activeTab === 'faq'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
          onClick={() => setActiveTab('faq')}
        >
          常见问题
        </button>
      </div>

      {/* 排序选项 */}
      <div className="px-4 py-2 border-b border-border flex items-center justify-between">
        <span className="text-sm text-text-secondary">
          {searchQuery ? `找到 ${localDocuments.length} 个结果` : `共 ${localDocuments.length} 个文档`}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-light">排序:</span>
          <button
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary"
            onClick={() => handleSort('updatedAt')}
          >
            更新时间
            {sortBy === 'updatedAt' && (
              <ChevronDown size={12} className={sortOrder === 'asc' ? 'rotate-180' : ''} />
            )}
          </button>
          <button
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary"
            onClick={() => handleSort('title')}
          >
            标题
            {sortBy === 'title' && (
              <ChevronDown size={12} className={sortOrder === 'asc' ? 'rotate-180' : ''} />
            )}
          </button>
        </div>
      </div>

      {/* 文档列表 */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="loading-spinner" />
          </div>
        ) : localDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-text-secondary">
            <FileText size={48} className="mb-2 text-text-light" />
            <p className="text-sm">
              {searchQuery ? '未找到匹配的文档' : '暂无文档'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border-light">
            {localDocuments.map((document) => (
              <li
                key={document.id}
                className={`group relative hover:bg-secondary cursor-pointer transition-colors ${
                  currentDocument?.id === document.id ? 'bg-secondary border-l-2 border-primary' : ''
                }`}
                onClick={() => handleDocumentClick(document)}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {document.isTop && (
                          <Star size={14} className="text-yellow-500 fill-current" />
                        )}
                        <h3 className="text-sm font-medium truncate text-text-primary">
                          {document.title}
                        </h3>
                      </div>
                      <p className="text-xs text-text-secondary line-clamp-2 mb-2">
                        {document.content.replace(/<[^>]*>/g, '').substring(0, 100)}...
                      </p>
                      <div className="flex items-center gap-3 text-xs text-text-light">
                        <div className="flex items-center gap-1">
                          <User size={12} />
                          <span>{document.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{formatDate(document.updatedAt)}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-secondary transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDocumentMenu(
                          showDocumentMenu === document.id ? null : document.id
                        );
                      }}
                    >
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
                
                {/* 文档操作菜单 */}
                {showDocumentMenu === document.id && (
                  <div className="absolute right-4 top-12 z-10 bg-white border border-border rounded shadow-lg py-1 min-w-40">
                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-secondary">
                      编辑
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-secondary">
                      删除
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-secondary">
                      {document.isTop ? '取消置顶' : '置顶'}
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-secondary">
                      输出使用说明
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-secondary">
                      输出常见问题
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DocumentList;