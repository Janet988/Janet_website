// Coze API调用补丁 - 修改callLLM方法以支持Coze API
// 在digital-avatar.js中找到callLLM方法，替换为以下版本

async callLLM(userMessage) {
    // 构建对话历史
    this.chatHistory.push({ role: 'user', content: userMessage });

    try {
        // 检查是否使用Coze API
        const isCozeAPI = this.config.apiEndpoint && this.config.apiEndpoint.includes('coze.cn');

        let response;
        if (isCozeAPI) {
            // Coze API v3 调用格式
            response = await fetch(this.config.apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.config.apiKey}`
                },
                body: JSON.stringify({
                    bot_id: this.config.botId || window.API_CONFIG?.botId || '',
                    user_id: 'user_' + Date.now(),
                    query: userMessage,
                    stream: false
                })
            });

            if (!response.ok) {
                throw new Error(`Coze API调用失败: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            // Coze API响应格式: { data: { answer: "回复内容" } }
            if (data.data && data.data.answer) {
                return data.data.answer;
            } else {
                throw new Error('Coze API返回格式错误: ' + JSON.stringify(data));
            }
        } else {
            // 原有的OpenAI格式调用
            const useProxy = !this.config.apiKey || this.config.apiKey === '';

            if (useProxy) {
                // 使用后端代理
                const apiBase = window.API_CONFIG ? window.API_CONFIG.getApiBase() : '';
                const apiUrl = apiBase + '/api/chat';
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: userMessage,
                        history: this.chatHistory.slice(0, -1),
                        systemPrompt: this.config.systemPrompt
                    })
                });
            } else {
                // 直接调用OpenAI格式API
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
                            if (json.choices && json.choices[0] && json.choices[0].delta) {
                                const content = json.choices[0].delta.content || '';
                                fullAnswer += content;
                            }
                        } catch (e) {
                            // 忽略解析错误
                        }
                    }
                }
            }

            return fullAnswer;
        }
    } catch (error) {
        console.error('API调用详细错误:', error);
        throw error;
    }
}
