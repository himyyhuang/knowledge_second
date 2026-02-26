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