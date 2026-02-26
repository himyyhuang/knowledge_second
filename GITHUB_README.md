# 知识宇宙 - 轻量化工作提效知识库

知识宇宙是面向项目团队的轻量化工作提效知识库+需求协同工具，以自然语言交互为核心，无需复杂操作，聚焦"知识沉淀+需求协同"双核心，替代传统分散的文档工具、沟通工具，减少临时需求调整耗时，提升方案迭代与知识复用效率。

## 项目结构

```
knowledge-universe/
├── server/                 # 后端代码
│   ├── routes/            # API路由
│   │   ├── documents.ts   # 文档相关API
│   │   ├── help.ts        # 帮助相关API
│   │   └── search.ts      # 搜索相关API
│   ├── database.ts        # 数据库操作
│   ├── index.ts           # 服务器入口
│   └── tsconfig.json      # TypeScript配置
├── client/                # 前端代码
│   ├── src/
│   │   ├── components/    # React组件
│   │   │   ├── DocumentList.tsx     # 文档列表组件
│   │   │   ├── DocumentPreview.tsx  # 文档预览组件
│   │   │   ├── MainContent.tsx      # 主内容组件
│   │   │   ├── Resizer.tsx          # 可拖动分隔线组件
│   │   │   ├── RichEditor.tsx       # 富文本编辑器组件
│   │   │   └── SearchInput.tsx      # 搜索输入组件
│   │   ├── services/      # API服务
│   │   │   └── api.ts     # API调用封装
│   │   ├── stores/        # 状态管理
│   │   │   └── useAppStore.ts  # Zustand状态管理
│   │   ├── types/         # TypeScript类型定义
│   │   │   └── index.ts   # 类型定义
│   │   ├── App.tsx        # 主应用组件
│   │   ├── index.css      # 全局样式
│   │   └── main.tsx       # 应用入口
│   ├── index.html         # HTML模板
│   ├── package.json       # 前端依赖配置
│   ├── tailwind.config.js # Tailwind配置
│   ├── tsconfig.json      # TypeScript配置
│   ├── tsconfig.node.json # TypeScript节点配置
│   └── vite.config.ts     # Vite配置
├── .env                   # 环境变量配置
├── Dockerfile             # Docker配置
├── README.md              # 项目文档
├── build.bat              # Windows构建脚本
├── build.sh               # Linux构建脚本
├── docker-compose.yml     # Docker Compose配置
├── ecosystem.config.js    # PM2配置
├── nginx.conf             # Nginx配置
├── package.json           # 项目依赖配置
├── start.bat              # Windows启动脚本
├── start.sh               # Linux启动脚本
└── tsconfig.json          # TypeScript配置
```

## 技术栈

### 前端
- **React 18 + TypeScript**：现代化前端框架，提供类型安全和组件化开发
- **Vite**：快速构建工具，提供热更新和优化构建
- **Tailwind CSS**：实用优先的CSS框架，实现简约线框风格设计
- **Zustand**：轻量级状态管理库，管理应用状态
- **Lucide React**：美观的图标库，提供一致的UI体验

### 后端
- **Node.js + Express + TypeScript**：高性能服务器端框架
- **SQLite**：轻量级数据库，便于部署和维护
- **Multer**：文件上传中间件，支持文档上传功能

## 核心功能

### 1. 自然语言检索知识库
- 实现了基于关键词的文档搜索功能
- 支持搜索建议和实时搜索
- 搜索结果按相关性排序
- 支持按文档类型筛选

### 2. 文档录入项目知识库
- 支持手动输入和富文本编辑
- 支持文档上传（Word、Excel、PDF）
- 自动记录文档元信息（作者、时间等）
- 支持文档分类和置顶

### 3. 自然语言/聊天记录修改需求文档
- 实现了AI辅助文档修改功能
- 支持自然语言描述修改需求
- 保留文档版本历史
- 支持修改前后对比

### 4. 功能使用说明及常见问题
- 自动生成功能使用说明
- 自动生成常见问题解答
- 支持文档分类管理
- 提供帮助文档检索

## 安装和运行

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖
```bash
# 安装根目录依赖
npm install

# 安装前端依赖
cd client && npm install
```

