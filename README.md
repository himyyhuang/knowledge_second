# 知识宇宙 - 轻量化工作提效知识库

知识宇宙是面向项目团队的轻量化工作提效知识库+需求协同工具，以自然语言交互为核心，无需复杂操作，聚焦"知识沉淀+需求协同"双核心，替代传统分散的文档工具、沟通工具，减少临时需求调整耗时，提升方案迭代与知识复用效率。

## 功能特点

### 核心功能
- **自然语言检索知识库**：通过自然语言快速检索知识库中的所有文档内容
- **文档录入项目知识库**：支持手动输入和文档上传两种录入方式
- **自然语言/聊天记录修改需求文档**：通过自然语言描述或聊天记录自动修改文档
- **功能使用说明及常见问题**：自动生成使用说明和常见问题，降低上手成本

### 界面特点
- **简约线框风格**：简洁明了的界面设计，无复杂阴影、渐变
- **三模块/双模块布局**：左侧内容列表、中间提问与结果区、右侧文档预览与编辑
- **响应式设计**：适配电脑端和移动端，支持不同屏幕尺寸
- **底部固定输入框**：便于随时操作，不随页面滚动变动

## 技术架构

### 前端
- **框架**：React 18 + TypeScript
- **构建工具**：Vite
- **状态管理**：Zustand
- **UI组件**：Tailwind CSS + Lucide React
- **富文本编辑**：自定义富文本编辑器

### 后端
- **框架**：Node.js + Express + TypeScript
- **数据库**：SQLite
- **文件上传**：Multer
- **API设计**：RESTful API

## 快速开始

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

## 部署指南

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

### 环境变量配置
在 `.env` 文件中配置以下环境变量：
```env
# 服务器配置
PORT=3001
NODE_ENV=production

# 数据库配置
DB_PATH=./data/knowledge_universe.db

# 文件上传配置
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760

# 前端配置
CLIENT_URL=http://localhost:5173
```

## 项目结构

```
knowledge-universe/
├── server/                 # 后端代码
│   ├── index.ts           # 服务器入口文件
│   ├── database.ts        # 数据库操作
│   └── routes/            # API路由
│       ├── documents.ts   # 文档相关API
│       ├── search.ts      # 搜索相关API
│       └── help.ts        # 帮助相关API
├── client/                # 前端代码
│   ├── src/
│   │   ├── components/    # React组件
│   │   ├── services/      # API服务
│   │   ├── stores/        # 状态管理
│   │   ├── types/         # TypeScript类型定义
│   │   ├── App.tsx        # 主应用组件
│   │   └── main.tsx       # 应用入口
│   ├── public/            # 静态资源
│   └── index.html         # HTML模板
├── data/                  # 数据库文件目录
├── uploads/               # 上传文件目录
├── package.json           # 项目依赖配置
└── README.md              # 项目说明文档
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

## 贡献指南

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/AmazingFeature`
3. 提交更改：`git commit -m 'Add some AmazingFeature'`
4. 推送到分支：`git push origin feature/AmazingFeature`
5. 提交 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：
- 邮箱：support@knowledgeuniverse.com
- 项目地址：https://github.com/knowledgeuniverse/knowledge-universe

## 更新日志

### v1.0.0 (2024-02-26)
- 初始版本发布
- 实现基础文档管理功能
- 实现自然语言搜索功能
- 实现文档上传和编辑功能
- 实现AI文档修改功能
- 实现响应式设计