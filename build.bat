@echo off
echo 知识宇宙 - 生产环境构建脚本
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先安装Node.js (版本 >= 16.0.0)
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

echo 检测到Node.js，开始构建生产版本...
echo.

REM 安装依赖
echo 安装依赖...
call npm install
if %errorlevel% neq 0 (
    echo 错误: 根目录依赖安装失败
    pause
    exit /b 1
)

cd client
call npm install
if %errorlevel% neq 0 (
    echo 错误: 前端依赖安装失败
    pause
    exit /b 1
)

cd ..

REM 构建项目
echo.
echo 构建项目...
call npm run build
if %errorlevel% neq 0 (
    echo 错误: 项目构建失败
    pause
    exit /b 1
)

echo.
echo 构建完成！
echo 生产文件已生成到 dist 目录
echo 可以使用 'npm start' 启动生产服务器
echo.
pause