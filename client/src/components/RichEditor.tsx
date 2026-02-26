import React, { useState, useRef, useEffect } from 'react';
import { Bold, Italic, List, ListOrdered, Image, Send } from 'lucide-react';

interface RichEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  showSendButton?: boolean;
  onSend?: () => void;
}

const RichEditor: React.FC<RichEditorProps> = ({
  value,
  onChange,
  placeholder = '请输入内容...',
  disabled = false,
  showSendButton = false,
  onSend
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isList, setIsList] = useState(false);
  const [isOrderedList, setIsOrderedList] = useState(false);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      const newValue = editorRef.current.innerHTML;
      onChange(newValue);
      updateToolbarState();
    }
  };

  const updateToolbarState = () => {
    if (editorRef.current) {
      setIsBold(document.queryCommandState('bold'));
      setIsItalic(document.queryCommandState('italic'));
      setIsList(document.queryCommandState('insertUnorderedList'));
      setIsOrderedList(document.queryCommandState('insertOrderedList'));
    }
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    handleInput();
    editorRef.current?.focus();
  };

  const handleBold = () => {
    execCommand('bold');
    setIsBold(!isBold);
  };

  const handleItalic = () => {
    execCommand('italic');
    setIsItalic(!isItalic);
  };

  const handleList = () => {
    execCommand('insertUnorderedList');
    setIsList(!isList);
  };

  const handleOrderedList = () => {
    execCommand('insertOrderedList');
    setIsOrderedList(!isOrderedList);
  };

  const handleImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageUrl = e.target?.result as string;
          execCommand('insertImage', imageUrl);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !showSendButton) {
      e.preventDefault();
      execCommand('insertParagraph');
    }
  };

  return (
    <div className="rich-editor-container">
      <div className="rich-editor-toolbar">
        <button
          type="button"
          className={`toolbar-button ${isBold ? 'active' : ''}`}
          onClick={handleBold}
          disabled={disabled}
          title="加粗"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          className={`toolbar-button ${isItalic ? 'active' : ''}`}
          onClick={handleItalic}
          disabled={disabled}
          title="斜体"
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          className={`toolbar-button ${isList ? 'active' : ''}`}
          onClick={handleList}
          disabled={disabled}
          title="无序列表"
        >
          <List size={16} />
        </button>
        <button
          type="button"
          className={`toolbar-button ${isOrderedList ? 'active' : ''}`}
          onClick={handleOrderedList}
          disabled={disabled}
          title="有序列表"
        >
          <ListOrdered size={16} />
        </button>
        <button
          type="button"
          className="toolbar-button"
          onClick={handleImage}
          disabled={disabled}
          title="插入图片"
        >
          <Image size={16} />
        </button>
      </div>
      <div
        ref={editorRef}
        className="rich-editor"
        contentEditable={!disabled}
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        style={{
          minHeight: '200px',
          maxHeight: '400px',
          overflowY: 'auto',
          padding: '12px',
          outline: 'none',
        }}
        data-placeholder={placeholder}
      />
      {showSendButton && (
        <div className="flex justify-end p-2 border-t border-border">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-secondary"
            onClick={onSend}
            disabled={disabled || !value.trim()}
          >
            <Send size={16} />
            发送
          </button>
        </div>
      )}
    </div>
  );
};

export default RichEditor;