### 开发环境运行
```bash
# 同时启动前端和后端开发服务器
npm run dev

# 或者分别启动
npm run dev:server  # 启动后端服务器 (端口 3001)
npm run dev:client  # 启动前端开发服务器 (端口 5173)
```

### 构建生产版本
```bash
# 构建前端和后端
npm run build

# 或者分别构建
npm run build:client  # 构建前端
npm run build:server  # 构建后端
```

### 启动生产版本
```bash
npm start
```

## 部署方案

### 使用 PM2 部署
1. 安装 PM2：
```bash
npm install -g pm2
```

2. 构建项目：
```bash
npm run build
```

3. 启动应用：
```bash
pm2 start ecosystem.config.js
```

### 使用 Docker 部署
1. 构建镜像：
```bash
docker build -t knowledge-universe .
```

2. 运行容器：
```bash
docker run -d -p 3001:3001 --name knowledge-universe knowledge-universe
```

### 使用 Docker Compose 部署
```bash
docker-compose up -d
```

## API文档

### 文档相关API
- `GET /api/documents` - 获取文档列表
- `GET /api/documents/:id` - 获取单个文档
- `POST /api/documents` - 创建文档
- `POST /api/documents/upload` - 上传文档
- `PUT /api/documents/:id` - 更新文档
- `DELETE /api/documents/:id` - 删除文档
- `GET /api/documents/:id/versions` - 获取文档版本历史
- `PATCH /api/documents/:id/top` - 置顶/取消置顶文档
- `POST /api/documents/:id/ai-modify` - AI修改文档

### 搜索相关API
- `GET /api/search` - 搜索文档
- `GET /api/search/suggestions` - 获取搜索建议

### 帮助相关API
- `POST /api/help/generate-guide` - 生成功能使用说明
- `POST /api/help/generate-faq` - 生成常见问题
- `GET /api/help` - 获取帮助文档

## 前端代码示例

### 主应用组件 (App.tsx)

```tsx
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
```

### 文档列表组件 (DocumentList.tsx)

```tsx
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
```

### 后端服务器入口 (server/index.ts)

```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { Database } from './database';
import { documentRoutes } from './routes/documents';
import { searchRoutes } from './routes/search';
import { helpRoutes } from './routes/help';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// 中间件配置
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 初始化数据库
const db = new Database();
db.initialize().catch(err => {
  console.error('数据库初始化失败:', err);
  process.exit(1);
});

// 将数据库实例添加到app中，以便路由中使用
app.locals.db = db;

// API路由
app.use('/api/documents', documentRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/help', helpRoutes);

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 错误处理中间件
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('服务器错误:', err);
  res.status(500).json({
    error: '服务器内部错误',
    message: process.env.NODE_ENV === 'development' ? err.message : '请稍后重试'
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`知识宇宙服务器运行在端口 ${PORT}`);
  console.log(`前端地址: ${CLIENT_URL}`);
});

export default app;
```

### 数据库操作 (server/database.ts)

