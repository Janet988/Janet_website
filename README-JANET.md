# Janet Wu 赛博朋克个人主页

**项目状态：** ✅ 基本搭建完成

---

## 🎉 已完成的改造

### ✅ 1. 配置文件更新
- [x] 更新个人信息（名字、职业、介绍）
- [x] 更新联系方式（邮箱、微信、小红书）
- [x] 配置3个项目展示
- [x] 配置6个常用工具
- [x] 更新文章链接

### ✅ 2. 赛博朋克主题
- [x] 应用赛博朋克配色方案
  - 霓虹粉：#FF006E
  - 电光蓝：#00F0FF
  - 紫罗兰：#8A2BE2
  - 深黑背景：#0A0A0A
- [x] 删除流体背景动画
- [x] 删除设置面板
- [x] 删除背景音乐

### ✅ 3. 素材文件
- [x] 复制所有图片到uploads文件夹
- [x] 配置背景动图（3.主背景动图.gif）
- [x] 配置头像（1.头像.jpg）
- [x] 配置Logo（2.logo.jpg）

### ⏳ 4. 数字分身（待完善）
- [x] 配置Bot ID: 7603808394294198312
- [ ] **需要你提供API Token**
- [x] 设置ESFP风格提示词

---

## 🔑 如何获取Coze API Token

### **快速步骤：**

1. **打开Coze** - https://www.coze.cn/
2. **找到你的Bot** - "Janet AI助手"
3. **点击"发布"**
4. **选择API发布方式**
5. **复制Personal Access Token**（格式：`pat_xxxxx`）
6. **发给我，我帮你配置到api-config.js**

---

## 🚀 如何使用

### **启动本地服务器**
```bash
cd ~/my-website-janet
python3 -m http.server 8000
```

然后在浏览器打开：**http://localhost:8000**

### **当前状态**
- ✅ 服务器正在运行
- ✅ 端口：8000
- ✅ 可以浏览所有内容

---

## 📝 还需要完善的部分

### **1. 数字分身API（重要）**
- 在Coze获取API Token
- 告诉我Token，我帮你配置

### **2. 样式微调（可选）**
- 卡片发光效果强度
- 字体大小和间距
- 颜色微调

### **3. 内容检查（建议）**
- 检查所有文字是否正确
- 测试所有链接是否有效
- 确认项目图片显示正常

---

## 🎨 赛博朋克主题说明

**颜色方案：**
- 主背景：#0A0A0A（深黑）
- 强调色1：#FF006E（霓虹粉）
- 强调色2：#00F0FF（电光蓝）
- 强调色3：#8A2BE2（紫罗兰）

**视觉效果：**
- 霓虹发光边框
- 玻璃态卡片
- 渐变遮罩背景
- 悬停发光动画

---

## 📁 项目文件结构

```
my-website-janet/
├── index.html              # 主页面（已改造）
├── config.json             # 配置文件（已更新）
├── api-config.js           # API配置（待完善Token）
├── homepage.js             # 首页逻辑
├── digital-avatar.js       # 数字分身逻辑
├── digital-avatar.css      # 数字分身样式
├── performance-optimizer.js # 性能优化
├── logo.png                # 网站Logo
└── uploads/                # 素材文件夹
    ├── 1.头像.jpg
    ├── 2.logo.jpg
    ├── 3.主背景动图.gif
    ├── 6.1项目1-AI职业规划师.PNG
    ├── 6.2项目2-沉浸式金融体验营.png
    └── 6.3项目3-AI销冠助手.png
```

---

## 🛠️ 快速修改指南

### **修改个人信息**
编辑 `config.json`：
```json
{
  "avatar": "/uploads/1.头像.jpg",
  "name": "Janet Wu (吴晶)",
  "title": "AI产品经理/策略运营",
  "tagline": "左手策略运营，右手AI产品化"
}
```

### **更换背景**
编辑 `config.json`：
```json
{
  "backgroundImage": "/uploads/你的背景图.gif"
}
```

### **添加/修改项目**
编辑 `config.json` 中的 `portfolio` 数组

---

## 🌐 部署上线

### **部署到Vercel（推荐）**
```bash
npm install -g vercel
cd ~/my-website-janet
vercel
```

### **部署到Netlify**
1. 登录 https://netlify.com
2. 拖拽 `my-website-janet` 文件夹
3. 等待部署完成

---

## ✅ 已知问题

1. **数字分身暂不可用** - 需要配置API Token
2. **某些动画可能需要调整** - 可以后续微调
3. **移动端适配** - 基本可用，可能需要优化

---

## 📞 需要帮助？

- **数字分身不工作** → 需要提供Coze API Token
- **样式问题** → 告诉我哪里需要调整
- **内容修改** → 直接告诉我改什么

---

**祝你的作业顺利！！！** 🎉🚀
