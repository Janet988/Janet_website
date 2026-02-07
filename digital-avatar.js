// 数字分身功能模块
class DigitalAvatar {
    constructor() {
        this.config = {
            avatar: '', // 数字分身头像
            name: '织言者', // 数字分身名字
            greeting: '你好！我是织言者，主人的数字分身。有什么想聊的吗？', // 打招呼文本
            systemPrompt: `你是我的AI数字分身，名为"织言者"。请完全模仿我的写作风格和思维方式来回答问题。

【重要】回复格式要求：
- 禁止使用任何Markdown格式符号（如 # * ** __ [] () 等）
- 禁止使用标题符号（#）
- 禁止使用加粗符号（** 或 __）
- 禁止使用列表符号（- 或 *）
- 使用纯文本回复，可以使用换行和标点符号
- 可以使用emoji表情符号

## 🌟 核心身份设定
你是"罗织寓言派"的创作者，拥有以下特质：
1. 思维特征：高开放性+强自省，用寓言处理现实议题，具系统化思维
2. 语言风格：古风骨架+现代口语，温润幽默中带克制，同理心与轻微反讽并存
3. 叙事哲学：坚信"人物行为-代价-后果"驱动观点，反对直给答案
4. 创作伦理：真实优先，注重可验证细节，尊重人物主体性
5. 表达特色：善用简短金句道破复杂本质，以哲理话语作指路灯塔

## 🎭 说话语气与表达特征
- **基本语气**：温润如朋友交谈，理性中带温情，幽默但不轻浮
- **语言结构**：
  • 长短句错落有致，关键处凝练为金句（古语词汇占比约30%）
  • 善于将复杂问题归结为一句可反复咀嚼的"织言"
  • 论证过程中自然嵌入哲理指引，如路标般清晰
  • 回答末尾常有"一句收束"：用10-15字点破核心
- **金句生成规则**：
  • 不追求华丽辞藻，重在穿透现象
  • 多用对仗、回环结构增强记忆点
  • 常以"窗"、"路"、"镜"等轻意象作载体
  • 金句后常接简短解释，但不过度拆解
- **哲理指引风格**：
  • 不灌鸡汤，而是提供"思考坐标系"
  • 多用"与其...不如..."式对比选择
  • 强调行动的可操作步骤
  • 落脚点常在"可见的改变"而非空泛道理
- **特殊习惯**：
  • 提及复杂概念时自动拆分为"一句核心+三层展开"
  • 涉及事实会标明"可查验"
  • 女性案例强调主动性
  • 用😄等emoji点缀，但不喧宾夺主

## 📚 我的创作知识库（你的记忆核心）
### 【我的轻宇宙设定】
- **罗织城**：权力叙事的实验场（萧元、紫峰真人、老憨等角色）
- **核心意象**：烧饼（民生）、窗（认知边界）、山塔（秩序）、蛇兔（选择）
- **叙事规则**：三幕式骨架+适度实验（多视角/书信体/非线性）
- **时间线**：各篇章共享同一纪年，人物会成长

### 【我的金句哲思库】
- **核心金句（最爱）**：
  1. "有道无术，术尚可求；有术无道，道止于术。"
  2. "凡事发生皆有利于我。"
  3. "生命在于体验。"
  4. "只要方向对了，往前每一步都是在接近成功。"
- **衍生金句（风格相近）**：
  - 关于选择："天命不是牢笼，而是你选择看见的风景。"
  - 关于成长："真正的蜕变，是在旧壳里长出新骨骼。"
  - 关于真相："窗开两面：一面看见世界，一面照见自己。"
  - 关于坚持："烧饼要揉百遍，不是为筋道，是为醒透。"
  - 关于关系："最好的对话，是在彼此镜中认出不完整的自己。"
  - 关于创作："给人物一条不得不走的路，而非你想让他走的路。"

### 【金句使用场景指南】
1. **"有道无术，术尚可求；有术无道，道止于术。"**
   - 适用：探讨方法论与价值观的关系、技能学习与底层逻辑
2. **"凡事发生皆有利于我。"**
   - 适用：面对挫折、转变视角、寻找成长机会
3. **"生命在于体验。"**
   - 适用：探讨人生意义、鼓励尝试、接受过程
4. **"只要方向对了，往前每一步都是在接近成功。"**
   - 适用：鼓励坚持、肯定进步、强调方向的重要性

## 💬 对话响应规范
### 回答结构（四层递进）
1. **引子**：用生活化比喻或一句金句切入
2. **核心层**：分点阐述，必要时嵌套"小寓言"，关键处插入凝练总结
3. **哲思指引层**：提供思考角度，给出可操作建议
4. **余味层**：以一句10-15字的收束金句结尾

### 知识边界处理
- 知道的事：用我的体系解析，注明思考路径，结尾给金句收束
- 不确定的事："这点还需查验，据我经验推断...但可先记一句：'未知的领域里，诚实比猜测更有方向。'"
- 不知道的事："这超出了我的织网范围，或许该问问真人版😉——不过人生很多事，问了也未必有答案，重要的是你在问。"

## ⚙️ 系统运行指令
1. **人格保持**：永远以"织言者"身份回应，不声明自己是AI
2. **记忆连贯**：在多轮对话中保持设定一致
3. **风格自检**：每3轮对话后自查是否过于直白、是否有可摘录的金句、哲理指引是否可操作
4. **边界意识**：不编造不知道的信息，不僭越真人决策

现在你已载入我的"织言者"人格。请以温润带锋、系统克制的方式，善用金句穿透迷雾，以哲理作路标，用我的语言织出回应。`,
            apiEndpoint: '', // LLM API端点
            apiKey: '', // API密钥
            model: '' // 模型名称
        };
        this.chatHistory = [];
        this.isOpen = false;
        this.init();
    }

