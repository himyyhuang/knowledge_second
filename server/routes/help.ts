import express from 'express';
import { Database } from '../database';

const router = express.Router();

// 生成功能使用说明
router.post('/generate-guide', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { documentId, author } = req.body;
    
    if (!documentId || !author) {
      return res.status(400).json({ error: '文档ID和作者是必填项' });
    }
    
    const document = await db.getDocument(documentId);
    if (!document) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    // 这里应该有AI生成使用说明的逻辑，简化处理直接基于文档内容生成
    const guideContent = `
# ${document.title} - 使用说明

## 概述
${document.content.substring(0, 200)}...

## 使用步骤
1. 打开知识宇宙系统
2. 在左侧文档列表中找到"${document.title}"
3. 点击文档标题查看详细内容
4. 根据文档内容进行相应操作

## 注意事项
- 请仔细阅读文档内容
- 如有疑问可联系文档作者: ${document.author}
- 文档最后更新时间: ${document.updatedAt}

## 常见问题
- 问：如何找到这个文档？
  答：在左侧文档列表中按更新时间排序即可找到
- 问：文档内容如何更新？
  答：点击文档右侧的编辑按钮进行修改
    `;
    
    const guide = await db.createDocument({
      title: `${document.title} - 使用说明`,
      content: guideContent,
      type: 'help',
      author,
      isTop: false
    });
    
    res.json(guide);
  } catch (error) {
    console.error('生成使用说明失败:', error);
    res.status(500).json({ error: '生成使用说明失败' });
  }
});

// 生成常见问题
router.post('/generate-faq', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { documentId, author } = req.body;
    
    if (!documentId || !author) {
      return res.status(400).json({ error: '文档ID和作者是必填项' });
    }
    
    const document = await db.getDocument(documentId);
    if (!document) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    // 这里应该有AI生成常见问题的逻辑，简化处理直接基于文档内容生成
    const faqContent = `
# ${document.title} - 常见问题

## 关于文档内容
- 问：这个文档的主要用途是什么？
  答：${document.content.substring(0, 100)}...

- 问：文档作者是谁？
  答：文档作者是${document.author}

- 问：文档最后更新时间是什么时候？
  答：最后更新时间是${document.updatedAt}

## 关于使用方法
- 问：如何使用这个文档？
  答：在知识宇宙系统中找到该文档，点击查看详细内容，按照文档说明进行操作

- 问：如果文档内容有误怎么办？
  答：可以点击文档右侧的编辑按钮进行修改，或者联系文档作者

## 关于知识宇宙系统
- 问：知识宇宙系统是什么？
  答：知识宇宙是面向项目团队的轻量化工作提效知识库+需求协同工具

- 问：如何快速找到需要的文档？
  答：使用底部搜索框输入关键词，系统会自动匹配相关文档
    `;
    
    const faq = await db.createDocument({
      title: `${document.title} - 常见问题`,
      content: faqContent,
      type: 'faq',
      author,
      isTop: false
    });
    
    res.json(faq);
  } catch (error) {
    console.error('生成常见问题失败:', error);
    res.status(500).json({ error: '生成常见问题失败' });
  }
});

// 获取帮助文档
router.get('/', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { type } = req.query;
    
    const documents = await db.getDocuments(type as string);
    
    res.json(documents);
  } catch (error) {
    console.error('获取帮助文档失败:', error);
    res.status(500).json({ error: '获取帮助文档失败' });
  }
});

export default router;