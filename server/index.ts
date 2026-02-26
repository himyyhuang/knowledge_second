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