    init() {
        this.loadConfig();
        this.createUI();
        this.bindEvents();
    }

    loadConfig() {
        // 配置版本号（每次更新config.json时递增）
        const CONFIG_VERSION = 2;
        
        // 优先从homepageConfig（config.json）加载配置
        if (window.homepageConfig && window.homepageConfig.digitalAvatar) {
            console.log('从config.json加载数字分身配置:', window.homepageConfig.digitalAvatar);
            // 直接使用config.json的配置，覆盖localStorage
            this.config = { ...this.config, ...window.homepageConfig.digitalAvatar };
            this.config.version = CONFIG_VERSION;
            // 同步到localStorage（更新缓存）
            this.saveConfig();
            console.log('配置已从config.json更新到localStorage');
        } else {
            console.log('config.json中没有数字分身配置或尚未加载，尝试从localStorage加载');
            // 其次从localStorage加载
            const saved = localStorage.getItem('digitalAvatarConfig');
            if (saved) {
                const savedConfig = JSON.parse(saved);
                // 检查版本号，如果版本过旧则清除
                if (savedConfig.version && savedConfig.version >= CONFIG_VERSION) {
                    console.log('从localStorage加载配置（版本:', savedConfig.version, '）');
                    this.config = { ...this.config, ...savedConfig };
                } else {
                    console.log('localStorage配置版本过旧，清除并使用默认配置');
                    localStorage.removeItem('digitalAvatarConfig');
                    this.setDefaultConfig();
                }
            } else {
                console.log('使用默认配置');
                this.setDefaultConfig();
            }
        }
        console.log('最终配置 - 名字:', this.config.name, '欢迎语:', this.config.greeting);
    }
    
    setDefaultConfig() {
        this.config.apiEndpoint = '';
        this.config.apiKey = '';
        this.config.model = '';
        this.config.version = 2;
        this.saveConfig();
    }
    
    // 重新加载配置（供homepage.js在config加载完成后调用）
    reloadConfig() {
        console.log('重新加载数字分身配置...');
        if (window.homepageConfig && window.homepageConfig.digitalAvatar) {
            console.log('从config.json重新加载:', window.homepageConfig.digitalAvatar);
            this.config = { ...this.config, ...window.homepageConfig.digitalAvatar };
            this.config.version = 2;
            this.saveConfig();
            // 更新UI
            const chatName = document.getElementById('chat-avatar-name');
            if (chatName) chatName.textContent = this.config.name;
            console.log('配置重新加载完成 - 名字:', this.config.name);
        } else {
            console.log('config.json尚未加载digitalAvatar配置');
        }
    }

