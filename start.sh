#!/bin/bash

echo "知识宇宙 - 启动脚本"
echo

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "错误: 未检测到Node.js，请先安装Node.js (版本 >= 16.0.0)"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

echo "检测到Node.js，开始安装依赖..."
echo

# 安装根目录依赖
echo "安装根目录依赖..."
npm install
if [ $? -ne 0 ]; then
    echo "错误: 根目录依赖安装失败"
    exit 1
fi

# 安装前端依赖
echo "安装前端依赖..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "错误: 前端依赖安装失败"
    exit 1
fi

cd ..

echo
echo "依赖安装完成，启动开发服务器..."
echo

# 启动开发服务器
echo "启动知识宇宙开发服务器..."
echo "前端地址: http://localhost:5173"
echo "后端地址: http://localhost:3001"
echo
npm run dev