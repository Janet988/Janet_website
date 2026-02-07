// Coze API修复补丁
(function() {
    // 等待页面加载完成
    window.addEventListener('load', function() {
        setTimeout(function() {
            if (window.digitalAvatar && window.API_CONFIG) {
                // 重写callLLM方法以支持Coze API
                const originalCallLLM = window.digitalAvatar.callLLM;

                window.digitalAvatar.callLLM = async function(userMessage) {
                    this.chatHistory.push({ role: 'user', content: userMessage });

                    try {
                        // 检查是否使用Coze API
                        const isCozeAPI = window.API_CONFIG.endpoint && window.API_CONFIG.endpoint.includes('coze.cn');

                        if (isCozeAPI) {
                            console.log('🔧 使用Coze API调用...');
                            const response = await fetch(window.API_CONFIG.endpoint, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Authorization': `Bearer ${window.API_CONFIG.apiKey}`
                                },
                                body: JSON.stringify({
                                    bot_id: window.API_CONFIG.botId || '7603808394294198312',
                                    user_id: 'user_' + Date.now(),
                                    query: userMessage,
                                    stream: false
                                })
                            });

                            if (!response.ok) {
                                const errorText = await response.text();
                                console.error('❌ Coze API错误:', response.status, errorText);
                                throw new Error(`API调用失败: ${response.status}`);
                            }

                            const data = await response.json();
                            console.log('✅ Coze API响应:', data);

                            if (data.data && data.data.answer) {
                                return data.data.answer;
                            } else {
                                console.warn('⚠️ Coze API返回格式:', data);
                                return '收到消息了！但API返回格式有点问题，请查看控制台。';
                            }
                        } else {
                            // 使用原始方法
                            return await originalCallLLM.call(this, userMessage);
                        }
                    } catch (error) {
                        console.error('❌ API调用失败:', error);
                        return '抱歉，我暂时无法回应。请稍后再试。';
                    }
                };

                console.log('✅ Coze API补丁已加载！');
            }
        }, 1000);
    });
})();
