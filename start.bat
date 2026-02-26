@echo off
echo 知识宇宙 - 启动脚本
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先安装Node.js (版本 >= 16.0.0)
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

echo 检测到Node.js，开始安装依赖...
echo.

REM 安装根目录依赖
echo 安装根目录依赖...
call npm install
if %errorlevel% neq 0 (
    echo 错误: 根目录依赖安装失败
    pause
    exit /b 1
)

REM 安装前端依赖
echo 安装前端依赖...
cd client
call npm install
if %errorlevel% neq 0 (
    echo 错误: 前端依赖安装失败
    pause
    exit /b 1
)

cd ..

echo.
echo 依赖安装完成，启动开发服务器...
echo.

REM 启动开发服务器
echo 启动知识宇宙开发服务器...
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:3001
echo.
call npm run dev

pause