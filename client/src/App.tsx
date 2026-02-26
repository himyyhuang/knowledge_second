import React, { useEffect, useState } from 'react';
import DocumentList from './components/DocumentList';
import MainContent from './components/MainContent';
import DocumentPreview from './components/DocumentPreview';
import SearchInput from './components/SearchInput';
import Resizer from './components/Resizer';
import { useAppStore } from './stores/useAppStore';

const App: React.FC = () => {
  const {
    leftPanelWidth,
    showPreviewPanel,
    setLeftPanelWidth,
    fetchDocuments
  } = useAppStore();

  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);

  useEffect(() => {
    // 初始化加载文档
    fetchDocuments();
    
    // 监听窗口大小变化
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);
      
      // 在小屏幕上自动折叠面板
      if (newWidth < 768) {
        setLeftPanelCollapsed(true);
        setRightPanelCollapsed(true);
      } else {
        setLeftPanelCollapsed(false);
        setRightPanelCollapsed(false);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // 初始调用
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [fetchDocuments]);

  const handleLeftPanelResize = (newWidth: number) => {
    // 限制最小和最大宽度
    const minWidth = windowWidth < 768 ? windowWidth : 200;
    const maxWidth = windowWidth < 768 ? windowWidth : windowWidth * 0.5;
    
    if (newWidth >= minWidth && newWidth <= maxWidth) {
      setLeftPanelWidth(newWidth);
    }
  };

  const toggleLeftPanel = () => {
    setLeftPanelCollapsed(!leftPanelCollapsed);
  };

  const toggleRightPanel = () => {
    setRightPanelCollapsed(!rightPanelCollapsed);
  };

  // 计算中间内容区域的宽度
  const getMainContentWidth = () => {
    if (windowWidth < 768) {
      return '100%';
    }
    
    let availableWidth = windowWidth;
    let leftWidth = leftPanelCollapsed ? 0 : leftPanelWidth;
    let rightWidth = showPreviewPanel && !rightPanelCollapsed ? 400 : 0;
    
    // 减去分隔线宽度
    let resizerWidth = 0;
    if (!leftPanelCollapsed) resizerWidth += 4;
    if (showPreviewPanel && !rightPanelCollapsed) resizerWidth += 4;
    
    return availableWidth - leftWidth - rightWidth - resizerWidth;
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* 主内容区域 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧文档列表 */}
        {!leftPanelCollapsed && (
          <>
            <div
              style={{ width: windowWidth < 768 ? '100%' : leftPanelWidth }}
              className="h-full"
            >
              <DocumentList />
            </div>
            <Resizer onResize={handleLeftPanelResize} />
          </>
        )}
        
        {/* 中间内容区域 */}
        <div
          style={{ width: getMainContentWidth() }}
          className="flex flex-col h-full"
        >
          <MainContent />
          
          {/* 底部搜索框 */}
          <div className="p-4 border-t border-border bg-white">
            <SearchInput />
          </div>
        </div>
        
        {/* 右侧文档预览 */}
        {showPreviewPanel && !rightPanelCollapsed && (
          <>
            <Resizer onResize={() => {}} />
            <div style={{ width: 400 }} className="h-full">
              <DocumentPreview />
            </div>
          </>
        )}
      </div>
      
      {/* 移动端面板切换按钮 */}
      {windowWidth < 768 && (
        <div className="flex justify-around p-2 border-t border-border bg-white">
          <button
            className={`flex-1 py-2 text-sm ${!leftPanelCollapsed ? 'border-b-2 border-primary' : ''}`}
            onClick={toggleLeftPanel}
          >
            文档列表
          </button>
          <button
            className={`flex-1 py-2 text-sm ${leftPanelCollapsed && !rightPanelCollapsed ? 'border-b-2 border-primary' : ''}`}
            onClick={() => {
              setLeftPanelCollapsed(true);
              setRightPanelCollapsed(true);
            }}
          >
            搜索与编辑
          </button>
          <button
            className={`flex-1 py-2 text-sm ${!rightPanelCollapsed ? 'border-b-2 border-primary' : ''}`}
            onClick={toggleRightPanel}
            disabled={!showPreviewPanel}
          >
            文档预览
          </button>
        </div>
      )}
    </div>
  );
};

export default App;