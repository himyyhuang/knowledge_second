import React, { useState, useRef, useEffect } from 'react';
import { FileText, Search, Plus, Upload, Edit, MessageSquare, HelpCircle, AlertCircle, Save, X } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import RichEditor from './RichEditor';
import { documentApi } from '@/services/api';

const MainContent: React.FC = () => {
  const {
    currentDocument,
    searchResults,
    searchQuery,
    isLoading,
    showPreviewPanel,
    fetchDocument,
    setCurrentDocument,
    setShowPreviewPanel
  } = useAppStore();

  const [activeMode, setActiveMode] = useState<'search' | 'create' | 'edit' | 'ai-modify'>('search');
  const [editorContent, setEditorContent] = useState('');
  const [documentTitle, setDocumentTitle] = useState('');
  const [documentType, setDocumentType] = useState<'document' | 'help' | 'faq'>('document');
  const [documentCategory, setDocumentCategory] = useState('');
  const [aiModification, setAiModification] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentDocument) {
      setDocumentTitle(currentDocument.title);
      setEditorContent(currentDocument.content);
      setDocumentType(currentDocument.type);
      setDocumentCategory(currentDocument.category || '');
    }
  }, [currentDocument]);

  const handleCreateDocument = async () => {
    if (!documentTitle.trim() || !editorContent.trim()) {
      alert('请填写文档标题和内容');
      return;
    }

    setIsCreating(true);
    try {
      const newDocument = await documentApi.createDocument({
        title: documentTitle,
        content: editorContent,
        type: documentType,
        category: documentCategory,
        author: '当前用户' // 实际应用中应该从用户状态获取
      });
      
      // 切换到搜索模式并选中新创建的文档
      setActiveMode('search');
      await fetchDocument(newDocument.id);
      
      // 重置表单
      setDocumentTitle('');
      setEditorContent('');
      setDocumentCategory('');
    } catch (error) {
      console.error('创建文档失败:', error);
      alert('创建文档失败，请重试');
    } finally {
      setIsCreating(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!documentTitle.trim()) {
      alert('请先填写文档标题');
      return;
    }

    setIsUploading(true);
    try {
      const newDocument = await documentApi.uploadDocument(file, {
        title: documentTitle,
        type: documentType,
        category: documentCategory,
        author: '当前用户' // 实际应用中应该从用户状态获取
      });
      
      // 切换到搜索模式并选中新上传的文档
      setActiveMode('search');
      await fetchDocument(newDocument.id);
      
      // 重置表单
      setDocumentTitle('');
      setEditorContent('');
      setDocumentCategory('');
    } catch (error) {
      console.error('上传文档失败:', error);
      alert('上传文档失败，请重试');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAiModify = async () => {
    if (!currentDocument) {
      alert('请先选择要修改的文档');
      return;
    }

    if (!aiModification.trim()) {
      alert('请输入修改要求');
      return;
    }

    try {
      const updatedDocument = await documentApi.aiModifyDocument(
        currentDocument.id,
        aiModification,
        '当前用户' // 实际应用中应该从用户状态获取
      );
      
      setCurrentDocument(updatedDocument);
      setAiModification('');
      setActiveMode('search');
      alert('文档修改成功');
    } catch (error) {
      console.error('AI修改文档失败:', error);
      alert('AI修改文档失败，请重试');
    }
  };

  const handleSearchResultClick = async (documentId: string) => {
    await fetchDocument(documentId);
    setShowPreviewPanel(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* 工具栏 */}
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <button
          className={`flex items-center gap-2 px-3 py-2 border rounded ${
            activeMode === 'search'
              ? 'border-primary bg-secondary'
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => setActiveMode('search')}
        >
          <Search size={16} />
          <span className="text-sm">搜索结果</span>
        </button>
        
        <button
          className={`flex items-center gap-2 px-3 py-2 border rounded ${
            activeMode === 'create'
              ? 'border-primary bg-secondary'
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => setActiveMode('create')}
        >
          <Plus size={16} />
          <span className="text-sm">新建文档</span>
        </button>
        
        <button
          className={`flex items-center gap-2 px-3 py-2 border rounded ${
            activeMode === 'edit'
              ? 'border-primary bg-secondary'
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => {
            if (!currentDocument) {
              alert('请先选择要编辑的文档');
              return;
            }
            setActiveMode('edit');
          }}
          disabled={!currentDocument}
        >
          <Edit size={16} />
          <span className="text-sm">编辑文档</span>
        </button>
        
        <button
          className={`flex items-center gap-2 px-3 py-2 border rounded ${
            activeMode === 'ai-modify'
              ? 'border-primary bg-secondary'
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => {
            if (!currentDocument) {
              alert('请先选择要修改的文档');
              return;
            }
            setActiveMode('ai-modify');
          }}
          disabled={!currentDocument}
        >
          <MessageSquare size={16} />
          <span className="text-sm">AI修改</span>
        </button>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="loading-spinner" />
          </div>
        ) : activeMode === 'search' ? (
          <div className="space-y-4">
            {searchQuery ? (
              <>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <Search size={16} />
                  <span>搜索 "{searchQuery}" 的结果</span>
                </div>
                
                {searchResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-32 text-text-secondary">
                    <AlertCircle size={48} className="mb-2 text-text-light" />
                    <p>未找到相关文档</p>
                    <p className="text-sm">请尝试调整关键词，或录入新文档</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {searchResults.map((result, index) => (
                      <div
                        key={index}
                        className="p-4 border border-border rounded hover:bg-secondary cursor-pointer"
                        onClick={() => handleSearchResultClick(result.document.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-base font-medium text-text-primary">
                            {result.document.title}
                          </h3>
                          <span className="text-xs text-text-light bg-secondary px-2 py-1 rounded">
                            相关度: {result.relevanceScore}
                          </span>
                        </div>
                        
                        {result.matchedContent && (
                          <div className="text-sm text-text-secondary mb-2 p-2 bg-secondary rounded">
                            ...{result.matchedContent}...
                          </div>
                        )}
                        
                        <p className="text-sm text-text-secondary line-clamp-2 mb-2">
                          {result.document.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
                        </p>
                        
                        <div className="flex items-center gap-4 text-xs text-text-light">
                          <span>作者: {result.document.author}</span>
                          <span>更新: {formatDate(result.document.updatedAt)}</span>
                          <span>类型: {
                            result.document.type === 'document' ? '项目文档' :
                            result.document.type === 'help' ? '使用说明' : '常见问题'
                          }</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-text-secondary">
                <FileText size={64} className="mb-4 text-text-light" />
                <h3 className="text-lg font-medium mb-2">欢迎使用知识宇宙</h3>
                <p className="text-sm text-center max-w-md">
                  知识宇宙是面向项目团队的轻量化工作提效知识库+需求协同工具。
                  您可以使用底部搜索框检索文档，或点击上方按钮创建新文档。
                </p>
              </div>
            )}
          </div>
        ) : activeMode === 'create' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">文档标题</label>
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                placeholder="请输入文档标题..."
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:border-primary"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">文档类型</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value as 'document' | 'help' | 'faq')}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:border-primary"
                >
                  <option value="document">项目文档</option>
                  <option value="help">功能使用说明</option>
                  <option value="faq">常见问题</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">文档分类</label>
                <input
                  type="text"
                  value={documentCategory}
                  onChange={(e) => setDocumentCategory(e.target.value)}
                  placeholder="可选，如：需求文档、技术文档等"
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">文档内容</label>
              <RichEditor
                value={editorContent}
                onChange={setEditorContent}
                placeholder="请输入文档内容..."
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary disabled:opacity-50"
                onClick={handleCreateDocument}
                disabled={isCreating || !documentTitle.trim() || !editorContent.trim()}
              >
                {isCreating ? (
                  <div className="loading-spinner" />
                ) : (
                  <Plus size={16} />
                )}
                <span>创建文档</span>
              </button>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-secondary">或</span>
                <button
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary disabled:opacity-50"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading || !documentTitle.trim()}
                >
                  {isUploading ? (
                    <div className="loading-spinner" />
                  ) : (
                    <Upload size={16} />
                  )}
                  <span>上传文档</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".doc,.docx,.xls,.xlsx,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        ) : activeMode === 'edit' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">文档标题</label>
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:border-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">文档内容</label>
              <RichEditor
                value={editorContent}
                onChange={setEditorContent}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary disabled:opacity-50"
                disabled={!documentTitle.trim() || !editorContent.trim()}
              >
                <Save size={16} />
                <span>保存修改</span>
              </button>
              
              <button
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary"
                onClick={() => setActiveMode('search')}
              >
                <X size={16} />
                <span>取消</span>
              </button>
            </div>
          </div>
        ) : activeMode === 'ai-modify' ? (
          <div className="space-y-4">
            <div className="p-4 border border-border rounded bg-secondary">
              <h3 className="font-medium mb-2">当前文档</h3>
              <p className="text-sm text-text-secondary mb-1">标题: {currentDocument?.title}</p>
              <p className="text-sm text-text-secondary">作者: {currentDocument?.author}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">
                <HelpCircle size={16} className="inline mr-1" />
                修改要求
              </label>
              <textarea
                value={aiModification}
                onChange={(e) => setAiModification(e.target.value)}
                placeholder="请描述您希望如何修改这个文档，例如：将用户登录方式增加验证码登录，删除微信登录..."
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:border-primary min-h-32"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary disabled:opacity-50"
                onClick={handleAiModify}
                disabled={!aiModification.trim()}
              >
                <MessageSquare size={16} />
                <span>AI修改</span>
              </button>
              
              <button
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary"
                onClick={() => setActiveMode('search')}
              >
                <X size={16} />
                <span>取消</span>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MainContent;