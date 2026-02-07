#!/bin/bash

echo "🚀 正在启动本地服务器..."
echo "📁 项目目录: $(pwd)"
echo ""
echo "在浏览器中打开以下地址："
echo "🌐 http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "----------------------------------------"

# 尝试使用Python 3启动服务器
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer 8000
elif command -v php &> /dev/null; then
    php -S localhost:8000
else
    echo "❌ 错误: 未找到 Python 或 PHP"
    echo "请安装 Python 3: brew install python3"
    exit 1
fi
