import React, { useState, useRef } from 'react';
import { ArrowLeft, Edit, Save, X, FileText, User, Clock, MoreVertical, Star } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { Document } from '@/types';
import RichEditor from './RichEditor';

const DocumentPreview: React.FC = () => {
  const {
    currentDocument,
    showPreviewPanel,
    setShowPreviewPanel,
    updateDocument,
    setCurrentDocument
  } = useAppStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showDocumentMenu, setShowDocumentMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  if (!currentDocument || !showPreviewPanel) {
    return null;
  }

  const handleEdit = () => {
    setEditContent(currentDocument.content);
    setIsEditing(true);
    setShowDocumentMenu(false);
  };

  const handleSave = async () => {
    if (!editContent.trim()) return;

    setIsSaving(true);
    try {
      await updateDocument(currentDocument.id, {
        content: editContent,
        author: currentDocument.author
      });
      
      setCurrentDocument({
        ...currentDocument,
        content: editContent,
        updatedAt: new Date().toISOString()
      });
      
      setIsEditing(false);
    } catch (error) {
      console.error('保存文档失败:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditContent(currentDocument.content);
    setIsEditing(false);
  };

  const handleClose = () => {
    setShowPreviewPanel(false);
    setIsEditing(false);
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
    <div className="flex flex-col h-full bg-white border-l border-border">
      {/* 头部 */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <button
            className="p-1 rounded hover:bg-secondary"
            onClick={handleClose}
            title="关闭"
          >
            <ArrowLeft size={18} />
          </button>
          <h2 className="text-lg font-medium truncate">
            {currentDocument.title}
          </h2>
          {currentDocument.isTop && (
            <Star size={16} className="text-yellow-500 fill-current" />
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                className="flex items-center gap-1 px-3 py-1 border border-border rounded hover:bg-secondary disabled:opacity-50"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <div className="loading-spinner" />
                ) : (
                  <Save size={16} />
                )}
                <span className="text-sm">保存</span>
              </button>
              <button
                className="flex items-center gap-1 px-3 py-1 border border-border rounded hover:bg-secondary"
                onClick={handleCancel}
              >
                <X size={16} />
                <span className="text-sm">取消</span>
              </button>
            </>
          ) : (
            <div className="relative">
              <button
                className="p-1 rounded hover:bg-secondary"
                onClick={() => setShowDocumentMenu(!showDocumentMenu)}
              >
                <MoreVertical size={18} />
              </button>
              
              {showDocumentMenu && (
                <div
                  ref={menuRef}
                  className="absolute right-0 top-8 z-10 bg-white border border-border rounded shadow-lg py-1 min-w-40"
                >
                  <button
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary"
                    onClick={handleEdit}
                  >
                    <Edit size={14} />
                    编辑文档
                  </button>
                  <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary">
                    <FileText size={14} />
                    查看历史版本
                  </button>
                  <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary">
                    <Star size={14} />
                    {currentDocument.isTop ? '取消置顶' : '置顶文档'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 文档信息 */}
      <div className="px-4 py-3 border-b border-border bg-secondary">
        <div className="flex items-center gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>作者: {currentDocument.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>更新: {formatDate(currentDocument.updatedAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>类型: {
              currentDocument.type === 'document' ? '项目文档' :
              currentDocument.type === 'help' ? '使用说明' : '常见问题'
            }</span>
          </div>
        </div>
      </div>

      {/* 文档内容 */}
      <div className="flex-1 overflow-y-auto p-4">
        {isEditing ? (
          <RichEditor
            value={editContent}
            onChange={setEditContent}
            placeholder="请输入文档内容..."
            disabled={isSaving}
          />
        ) : (
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: currentDocument.content }}
          />
        )}
      </div>
    </div>
  );
};

export default DocumentPreview;