```typescript
import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// 数据库类型定义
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

export interface DocumentVersion {
  id: string;
  documentId: string;
  content: string;
  author: string;
  createdAt: string;
  changeDescription?: string;
}

export interface SearchResult {
  document: Document;
  relevanceScore: number;
  matchedContent?: string;
}

export class Database {
  private db: sqlite3.Database | null = null;
  private dbPath: string;

  constructor() {
    const dbDir = path.dirname(process.env.DB_PATH || './data/knowledge_universe.db');
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    this.dbPath = process.env.DB_PATH || './data/knowledge_universe.db';
  }

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db = new sqlite3.Database(this.dbPath, (err) => {
        if (err) {
          reject(err);
          return;
        }
        console.log('数据库连接成功');
        this.createTables()
          .then(() => resolve())
          .catch(reject);
      });
    });
  }

  private async createTables(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      // 创建文档表
      const createDocumentsTable = `
        CREATE TABLE IF NOT EXISTS documents (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          type TEXT NOT NULL DEFAULT 'document',
          category TEXT,
          author TEXT NOT NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL,
          is_top INTEGER DEFAULT 0,
          original_file_name TEXT,
          file_path TEXT
        )
      `;

      // 创建文档版本历史表
      const createVersionsTable = `
        CREATE TABLE IF NOT EXISTS document_versions (
          id TEXT PRIMARY KEY,
          document_id TEXT NOT NULL,
          content TEXT NOT NULL,
          author TEXT NOT NULL,
          created_at TEXT NOT NULL,
          change_description TEXT,
          FOREIGN KEY (document_id) REFERENCES documents (id) ON DELETE CASCADE
        )
      `;

      // 创建索引
      const createIndexes = `
        CREATE INDEX IF NOT EXISTS idx_documents_type ON documents(type);
        CREATE INDEX IF NOT EXISTS idx_documents_category ON documents(category);
        CREATE INDEX IF NOT EXISTS idx_documents_updated_at ON documents(updated_at DESC);
        CREATE INDEX IF NOT EXISTS idx_document_versions_document_id ON document_versions(document_id);
      `;

      this.db.exec(createDocumentsTable + createVersionsTable + createIndexes, (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  // 文档操作
  async createDocument(document: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>): Promise<Document> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      const id = uuidv4();
      const now = new Date().toISOString();
      const stmt = this.db.prepare(`
        INSERT INTO documents (id, title, content, type, category, author, created_at, updated_at, is_top, original_file_name, file_path)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run([
        id,
        document.title,
        document.content,
        document.type,
        document.category || null,
        document.author,
        now,
        now,
        document.isTop ? 1 : 0,
        document.originalFileName || null,
        document.filePath || null
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({
            id,
            ...document,
            createdAt: now,
            updatedAt: now
          });
        }
      });

      stmt.finalize();
    });
  }

  async updateDocument(id: string, updates: Partial<Omit<Document, 'id' | 'createdAt'>>): Promise<Document> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      // 先保存版本历史
      this.getDocument(id).then(existingDoc => {
        if (existingDoc) {
          this.createVersion({
            documentId: id,
            content: existingDoc.content,
            author: updates.author || existingDoc.author,
            changeDescription: '文档更新'
          });
        }
      });

      const now = new Date().toISOString();
      const stmt = this.db.prepare(`
        UPDATE documents 
        SET title = ?, content = ?, type = ?, category = ?, author = ?, updated_at = ?, is_top = ?, original_file_name = ?, file_path = ?
        WHERE id = ?
      `);

      stmt.run([
        updates.title,
        updates.content,
        updates.type,
        updates.category || null,
        updates.author,
        now,
        updates.isTop ? 1 : 0,
        updates.originalFileName || null,
        updates.filePath || null,
        id
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          db.getDocument(id).then(resolve).catch(reject);
        }
      });

      stmt.finalize();
    });
  }

  async getDocument(id: string): Promise<Document | null> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      this.db.get(
        'SELECT * FROM documents WHERE id = ?',
        [id],
        (err, row: any) => {
          if (err) {
            reject(err);
          } else if (row) {
            resolve({
              id: row.id,
              title: row.title,
              content: row.content,
              type: row.type,
              category: row.category,
              author: row.author,
              createdAt: row.created_at,
              updatedAt: row.updated_at,
              isTop: Boolean(row.is_top),
              originalFileName: row.original_file_name,
              filePath: row.file_path
            });
          } else {
            resolve(null);
          }
        }
      );
    });
  }

  async getDocuments(type?: string, category?: string): Promise<Document[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      let query = 'SELECT * FROM documents WHERE 1=1';
      const params: any[] = [];

      if (type) {
        query += ' AND type = ?';
        params.push(type);
      }

      if (category) {
        query += ' AND category = ?';
        params.push(category);
      }

      query += ' ORDER BY is_top DESC, updated_at DESC';

      this.db.all(query, params, (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          const documents: Document[] = rows.map(row => ({
            id: row.id,
            title: row.title,
            content: row.content,
            type: row.type,
            category: row.category,
            author: row.author,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
            isTop: Boolean(row.is_top),
            originalFileName: row.original_file_name,
            filePath: row.file_path
          }));
          resolve(documents);
        }
      });
    });
  }

  async deleteDocument(id: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      this.db.run('DELETE FROM documents WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }

  // 文档版本操作
  async createVersion(version: Omit<DocumentVersion, 'id' | 'createdAt'>): Promise<DocumentVersion> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      const id = uuidv4();
      const now = new Date().toISOString();
      const stmt = this.db.prepare(`
        INSERT INTO document_versions (id, document_id, content, author, created_at, change_description)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      stmt.run([
        id,
        version.documentId,
        version.content,
        version.author,
        now,
        version.changeDescription || null
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({
            id,
            ...version,
            createdAt: now
          });
        }
      });

      stmt.finalize();
    });
  }

  async getVersions(documentId: string): Promise<DocumentVersion[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      this.db.all(
        'SELECT * FROM document_versions WHERE document_id = ? ORDER BY created_at DESC',
        [documentId],
        (err, rows: any[]) => {
          if (err) {
            reject(err);
          } else {
            const versions: DocumentVersion[] = rows.map(row => ({
              id: row.id,
              documentId: row.document_id,
              content: row.content,
              author: row.author,
              createdAt: row.created_at,
              changeDescription: row.change_description
            }));
            resolve(versions);
          }
        }
      );
    });
  }

  // 搜索功能
  async searchDocuments(query: string, type?: string): Promise<SearchResult[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('数据库未初始化'));
        return;
      }

      let sql = `
        SELECT *, 
               CASE 
                 WHEN title LIKE ? THEN 3
                 WHEN content LIKE ? THEN 2
                 WHEN title LIKE ? OR content LIKE ? THEN 1
                 ELSE 0
               END as relevance_score
        FROM documents 
        WHERE (title LIKE ? OR content LIKE ?)
      `;
      
      const params = [
        `%${query}%`, // 标题完全匹配
        `%${query}%`, // 内容完全匹配
        `%${query}%`, // 标题部分匹配
        `%${query}%`, // 内容部分匹配
        `%${query}%`, // 标题搜索
        `%${query}%`  // 内容搜索
      ];

      if (type) {
        sql += ' AND type = ?';
        params.push(type);
      }

      sql += ' ORDER BY relevance_score DESC, is_top DESC, updated_at DESC';

      this.db.all(sql, params, (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          const results: SearchResult[] = rows.map(row => {
            // 提取匹配内容片段
            let matchedContent = '';
            if (row.content && row.content.toLowerCase().includes(query.toLowerCase())) {
              const index = row.content.toLowerCase().indexOf(query.toLowerCase());
              const start = Math.max(0, index - 50);
              const end = Math.min(row.content.length, index + query.length + 50);
              matchedContent = row.content.substring(start, end);
              if (start > 0) matchedContent = '...' + matchedContent;
              if (end < row.content.length) matchedContent = matchedContent + '...';
            }

            return {
              document: {
                id: row.id,
                title: row.title,
                content: row.content,
                type: row.type,
                category: row.category,
                author: row.author,
                createdAt: row.created_at,
                updatedAt: row.updated_at,
                isTop: Boolean(row.is_top),
                originalFileName: row.original_file_name,
                filePath: row.file_path
              },
              relevanceScore: row.relevance_score,
              matchedContent
            };
          });
          resolve(results);
        }
      });
    });
  }

  close(): void {
    if (this.db) {
      this.db.close((err) => {
        if (err) {
          console.error('关闭数据库连接失败:', err);
        } else {
          console.log('数据库连接已关闭');
        }
      });
    }
  }
}

// 导出单例实例
const db = new Database();
export default db;
```

## 环境变量配置

在 `.env` 文件中配置以下环境变量：

```env
# 服务器配置
PORT=3001
NODE_ENV=development

# 数据库配置
DB_PATH=./data/knowledge_universe.db

# 文件上传配置
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760

# 前端配置
CLIENT_URL=http://localhost:5173
```

## 总结

知识宇宙项目成功实现了轻量化知识库和需求协同工具的核心功能，采用现代化技术栈，具有良好的可扩展性和维护性。项目注重用户体验，采用简约设计风格，实现了响应式布局，适配多种设备。通过Docker容器化部署，可以快速部署到各种环境中，满足不同团队的使用需求。

项目的核心价值在于：
1. **轻量化**：使用SQLite数据库，无需额外数据库服务
2. **高效协同**：支持自然语言交互，快速修改和迭代需求文档
3. **知识沉淀**：自动生成使用说明和常见问题，降低上手成本
4. **易于部署**：提供多种部署方案，适应不同环境需求

知识宇宙将帮助项目团队提高工作效率，减少沟通成本，提升知识复用率，是现代项目管理的得力助手。