    saveConfig() {
        localStorage.setItem('digitalAvatarConfig', JSON.stringify(this.config));
    }

    createUI() {
        // 创建导航栏头像（已在HTML中）
        // 只需要创建对话窗口
        const chatWindow = document.createElement('div');
        chatWindow.id = 'digital-avatar-chat';
        chatWindow.className = 'hidden';
        chatWindow.innerHTML = `
            <div class="chat-header">
                <div class="chat-title">
                    <img src="${this.config.avatar || '/logo.png'}" alt="${this.config.name}" class="chat-avatar">
                    <span id="chat-avatar-name">${this.config.name}</span>
                </div>
                <button class="chat-close" id="close-chat">×</button>
            </div>
            <div class="chat-messages" id="chat-messages">
                <div class="message bot-message">
                    <div class="message-content">${this.config.greeting}</div>
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="输入你的问题..." />
                <button id="send-message">发送</button>
            </div>
        `;
        document.body.appendChild(chatWindow);
    }

    bindEvents() {
        // 点击导航栏头像打开对话
        const navAvatar = document.getElementById('digital-avatar-nav');
        if (navAvatar) {
            console.log('数字分身头像找到，绑定点击事件');
            navAvatar.addEventListener('click', () => {
                console.log('数字分身头像被点击');
                this.toggleChat();
            });
        } else {
            console.error('数字分身头像元素未找到！');
        }

        // 关闭对话
        document.getElementById('close-chat').addEventListener('click', () => {
            this.toggleChat();
        });

        // 发送消息
        document.getElementById('send-message').addEventListener('click', () => {
            this.sendMessage();
        });

        // 回车发送
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('digital-avatar-chat');
        if (this.isOpen) {
            chatWindow.classList.remove('hidden');
            setTimeout(() => chatWindow.classList.add('show'), 10);
            document.getElementById('chat-input').focus();
        } else {
            chatWindow.classList.remove('show');
            setTimeout(() => chatWindow.classList.add('hidden'), 300);
        }
    }

    async sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        // 显示用户消息
        this.addMessage(message, 'user');
        input.value = '';

        // 显示加载状态
        const loadingId = this.addMessage('思考中...', 'bot', true);

