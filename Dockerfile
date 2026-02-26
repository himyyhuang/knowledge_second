# 使用官方Node.js运行时作为基础镜像
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 复制package.json和package-lock.json（如果存在）
COPY package*.json ./

# 安装根目录依赖
RUN npm ci --only=production

# 复制前端代码
COPY client/package*.json ./client/
COPY client/tsconfig*.json ./client/
COPY client/vite.config.ts ./client/
COPY client/tailwind.config.js ./client/
COPY client/index.html ./client/

# 安装前端依赖并构建
WORKDIR /app/client
RUN npm ci
RUN npm run build

# 复制后端代码
WORKDIR /app
COPY server/ ./server/
COPY tsconfig.json ./

# 构建后端代码
RUN npm run build:server

# 创建必要的目录
RUN mkdir -p data uploads logs

# 暴露端口
EXPOSE 3001

# 设置环境变量
ENV NODE_ENV=production
ENV PORT=3001

# 启动应用
CMD ["npm", "start"]