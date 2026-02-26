import express from 'express';
import { Database } from '../database';

const router = express.Router();

// 搜索文档
router.get('/', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { q, type } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: '搜索关键词是必填项' });
    }
    
    const results = await db.searchDocuments(q, type as string);
    
    res.json(results);
  } catch (error) {
    console.error('搜索失败:', error);
    res.status(500).json({ error: '搜索失败' });
  }
});

// 获取搜索建议
router.get('/suggestions', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.json([]);
    }
    
    // 获取所有文档标题作为建议
    const documents = await db.getDocuments();
    
    // 简单的模糊匹配建议
    const suggestions = documents
      .filter(doc => 
        doc.title.toLowerCase().includes(q.toLowerCase()) ||
        doc.content.toLowerCase().includes(q.toLowerCase())
      )
      .map(doc => doc.title)
      .slice(0, 10); // 限制建议数量
    
    res.json(suggestions);
  } catch (error) {
    console.error('获取搜索建议失败:', error);
    res.status(500).json({ error: '获取搜索建议失败' });
  }
});

export default router;