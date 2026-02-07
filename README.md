# 个人主页网站 - 复刻版本

这是从 https://glittering-toffee-c43c15.netlify.app/ 复刻的个人主页网站。

## 📁 项目结构

```
my-website-project/
├── index.html                 # 主页面
├── script.js                  # 主要JavaScript代码
├── digital-avatar.js          # 数字分身功能
├── api-config.js              # API配置
├── performance-optimizer.js   # 性能优化
├── dat.gui.min.js            # 流体模拟GUI控制库
├── digital-avatar.css        # 数字分身样式
├── iconfont.ttf              # 图标字体
├── logo.png                  # 网站Logo
├── uploads/                  # 上传文件目录
│   ├── lotus-deer-icon.png   # 头像图标
│   └── contact_qr_banner.png # 联系方式二维码
└── README.md                 # 本说明文档
```

## 🚀 快速开始

### 方法1：使用Python启动本地服务器（推荐）

在终端运行：

```bash
cd ~/my-website-project
python3 -m http.server 8000
```

然后打开浏览器访问：http://localhost:8000

### 方法2：使用Node.js的http-server

```bash
# 全局安装http-server（如果还没安装）
npm install -g http-server

# 启动服务器
cd ~/my-website-project
http-server -p 8000
```

### 方法3：使用PHP

```bash
cd ~/my-website-project
php -S localhost:8000
```

## ⚙️ 自定义配置

### 1. 修改个人信息

编辑 `index.html` 或 `script.js`，找到以下内容并修改：

- **名字和介绍**：搜索 "Siri" 替换成你的名字
- **联系方式**：搜索邮箱地址 "602682647@qq.com" 替换成你的邮箱
- **产品列表**：在 script.js 中找到产品配置部分
- **文章列表**：在 script.js 中找到文章配置部分

### 2. 替换头像和图片

- 替换 `logo.png` 为你的网站Logo
- 替换 `uploads/lotus-deer-icon.png` 为你的头像
- 替换 `uploads/contact_qr_banner.png` 为你的联系方式二维码

### 3. 修改颜色主题

在 `index.html` 中找到 Tailwind 配置部分：

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                clay: {
                    bg: '#2D2D2D',        // 背景色
                    base: '#F5F0E6',      // 基础色
                    edge: '#E8E0D5',      // 边缘色
                    // ... 其他颜色
                }
            }
        }
    }
}
```

### 4. 配置数字分身（AI聊天功能）

编辑 `api-config.js`，配置大语言模型API：

```javascript
const API_CONFIG = {
    endpoint: '你的API端点',
    apiKey: '你的API密钥',
    model: '模型名称'
};
```

**注意**：建议使用环境变量存储敏感信息，不要直接提交到Git。

## 🎨 主要功能

- ✨ 流体背景动画效果（WebGL）
- 🤖 数字分身AI聊天
- 📦 产品展示
- 📝 文章列表
- 🎨 图片/视频/证书展示
- 📱 响应式设计
- 🎵 背景音乐
- ⚙️ 管理后台（密码保护）

## 📦 技术栈

- **前端框架**: 原生JavaScript
- **样式**: Tailwind CSS (CDN)
- **3D效果**: WebGL流体模拟
- **图标**: Phosphor Icons
- **字体**: Nunito + Varela Round
- **部署**: 可部署到 Vercel / Netlify / GitHub Pages

## 🌐 部署上线

### 部署到 Vercel

1. 安装 Vercel CLI：`npm install -g vercel`
2. 在项目目录运行：`vercel`
3. 按提示操作即可

### 部署到 Netlify

1. 登录 Netlify：https://netlify.com
2. 拖拽项目文件夹到 Netlify
3. 等待部署完成

### 部署到 GitHub Pages

1. 创建 GitHub 仓库
2. 推送代码到仓库
3. 在仓库设置中启用 GitHub Pages
4. 选择 main 分支作为源

## 📝 注意事项

1. **API密钥安全**：不要将真实的API密钥提交到公开仓库
2. **图片优化**：上传图片前建议压缩，提高加载速度
3. **浏览器兼容性**：建议使用现代浏览器（Chrome、Firefox、Safari）
4. **本地文件限制**：某些功能（如文件上传）在本地服务器上才能正常工作

## 🔧 故障排除

### 页面无法加载
- 确保使用HTTP服务器，不要直接打开HTML文件
- 检查浏览器控制台是否有错误信息

### 流体效果不显示
- 确保浏览器支持WebGL
- 检查显卡驱动是否更新

### API调用失败
- 检查 `api-config.js` 中的配置是否正确
- 确认API密钥是否有效

## 📄 许可证

本项目仅供学习和个人使用。请尊重原作者的版权。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**祝你搭建成功！** 🎉
