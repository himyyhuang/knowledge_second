import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { Database, Document } from '../database';

const router = express.Router();

// 配置文件上传
const uploadDir = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760') // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.doc', '.docx', '.xls', '.xlsx', '.pdf'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('仅支持Word、Excel、PDF格式文档'));
    }
  }
});

// 获取文档列表
router.get('/', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { type, category } = req.query;
    
    const documents = await db.getDocuments(
      type as string,
      category as string
    );
    
    res.json(documents);
  } catch (error) {
    console.error('获取文档列表失败:', error);
    res.status(500).json({ error: '获取文档列表失败' });
  }
});

// 获取单个文档
router.get('/:id', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    
    const document = await db.getDocument(id);
    
    if (!document) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    res.json(document);
  } catch (error) {
    console.error('获取文档失败:', error);
    res.status(500).json({ error: '获取文档失败' });
  }
});

// 创建文档
router.post('/', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { title, content, type = 'document', category, author } = req.body;
    
    if (!title || !content || !author) {
      return res.status(400).json({ error: '标题、内容和作者是必填项' });
    }
    
    // 检查标题是否重复
    const existingDocs = await db.getDocuments();
    const duplicate = existingDocs.find(doc => doc.title === title);
    if (duplicate) {
      return res.status(400).json({ error: '该标题已存在，请修改标题后提交' });
    }
    
    const document = await db.createDocument({
      title,
      content,
      type,
      category,
      author,
      isTop: false
    });
    
    res.status(201).json(document);
  } catch (error) {
    console.error('创建文档失败:', error);
    res.status(500).json({ error: '创建文档失败' });
  }
});

// 上传文档
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { title, type = 'document', category, author } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ error: '标题和作者是必填项' });
    }
    
    if (!req.file) {
      return res.status(400).json({ error: '请选择要上传的文件' });
    }
    
    // 检查标题是否重复
    const existingDocs = await db.getDocuments();
    const duplicate = existingDocs.find(doc => doc.title === title);
    if (duplicate) {
      return res.status(400).json({ error: '该标题已存在，请修改标题后提交' });
    }
    
    // 这里应该有文档内容提取逻辑，简化处理直接使用文件名作为内容
    const content = `上传的文档: ${req.file.originalname}`;
    
    const document = await db.createDocument({
      title,
      content,
      type,
      category,
      author,
      isTop: false,
      originalFileName: req.file.originalname,
      filePath: req.file.path
    });
    
    res.status(201).json(document);
  } catch (error) {
    console.error('上传文档失败:', error);
    res.status(500).json({ error: '上传文档失败' });
  }
});

// 更新文档
router.put('/:id', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    const { title, content, type, category, author, isTop } = req.body;
    
    // 检查文档是否存在
    const existingDoc = await db.getDocument(id);
    if (!existingDoc) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    // 检查标题是否重复（排除当前文档）
    if (title && title !== existingDoc.title) {
      const existingDocs = await db.getDocuments();
      const duplicate = existingDocs.find(doc => doc.title === title && doc.id !== id);
      if (duplicate) {
        return res.status(400).json({ error: '该标题已存在，请修改标题后提交' });
      }
    }
    
    const updates: Partial<Document> = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (type !== undefined) updates.type = type;
    if (category !== undefined) updates.category = category;
    if (author !== undefined) updates.author = author;
    if (isTop !== undefined) updates.isTop = isTop;
    
    const document = await db.updateDocument(id, updates);
    
    res.json(document);
  } catch (error) {
    console.error('更新文档失败:', error);
    res.status(500).json({ error: '更新文档失败' });
  }
});

// 删除文档
router.delete('/:id', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    
    const success = await db.deleteDocument(id);
    
    if (!success) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    res.json({ message: '文档删除成功' });
  } catch (error) {
    console.error('删除文档失败:', error);
    res.status(500).json({ error: '删除文档失败' });
  }
});

// 获取文档版本历史
router.get('/:id/versions', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    
    const versions = await db.getVersions(id);
    
    res.json(versions);
  } catch (error) {
    console.error('获取文档版本失败:', error);
    res.status(500).json({ error: '获取文档版本失败' });
  }
});

// 置顶/取消置顶文档
router.patch('/:id/top', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    const { isTop } = req.body;
    
    const document = await db.updateDocument(id, { isTop });
    
    if (!document) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    res.json(document);
  } catch (error) {
    console.error('更新文档置顶状态失败:', error);
    res.status(500).json({ error: '更新文档置顶状态失败' });
  }
});

// AI修改文档
router.post('/:id/ai-modify', async (req, res) => {
  try {
    const db = req.app.locals.db as Database;
    const { id } = req.params;
    const { modification, author } = req.body;
    
    if (!modification || !author) {
      return res.status(400).json({ error: '修改内容和作者是必填项' });
    }
    
    const document = await db.getDocument(id);
    if (!document) {
      return res.status(404).json({ error: '文档不存在' });
    }
    
    // 这里应该有AI处理逻辑，简化处理直接在文档内容后添加修改说明
    const modifiedContent = `${document.content}\n\n[AI修改]: ${modification}`;
    
    const updatedDocument = await db.updateDocument(id, {
      content: modifiedContent,
      author
    });
    
    // 创建版本记录
    await db.createVersion({
      documentId: id,
      content: document.content,
      author,
      changeDescription: modification
    });
    
    res.json(updatedDocument);
  } catch (error) {
    console.error('AI修改文档失败:', error);
    res.status(500).json({ error: 'AI修改文档失败' });
  }
});

export default router;