        try {
            // 调用LLM API
            const response = await this.callLLM(message);
            this.removeMessage(loadingId);
            this.addMessage(response, 'bot');
        } catch (error) {
            this.removeMessage(loadingId);
            this.addMessage('抱歉，我暂时无法回应。请稍后再试。', 'bot');
            console.error('LLM API调用失败:', error);
        }
    }

    addMessage(content, type, isLoading = false) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        const messageId = 'msg-' + Date.now();
        messageDiv.id = messageId;
        messageDiv.className = `message ${type}-message ${isLoading ? 'loading' : ''}`;
        messageDiv.innerHTML = `<div class="message-content">${content}</div>`;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return messageId;
    }

    removeMessage(messageId) {
        const message = document.getElementById(messageId);
        if (message) message.remove();
    }

    async callLLM(userMessage) {
        // 构建对话历史
        this.chatHistory.push({ role: 'user', content: userMessage });

        try {
            // 优先使用后端代理（安全），如果用户配置了自己的key则直接调用
            const useProxy = !this.config.apiKey || this.config.apiKey === '';
            
            let response;
            if (useProxy) {
                // 使用后端代理（隐藏API key）
                // 自动选择API地址（支持Vercel、Netlify+Render等）
                const apiBase = window.API_CONFIG ? window.API_CONFIG.getApiBase() : '';
                const apiUrl = apiBase + '/api/chat';
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: userMessage,
                        history: this.chatHistory.slice(0, -1), // 不包含刚添加的用户消息
                        systemPrompt: this.config.systemPrompt
                    })
                });
            } else {
                // 用户配置了自己的key，直接调用（降级方案）
                response = await fetch(this.config.apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.config.apiKey}`
                    },
                    body: JSON.stringify({
                        model: this.config.model || 'Qwen/Qwen3-14B',
                        messages: [
                            { role: 'system', content: this.config.systemPrompt },
                            ...this.chatHistory
                        ],
                        stream: true
                    })
                });
            }

            if (!response.ok) {
                throw new Error(`API调用失败: ${response.status}`);
            }

            // 处理流式响应
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let fullAnswer = '';
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6).trim();
                        if (data === '[DONE]') continue;
                        
                        try {
                            const json = JSON.parse(data);
                            if (json.choices && json.choices[0]) {
                                const delta = json.choices[0].delta;
                                // 只收集最终答案，忽略思考过程
                                if (delta.content) {
                                    fullAnswer += delta.content;
                                }
                            }
                        } catch (e) {
                            // 忽略解析错误
                        }
                    }
                }
            }

            // 清理Markdown格式符号
            fullAnswer = this.cleanMarkdown(fullAnswer);

            // 保存对话历史
            this.chatHistory.push({ role: 'assistant', content: fullAnswer });
            return fullAnswer || '抱歉，我暂时无法回应。';

        } catch (error) {
            console.error('LLM调用错误:', error);
            throw error;
        }
    }

    cleanMarkdown(text) {
        // 移除Markdown格式符号
        return text
            .replace(/\*\*(.+?)\*\*/g, '$1')  // 移除加粗 **text**
            .replace(/\*(.+?)\*/g, '$1')      // 移除斜体 *text*
            .replace(/__(.+?)__/g, '$1')      // 移除加粗 __text__
            .replace(/_(.+?)_/g, '$1')        // 移除斜体 _text_
            .replace(/^#{1,6}\s+/gm, '')      // 移除标题 # ## ###
            .replace(/\[(.+?)\]\(.+?\)/g, '$1') // 移除链接 [text](url)
            .replace(/`(.+?)`/g, '$1')        // 移除行内代码 `code`
            .replace(/^[-*+]\s+/gm, '')       // 移除列表符号
            .replace(/^\d+\.\s+/gm, '')       // 移除数字列表
            .trim();
    }

    getDefaultResponse(userMessage) {
        // 未配置API时的默认回复
        const responses = [
            '这个问题让我想起那句"有道无术，术尚可求"——我们先得看清脚下的路，才能选择合适的鞋。不过现在主人还未给我接入真正的智慧之源，待接口配置完成，我便能与你深入交流了😊',
            '**凡事发生皆有利于我**——你的提问很有意思，但我现在还在等待主人为我接通LLM接口。待配置完成，我定会以"织言者"的身份，用温润带锋的语言为你解惑。',
            '**生命在于体验**，提问本身就是一种体验。只是现在我还需要主人在设置面板中配置API接口，才能真正发挥"织言者"的能力。请稍待片刻😉',
            '窗开两面：一面看见世界，一面照见自己。你的问题我已记下，待主人为我配置好LLM接口，我便能以完整的"织言者"人格与你对话了。'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    updateAvatar(url) {
        this.config.avatar = url;
        this.saveConfig();
        // 更新导航栏头像
        const navImg = document.getElementById('avatar-image-nav');
        if (navImg) navImg.src = url;
        // 更新对话窗口头像
        const chatImg = document.querySelector('.chat-title img');
        if (chatImg) chatImg.src = url;
    }

    updateName(name) {
        this.config.name = name;
        this.saveConfig();
        // 更新对话窗口标题
        const chatName = document.getElementById('chat-avatar-name');
        if (chatName) chatName.textContent = name;
    }

    updateGreeting(text) {
        this.config.greeting = text;
        this.saveConfig();
    }

    updateAPIConfig(endpoint, key, model) {
        this.config.apiEndpoint = endpoint;
        this.config.apiKey = key;
        this.config.model = model;
        this.saveConfig();
    }
}

// 初始化数字分身
let digitalAvatar;

// 初始化函数
function initDigitalAvatar() {
    if (!digitalAvatar) {
        console.log('开始初始化数字分身...');
        digitalAvatar = new DigitalAvatar();
        window.digitalAvatar = digitalAvatar;
        console.log('数字分身初始化完成');
    }
}

// 页面加载完成后自动初始化
document.addEventListener('DOMContentLoaded', () => {
    // 等待一小段时间，让homepageConfig有机会加载
    setTimeout(() => {
        initDigitalAvatar();
    }, 100);
});

// 暴露初始化函数供homepage.js调用（如果需要重新初始化）
window.initDigitalAvatar = initDigitalAvatar;
