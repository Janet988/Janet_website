
// --- Global State ---
window.homepageConfig = {
    backgroundColor: 'transparent', // Default to transparent for fluid background integration
    backgroundImage: '',
    portalBackgroundImage: '', // Independent background for portal page
    backgroundSize: 'cover', // Default
    avatar: 'https://p9-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc_gen_image/057cbb35c4f74a1fb2dcb57ba7893bc0.jpeg~tplv-a9rns2rl98-image_raw_b.png?lk3s=8e244e95&rcl=2026012710040714EB4F9B6182F718D347&rrcfp=ddbb2dc7&x-expires=2084839458&x-signature=9p0Fzs7LMOkOdDRXGCU4bwnt8ko%3D',
    contactInfo: {
        email: '602682647@qq.com',
        phone: '111 1111 1111',
        wechat: '111 1111 1111'
    },
    introText: [
        '热衷于创造有趣、温暖的交互体验。',
        '喜欢写文，画画，AI创造。'
    ],
    contactImage: 'uploads/contact_qr_banner.png', // Default
    fluidSettings: null, // Store fluid simulation settings
    music: {
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        title: 'Waiting For You',
        artist: 'Lofi Chill'
    },
    portfolio: [],
    videos: [],
    gallery: [],
    certificates: [],
    tools: [],
    articles: []
};

// Expose functions globally for script.js to use
window.updateHomepageConfig = updateHomepageConfig;
window.updateContactInfo = updateContactInfo;
window.updateIntroText = updateIntroText;
window.updateWelcomeText = updateWelcomeText;
window.addContactItem = addContactItem;
window.removeContactItem = removeContactItem;
window.uploadFile = uploadFile;

// --- Init ---
document.addEventListener('DOMContentLoaded', async () => {
    // Initial setup
    setupEventListeners();
    setupTabs();
    initCursor();
    setupAudioListeners();
    initDraggablePlayer();
    
    // Load config but don't auto-show unless requested (default is fluid)
    await loadHomepageConfig();
});

function setupEventListeners() {
    const btnEnter = document.getElementById('btn-enter-homepage');
    if (btnEnter) btnEnter.addEventListener('click', showHomepage);

    const btnBackMobile = document.getElementById('btn-back-mobile');
    if (btnBackMobile) btnBackMobile.addEventListener('click', hideHomepage);

    const btnBackLogo = document.getElementById('btn-back-logo');
    if (btnBackLogo) btnBackLogo.addEventListener('click', hideHomepage);
}

// --- Mobile Menu ---
window.toggleMobileMenu = function() {
    const overlay = document.getElementById('mobile-menu-overlay');
    if (!overlay) return;
    
    const isHidden = overlay.classList.contains('hidden');
    if (isHidden) {
        overlay.classList.remove('hidden');
        // Small delay to allow display:flex to apply before opacity transition
        requestAnimationFrame(() => {
            overlay.classList.remove('opacity-0', 'scale-95');
        });
    } else {
        overlay.classList.add('opacity-0', 'scale-95');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }
}

// --- View Switching Logic ---
window.showHomepage = function() {
    const introCard = document.getElementById('intro-card');
    const hintText = document.getElementById('hint-text');
    const overlay = document.getElementById('homepage-overlay');
    const floatingPlayer = document.getElementById('floating-player');
    const mobilePlayer = document.getElementById('mobile-player-bar');
    
    // Hide Intro
    if (introCard) {
        introCard.style.opacity = '0';
        introCard.style.pointerEvents = 'none';
        setTimeout(() => {
            introCard.style.display = 'none';
        }, 500);
    }
    
    if (hintText) hintText.style.opacity = '0';

    // Show Overlay
    if (overlay) {
        overlay.style.display = 'flex';
        // Force reflow
        void overlay.offsetWidth;
        overlay.classList.add('active');
    }

    // Show Player based on screen size
    if (window.innerWidth >= 768) {
        if(floatingPlayer) floatingPlayer.classList.remove('hidden');
    } else {
        if(mobilePlayer) mobilePlayer.classList.remove('hidden');
    }
}

window.hideHomepage = function() {
    const introCard = document.getElementById('intro-card');
    const hintText = document.getElementById('hint-text');
    const overlay = document.getElementById('homepage-overlay');
    const floatingPlayer = document.getElementById('floating-player');
    const mobilePlayer = document.getElementById('mobile-player-bar');

    // Hide Overlay
    if (overlay) {
        overlay.classList.remove('active');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 500);
    }

    // Show Intro
    if (introCard) {
        introCard.style.display = 'flex';
        // Force reflow
        void introCard.offsetWidth;
        introCard.style.opacity = '1';
        introCard.style.pointerEvents = 'auto';
    }
    
    if (hintText) hintText.style.opacity = '1';

    // Hide Players
    if(floatingPlayer) floatingPlayer.classList.add('hidden');
    if(mobilePlayer) mobilePlayer.classList.add('hidden');
}

// --- Config & API ---
async function loadHomepageConfig() {
    try {
        // Try fetching static config.json first (best for Vercel/Static hosting)
        let res = await fetch('config.json');
        
        // If failed (e.g. 404), try API (fallback for dynamic backends)
        if (!res.ok) {
            console.log("Static config.json not found, trying API...");
            res = await fetch('/api/config');
        }

        if (res.ok) {
            const data = await res.json();
            homepageConfig = { ...homepageConfig, ...data };
            console.log("Config loaded successfully");
        } else {
            throw new Error('Config not available');
        }
    } catch (e) {
        console.warn("Failed to load config from API, using defaults/local", e);
        // Fallback Default Data
        homepageConfig = {
            ...homepageConfig,
            portfolio: [
                { title: 'Weather Clay', link: '#', desc: '天气可视化应用', tag: 'Web App', color: 'bg-clay-green', emoji: '🌦️' },
                { title: 'Notes Pro', link: '#', desc: '生产力工具', tag: 'Mobile', color: 'bg-clay-yellow', emoji: '📝' },
                { title: 'Zen Timer', link: '#', desc: '极简番茄钟', tag: 'Tool', color: 'bg-clay-red', emoji: '⏰' }
            ],
            videos: [
                 { title: 'Demo Video', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', cover: '', duration: '0:10' }
            ],
            tools: [
                { title: 'VS Code', desc: 'Code Editor', icon: 'ph-code', link: 'https://code.visualstudio.com' },
                { title: 'Figma', desc: 'Design Tool', icon: 'ph-pen-nib', link: 'https://figma.com' }
            ],
            articles: [
                { title: 'Hello World', desc: 'My first article', link: '#' }
            ]
        };
    }
    // Migration for Contact Info (Object -> Array)
    if (homepageConfig.contactInfo && !Array.isArray(homepageConfig.contactInfo)) {
        const { email, phone, wechat } = homepageConfig.contactInfo;
        homepageConfig.contactInfo = [];
        if(email) homepageConfig.contactInfo.push({ label: '邮箱 Email', value: email });
        if(phone) homepageConfig.contactInfo.push({ label: '电话 Phone', value: phone });
        if(wechat) homepageConfig.contactInfo.push({ label: '微信 WeChat', value: wechat });
    }

    // Migration for Contact Info (Object -> Array)
    if (homepageConfig.contactInfo && !Array.isArray(homepageConfig.contactInfo)) {
        const { email, phone, wechat } = homepageConfig.contactInfo;
        homepageConfig.contactInfo = [];
        if(email) homepageConfig.contactInfo.push({ label: '邮箱 Email', value: email });
        if(phone) homepageConfig.contactInfo.push({ label: '电话 Phone', value: phone });
        if(wechat) homepageConfig.contactInfo.push({ label: '微信 WeChat', value: wechat });
    }
    
    applyHomepageConfig();
    
    // 等待数字分身初始化完成后重新加载配置（增加重试机制）
    let retryCount = 0;
    const maxRetries = 10; // 最多重试10次
    const reloadDigitalAvatarConfig = () => {
        retryCount++;
        console.log(`尝试重新加载数字分身配置... (第${retryCount}次)`);
        if (window.digitalAvatar && window.digitalAvatar.reloadConfig) {
            console.log('数字分身已初始化，重新加载配置');
            window.digitalAvatar.reloadConfig();
        } else if (retryCount < maxRetries) {
            console.log(`数字分身尚未初始化，300ms后重试 (剩余${maxRetries - retryCount}次)`);
            setTimeout(reloadDigitalAvatarConfig, 300);
        } else {
            console.error('数字分身初始化超时，已达到最大重试次数');
        }
    };
    
    // 延迟执行，确保digital-avatar.js有时间初始化
    setTimeout(reloadDigitalAvatarConfig, 500);
    
    // 预加载个人主页背景图（提前加载到浏览器缓存）
    if (homepageConfig.backgroundImage) {
        const preloadImg = new Image();
        preloadImg.src = homepageConfig.backgroundImage;
        console.log('预加载个人主页背景图:', homepageConfig.backgroundImage);
    }
}

function applyHomepageConfig() {
    // Apply Fluid Settings if available (Sync from Server)
    if (window.applyFluidSettings && homepageConfig.fluidSettings) {
        window.applyFluidSettings(homepageConfig.fluidSettings);
    }

    // Apply background to BODY (Portal Background) with lazy loading
    if (homepageConfig.portalBackgroundImage) {
        const bgUrl = homepageConfig.portalBackgroundImage;
        const isVideo = /\.(mp4|webm|ogg)$/i.test(bgUrl);
        
        // 先设置渐变色占位背景
        document.body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
        
        if (isVideo) {
            // 视频背景（文件小10-20倍，更流畅）
            const video = document.createElement('video');
            video.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
                z-index: -1;
                opacity: 0;
                transition: opacity 0.5s ease-in-out;
            `;
            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true; // iOS支持
            
            // 懒加载：视频可以播放时淡入
            video.addEventListener('canplay', function() {
                video.style.opacity = '1';
            });
            
            video.src = bgUrl;
            document.body.appendChild(video);
            
            // 移除body的背景图，避免冲突
            document.body.style.backgroundImage = 'none';
        } else {
            // 图片背景（GIF/WebP/JPG/PNG）
            const img = new Image();
            img.onload = function() {
                // 图片加载完成后直接应用背景
                document.body.style.backgroundImage = `url('${bgUrl}')`;
                
                // Use fluidSettings.BACK_MODE if available, otherwise default to cover
                const bgMode = homepageConfig.fluidSettings && homepageConfig.fluidSettings.BACK_MODE ? homepageConfig.fluidSettings.BACK_MODE : 'cover';
                
                // Map mode to CSS
                let cssBgSize = 'cover';
                if (bgMode === 'stretch') cssBgSize = '100% 100%';
                else if (bgMode === 'tile' || bgMode === 'center') cssBgSize = 'auto';
                else cssBgSize = bgMode; // cover, contain

                document.body.style.backgroundSize = cssBgSize;
                document.body.style.backgroundPosition = 'center';
                document.body.style.backgroundAttachment = 'fixed';
                document.body.style.backgroundRepeat = (bgMode === 'tile' || bgMode === 'center') ? 'repeat' : 'no-repeat';
            };
            img.src = bgUrl;
        }
    } else if (homepageConfig.backgroundImage) {
        // Fallback to homepage background if portal one is missing (optional, or keep them strictly separate)
         document.body.style.backgroundImage = `url('${homepageConfig.backgroundImage}')`;
         document.body.style.backgroundSize = 'cover';
         document.body.style.backgroundPosition = 'center';
    } else {
        document.body.style.backgroundColor = homepageConfig.backgroundColor || '#000';
    }

    // Background - Apply to Overlay (Personal Homepage Background) with lazy loading
    const overlay = document.getElementById('homepage-overlay');
    if (overlay) {
        // Personal Homepage gets its own background on the overlay
        if (homepageConfig.backgroundImage) {
            // 先设置渐变色占位背景
            overlay.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%)';
            
            // 懒加载背景图片
            const overlayImg = new Image();
            overlayImg.onload = function() {
                // 图片加载完成后直接应用背景（移除transition动画）
                overlay.style.backgroundImage = `url('${homepageConfig.backgroundImage}')`;
                overlay.style.backgroundSize = homepageConfig.backgroundSize || 'cover';
                overlay.style.backgroundPosition = 'center';
                overlay.style.backgroundAttachment = 'fixed';
                overlay.style.backgroundRepeat = homepageConfig.backgroundSize === 'auto' ? 'repeat' : 'no-repeat';
            };
            overlayImg.src = homepageConfig.backgroundImage;
        } else {
            overlay.style.backgroundImage = 'none';
        }
        overlay.style.backgroundColor = 'rgba(0,0,0,0.5)'; // Darken slightly for readability
    }

    // Contact Card Image
    const contactImg = document.getElementById('contact-card-img');
    if (contactImg && homepageConfig.contactImage) {
        // Only update if src is different to avoid reloading
        const currentSrc = contactImg.getAttribute('src');
        if (currentSrc !== homepageConfig.contactImage) {
            contactImg.src = homepageConfig.contactImage;
        }
    }
    
    // Avatar
    const avatarImg = document.getElementById('avatar-image');
    if (avatarImg && homepageConfig.avatar) {
        if (avatarImg.getAttribute('src') !== homepageConfig.avatar) {
            avatarImg.src = homepageConfig.avatar;
        }
    }
    const settingsAvatar = document.getElementById('settings-avatar-preview');
    if (settingsAvatar && homepageConfig.avatar) {
        settingsAvatar.src = homepageConfig.avatar;
    }

    // Contact Info (Text & Settings)
    if (homepageConfig.contactInfo && Array.isArray(homepageConfig.contactInfo)) {
        // 1. Render Sidebar List (过滤空项)
        const contactListEl = document.getElementById('contact-info-list');
        if (contactListEl) {
            // 只显示有效的联系方式（label或value不为空）
            const validContacts = homepageConfig.contactInfo.filter(item => 
                item && (item.label?.trim() || item.value?.trim())
            );
            contactListEl.innerHTML = validContacts.map(item => `
                <div class="clay-card px-4 py-3 flex items-center justify-between group hover:scale-[1.02] transition-transform cursor-pointer" onclick="navigator.clipboard.writeText('${item.value}').then(() => alert('已复制: ${item.value}'))">
                    <span class="text-xs font-bold text-clay-subtext uppercase tracking-wider">${item.label}</span>
                    <span class="font-bold text-sm text-clay-text group-hover:text-clay-blue transition-colors">${item.value}</span>
                </div>
            `).join('');
        }

        // 2. Render Settings Inputs
        const settingsContactList = document.getElementById('settings-contact-list');
        if (settingsContactList) {
            settingsContactList.innerHTML = homepageConfig.contactInfo.map((item, index) => `
                <div class="flex gap-2 items-center">
                    <input type="text" placeholder="标签 (如: 邮箱)" class="clay-input w-1/3 px-3 py-2 text-sm" value="${item.label}" onchange="updateContactInfo(${index}, 'label', this.value)">
                    <input type="text" placeholder="内容" class="clay-input flex-1 px-3 py-2 text-sm" value="${item.value}" onchange="updateContactInfo(${index}, 'value', this.value)">
                    <button onclick="removeContactItem(${index})" class="text-red-400 hover:text-red-600 p-2"><i class="ph-bold ph-trash"></i></button>
                </div>
            `).join('');
        }
    } else if (homepageConfig.contactInfo) {
         // Fallback for object format (should be migrated, but just in case)
         const { email, phone, wechat } = homepageConfig.contactInfo;
         // ... (Logic omitted as we expect migration)
    }

    // Settings Preview
    const settingsContactPreview = document.getElementById('settings-contact-preview');
    if (settingsContactPreview && homepageConfig.contactImage) {
        settingsContactPreview.src = homepageConfig.contactImage;
    }

    // Music
    const audio = document.getElementById('audio-element');
    if (audio && homepageConfig.music && audio.src !== homepageConfig.music.src) {
        audio.src = homepageConfig.music.src;
        const titleEl = document.getElementById('player-title');
        if(titleEl) titleEl.textContent = homepageConfig.music.title;
        
        const mTitle = document.getElementById('mobile-player-title');
        if(mTitle) mTitle.textContent = homepageConfig.music.title;
        
        const sTitle = document.getElementById('settings-music-title');
        if(sTitle) sTitle.textContent = homepageConfig.music.title;
        
        const sArtist = document.getElementById('settings-music-artist');
        if(sArtist) sArtist.textContent = homepageConfig.music.artist;
    }

    // Intro Text (侧边栏简介) - Load to settings input
    const introTextInput = document.getElementById('input-intro-text');
    if (introTextInput && homepageConfig.introText && document.activeElement !== introTextInput) {
        introTextInput.value = Array.isArray(homepageConfig.introText) ? homepageConfig.introText.join('\n') : homepageConfig.introText;
    }

    // Intro Text - Apply to sidebar display
    const sidebarIntroText = document.getElementById('sidebar-intro-text');
    if (sidebarIntroText && homepageConfig.introText) {
        const textArray = Array.isArray(homepageConfig.introText) ? homepageConfig.introText : [homepageConfig.introText];
        sidebarIntroText.innerHTML = textArray.join('<br>');
    }

    // Welcome Text (首页欢迎文字) - Load to settings input
    const welcomeTextInput = document.getElementById('input-welcome-text');
    if (welcomeTextInput && homepageConfig.welcomeText && document.activeElement !== welcomeTextInput) {
        welcomeTextInput.value = homepageConfig.welcomeText;
    }

    // Welcome Text - Apply to homepage display
    const welcomeTextDisplay = document.getElementById('welcome-text');
    if (welcomeTextDisplay && homepageConfig.welcomeText) {
        welcomeTextDisplay.textContent = homepageConfig.welcomeText;
    }

    // Custom Cards - Apply configuration
    if (homepageConfig.customCards && Array.isArray(homepageConfig.customCards)) {
        window.customCards = homepageConfig.customCards; // 暴露给onclick使用
        homepageConfig.customCards.forEach((card, index) => {
            const cardNum = index + 1;
            const bgEl = document.getElementById(`custom-card-${cardNum}-bg`);
            const maskEl = document.getElementById(`custom-card-${cardNum}-mask`);
            const iconEl = document.getElementById(`custom-card-${cardNum}-icon`);
            const titleEl = document.getElementById(`custom-card-${cardNum}-title`);
            const descEl = document.getElementById(`custom-card-${cardNum}-desc`);
            
            if (bgEl) {
                if (card.backgroundImage) {
                    bgEl.style.backgroundImage = `url('${card.backgroundImage}')`;
                } else if (card.backgroundColor) {
                    bgEl.style.background = card.backgroundColor;
                }
            }
            if (maskEl && card.opacity !== undefined) {
                maskEl.style.backgroundColor = `rgba(0, 0, 0, ${card.opacity})`;
            }
            if (iconEl) {
                const iconValue = card.icon || '';
                // 判断是图片URL还是Emoji
                if (iconValue.startsWith('http') || iconValue.startsWith('/uploads')) {
                    // 是图片URL，显示为img标签
                    iconEl.innerHTML = `<img src="${iconValue}" alt="icon" class="w-16 h-16 object-contain drop-shadow-lg" style="display: inline-block;">`;
                    iconEl.style.display = 'block';
                } else if (iconValue.trim() !== '') {
                    // 是Emoji，显示为文本
                    iconEl.textContent = iconValue;
                    iconEl.innerHTML = iconValue; // 确保Emoji正确显示
                    iconEl.style.display = 'block';
                } else {
                    // 为空，隐藏
                    iconEl.style.display = 'none';
                }
            }
            if (titleEl) {
                titleEl.textContent = card.title || '卡片标题';
                if (card.textColor) titleEl.style.color = card.textColor;
            }
            if (descEl) {
                descEl.textContent = card.desc || '点击查看';
                if (card.textColor) descEl.style.color = card.textColor;
            }
        });
    }

    // Render Lists
    renderPortfolio();
    renderVideos();
    renderGallery();
    renderCertificates();
    renderTools();
    renderArticles();
    
    // Settings Render (if needed)
    renderSettingsLists();
}

async function updateHomepageConfig(key, value) {
    if (key === 'music') {
        homepageConfig.music = value;
    } else {
        homepageConfig[key] = value;
    }
    
    applyHomepageConfig();
    
    try {
        console.log('正在保存配置到服务器...', key, value);
        const response = await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(homepageConfig)
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('配置保存成功:', result);
        } else {
            console.error('配置保存失败:', response.status, response.statusText);
            alert('⚠️ 配置保存失败，请检查控制台错误信息');
        }
    } catch (e) {
        console.error("Failed to save config", e);
        alert('⚠️ 配置保存失败: ' + e.message);
    }
}

async function updateContactInfo(index, field, value) {
    if (!homepageConfig.contactInfo) homepageConfig.contactInfo = [];
    
    if (homepageConfig.contactInfo[index]) {
        homepageConfig.contactInfo[index][field] = value;
    }
    
    await updateHomepageConfig('contactInfo', homepageConfig.contactInfo);
}

function addContactItem() {
    if (!homepageConfig.contactInfo) homepageConfig.contactInfo = [];
    homepageConfig.contactInfo.push({ label: '新联系方式', value: '' });
    updateHomepageConfig('contactInfo', homepageConfig.contactInfo);
}

function removeContactItem(index) {
    if (confirm('确定删除此联系方式?')) {
        homepageConfig.contactInfo.splice(index, 1);
        updateHomepageConfig('contactInfo', homepageConfig.contactInfo);
    }
}

async function updateIntroText(value) {
    const textArray = value.split('\n');
    await updateHomepageConfig('introText', textArray);
}

async function updateWelcomeText(value) {
    await updateHomepageConfig('welcomeText', value);
}

async function saveHomepageConfigManual() {
    await updateHomepageConfig('lastUpdated', Date.now()); // Force update
    alert('✅ 配置已保存成功！');
}

// --- Uploads ---
async function uploadFile(file, type, callback) {
    if (!file) return;
    console.log(`Starting upload for ${type}:`, file.name, file.type, file.size);
    
    // 检查是否在 Netlify 环境
    const isNetlify = window.location.hostname.includes('netlify.app');
    if (isNetlify) {
        alert('⚠️ Netlify 部署环境不支持文件上传\n\n请使用以下方式：\n1. 在本地上传文件\n2. 使用外部图床（如 imgur.com）\n3. 直接输入文件 URL');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const res = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });
        
        if (res.ok) {
            const data = await res.json();
            console.log('Upload response:', data);
            callback(data.url, file);
        } else {
            // 尝试解析错误响应
            let errorMsg = 'Upload failed';
            try {
                const err = await res.json();
                errorMsg = err.error || res.statusText;
            } catch (e) {
                // 如果不是 JSON，可能是 HTML 错误页面
                const text = await res.text();
                if (text.includes('<!DOCTYPE') || text.includes('<html')) {
                    errorMsg = '服务器返回了错误页面，可能是路由不存在或权限问题';
                } else {
                    errorMsg = text.substring(0, 100);
                }
            }
            console.error('Upload failed response:', errorMsg);
            alert('上传失败: ' + errorMsg);
        }
    } catch (e) {
        console.error('Upload fetch error:', e);
        alert('上传错误: ' + e.message);
    }
}

async function uploadGalleryImages(files) {
    if (files.length === 0) return;

    // 批量上传时不再询问分类，默认为"制图区"，上传后可以调整
    const defaultType = 'digital';
    
    for (let file of files) {
        await uploadFile(file, 'image', (url) => {
            homepageConfig.gallery.unshift({
                url: url,
                type: defaultType,
                title: ''
            });
        });
    }
    await updateHomepageConfig('gallery', homepageConfig.gallery);
    alert(`成功上传 ${files.length} 张图片！您可以在下方调整分类和标题。`);
}

// 切换图片分类
window.toggleGalleryType = function(index) {
    const item = homepageConfig.gallery[index];
    if (typeof item === 'string') {
        // 旧格式转换为新格式
        homepageConfig.gallery[index] = {
            url: item,
            type: 'digital',
            title: ''
        };
    }
    
    // 切换分类
    const currentType = homepageConfig.gallery[index].type;
    homepageConfig.gallery[index].type = currentType === 'hand_drawn' ? 'digital' : 'hand_drawn';
    
    updateHomepageConfig('gallery', homepageConfig.gallery);
}

// 编辑图片标题
window.editGalleryTitle = function(index) {
    const item = homepageConfig.gallery[index];
    const currentTitle = (typeof item === 'object' && item.title) ? item.title : '';
    
    const newTitle = prompt('请输入图片标题（留空则不显示标题）:', currentTitle);
    if (newTitle === null) return; // 用户取消
    
    if (typeof item === 'string') {
        // 旧格式转换为新格式
        homepageConfig.gallery[index] = {
            url: item,
            type: 'digital',
            title: newTitle
        };
    } else {
        homepageConfig.gallery[index].title = newTitle;
    }
    
    updateHomepageConfig('gallery', homepageConfig.gallery);
}

async function uploadCertificateImages(files) {
    for (let file of files) {
        await uploadFile(file, 'image', (url) => {
            homepageConfig.certificates.unshift(url);
        });
    }
    await updateHomepageConfig('certificates', homepageConfig.certificates);
}

// --- Rendering ---
function renderPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    if(!grid) return;
    
    grid.innerHTML = homepageConfig.portfolio.map(item => `
        <div class="clay-card p-4 group cursor-pointer hover:-translate-y-1 transition-transform" onclick="window.open('${item.link || '#'}', '_blank')">
            <div class="h-32 rounded-2xl mb-3 ${item.color || 'bg-blue-400'} shadow-inner flex items-center justify-center relative overflow-hidden clay-frame">
                <span class="text-white font-black text-5xl drop-shadow-md">${item.emoji || '📦'}</span>
                <div class="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div>
                <span class="text-[10px] font-bold text-white bg-black/20 px-2 py-0.5 rounded-md">${item.tag || 'App'}</span>
                <h3 class="font-bold text-base mt-1 text-clay-text">${item.title}</h3>
                <p class="text-xs text-clay-subtext truncate">${item.desc || ''}</p>
            </div>
        </div>
    `).join('');
}

function renderVideos() {
    const grid = document.getElementById('video-grid');
    if(!grid) return;
    
    grid.innerHTML = homepageConfig.videos.map((item, index) => {
        // 判断是否为外部链接（公众号、B站、视频号等）
        const isExternalLink = item.videoUrl && (
            item.videoUrl.includes('mp.weixin.qq.com') || 
            item.videoUrl.includes('bilibili.com') ||
            item.videoUrl.includes('channels.weixin.qq.com') ||
            item.videoUrl.startsWith('http')
        );
        
        const coverContent = item.cover 
            ? `<img src="${item.cover}" class="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity">`
            : (isExternalLink 
                ? `<div class="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center"><i class="ph-bold ph-video text-white text-6xl opacity-50"></i></div>`
                : `<video src="${item.videoUrl}#t=0.1" preload="metadata" muted playsinline onloadedmetadata="this.currentTime=0.1" class="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none"></video>`
            );

        // 外部链接直接打开，本地视频用弹窗播放
        const clickAction = isExternalLink 
            ? `window.open('${item.videoUrl}', '_blank')`
            : `openVideo('${item.videoUrl}', '${item.title}')`;

        return `
        <div class="clay-card p-3 group cursor-pointer" onclick="${clickAction}">
            <div class="aspect-video bg-gray-800 rounded-xl relative overflow-hidden shadow-inner clay-frame">
                ${coverContent}
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center border-2 border-white/50 group-hover:scale-110 transition-transform">
                        <i class="ph-fill ph-play text-white ml-1 text-xl"></i>
                    </div>
                </div>
                ${isExternalLink ? '<span class="absolute top-2 right-2 bg-blue-500/80 text-white text-[10px] px-2 py-1 rounded font-bold backdrop-blur-sm">外部链接</span>' : ''}
                <span class="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-bold backdrop-blur-sm">
                    ${item.duration || '00:00'}
                </span>
            </div>
            <div class="mt-2 px-1">
                <h3 class="font-bold text-sm text-clay-text truncate">${item.title}</h3>
                <p class="text-xs text-clay-subtext mt-0.5">${item.views || '0'} views</p>
            </div>
        </div>
    `}).join('');
}

function renderGallery() {
    const handDrawnGrid = document.getElementById('gallery-hand-drawn');
    const digitalGrid = document.getElementById('gallery-digital');
    
    if(!handDrawnGrid || !digitalGrid) return;
    
    const renderItem = (item) => {
        const url = typeof item === 'string' ? item : item.url;
        const title = (typeof item === 'object' && item.title) ? item.title : '';
        // 支持缩略图：如果有thumbnail字段，优先显示缩略图
        const thumbnail = (typeof item === 'object' && item.thumbnail) ? item.thumbnail : url;
        
        return `
        <div class="mb-4 clay-card p-2 hover:scale-[1.02] transition-transform cursor-zoom-in break-inside-avoid" onclick="window.open('${url}', '_blank')">
            <div class="clay-frame rounded-xl overflow-hidden relative group">
                <img src="${thumbnail}" class="w-full bg-gray-200 block" loading="lazy">
                ${title ? `<div class="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity truncate text-center backdrop-blur-sm">${title}</div>` : ''}
            </div>
        </div>`;
    };

    const handDrawnItems = homepageConfig.gallery.filter(item => 
        typeof item === 'object' && item.type === 'hand_drawn'
    );
    
    const digitalItems = homepageConfig.gallery.filter(item => 
        typeof item === 'string' || !item.type || item.type === 'digital'
    );

    handDrawnGrid.innerHTML = handDrawnItems.length ? handDrawnItems.map(renderItem).join('') : 
        `<div class="col-span-full text-white/50 text-center py-4 text-sm">暂无手绘作品</div>`;
        
    digitalGrid.innerHTML = digitalItems.length ? digitalItems.map(renderItem).join('') :
        `<div class="col-span-full text-white/50 text-center py-4 text-sm">暂无制图作品</div>`;
}

function renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    if(!grid) return;
    
    if (!homepageConfig.certificates || homepageConfig.certificates.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center h-64 text-clay-subtext opacity-50">
                <i class="ph-duotone ph-certificate text-6xl mb-4"></i>
                <p class="text-xl font-bold">暂无证书</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = homepageConfig.certificates.map((url, i) => `
        <div class="mb-4 clay-card p-3 hover:scale-[1.02] transition-transform cursor-zoom-in group" onclick="window.open('${url}', '_blank')">
            <div class="clay-frame rounded-xl overflow-hidden relative">
                <img src="${url}" class="w-full bg-gray-200 block object-contain aspect-[4/3]">
                <div class="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <i class="ph-bold ph-magnifying-glass-plus text-white text-3xl drop-shadow-md"></i>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTools() {
    const grid = document.getElementById('tools-grid');
    if(!grid || !homepageConfig.tools) return;
    
    grid.innerHTML = homepageConfig.tools.map(item => `
        <a href="${item.link || '#'}" target="_blank" class="bg-clay-bg p-4 rounded-2xl border border-white flex items-center gap-4 hover:scale-[1.02] transition-transform block cursor-pointer">
            <div class="w-12 h-12 ${item.color || 'bg-gray-500'} rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0">
                <i class="ph-bold ${item.icon} text-2xl"></i>
            </div>
            <div class="min-w-0 flex-1">
                <h3 class="font-bold text-white text-lg truncate">${item.title}</h3>
                <p class="text-sm text-gray-400 font-medium truncate">${item.desc}</p>
            </div>
        </a>
    `).join('');
}

function renderArticles() {
    const container = document.getElementById('tab-articles');
    if (!container) return;
    
    if (!homepageConfig.articles || homepageConfig.articles.length === 0) {
            container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-64 text-clay-subtext opacity-50">
                <i class="ph-duotone ph-article text-6xl mb-4"></i>
                <p class="text-xl font-bold">暂无文章</p>
            </div>
            `;
            return;
    }

    container.innerHTML = `
        <h2 class="text-2xl font-black mb-6">我的文章</h2>
        <div class="space-y-4 max-w-3xl">
            ${homepageConfig.articles.map(article => `
                <a href="${article.link}" target="_blank" class="clay-card p-5 flex items-center justify-between group hover:-translate-y-1 transition-transform bg-white">
                    <div class="flex items-center gap-4 min-w-0">
                        <div class="w-12 h-12 bg-clay-bg rounded-full flex items-center justify-center text-clay-text shadow-inner group-hover:scale-110 transition-transform shrink-0">
                            <i class="ph-bold ph-read-cv-logo text-2xl"></i>
                        </div>
                        <div class="min-w-0">
                            <h3 class="text-lg font-black text-clay-text group-hover:text-clay-blue transition-colors truncate">${article.title}</h3>
                            <p class="text-sm text-clay-subtext font-bold mt-0.5 truncate">${article.desc || '点击阅读全文'}</p>
                        </div>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-clay-bg flex items-center justify-center text-clay-subtext group-hover:bg-clay-blue group-hover:text-white transition-colors shrink-0 ml-4 shadow-inner">
                        <i class="ph-bold ph-arrow-right text-xl"></i>
                    </div>
                </a>
            `).join('')}
        </div>
    `;
}

// --- Settings UI Rendering ---
function renderSettingsLists() {
    const pList = document.getElementById('settings-portfolio-list');
    if (pList) {
        pList.innerHTML = homepageConfig.portfolio.map((item, i) => `
            <div class="clay-card p-3 flex items-center gap-3 bg-white" data-index="${i}">
                <i class="ph-bold ph-dots-six-vertical drag-handle cursor-move text-gray-400 hover:text-gray-600"></i>
                <div class="w-10 h-10 ${item.color || 'bg-gray-400'} rounded-lg flex items-center justify-center text-xl">${item.emoji}</div>
                <div class="flex-1 min-w-0">
                    <p class="font-bold text-sm truncate">${item.title}</p>
                    <p class="text-xs text-clay-subtext truncate">${item.link}</p>
                </div>
                <button onclick="removePortfolioItem(${i})" class="text-red-400 hover:text-red-600 p-2"><i class="ph-bold ph-trash"></i></button>
            </div>
        `).join('');
    }

    const vList = document.getElementById('settings-videos-list');
    if (vList) {
        vList.innerHTML = homepageConfig.videos.map((item, i) => {
            const coverContent = item.cover 
                ? `<img src="${item.cover}" class="w-full h-full object-cover">`
                : `<video src="${item.videoUrl}#t=0.1" preload="metadata" muted playsinline onloadedmetadata="this.currentTime=0.1" class="w-full h-full object-cover pointer-events-none"></video>`;

            return `
            <div class="clay-card p-2 bg-white relative group" data-index="${i}">
                <div class="absolute top-1 left-1 bg-black/50 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-move drag-handle"><i class="ph-bold ph-dots-six-vertical text-xs"></i></div>
                <button onclick="removeVideoItem(${i})" class="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity"><i class="ph-bold ph-x text-xs"></i></button>
                <div class="aspect-video bg-gray-200 rounded-lg mb-2 overflow-hidden">
                    ${coverContent}
                </div>
                <p class="font-bold text-xs truncate">${item.title}</p>
            </div>
        `}).join('');
    }

    const gList = document.getElementById('settings-gallery-list');
    if (gList) {
        gList.innerHTML = homepageConfig.gallery.map((item, i) => {
            const url = typeof item === 'string' ? item : item.url;
            const type = (typeof item === 'object' && item.type === 'hand_drawn') ? '手绘' : '制图';
            const typeClass = type === '手绘' ? 'bg-orange-400' : 'bg-blue-400';
            const title = (typeof item === 'object' && item.title) ? item.title : '';

            return `
            <div class="clay-card p-2 bg-white relative group" data-index="${i}">
                <!-- 拖拽手柄 -->
                <div class="absolute top-1 left-1 bg-black/50 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-move drag-handle">
                    <i class="ph-bold ph-dots-six-vertical text-xs"></i>
                </div>
                
                <!-- 删除按钮 -->
                <button onclick="removeGalleryItem(${i})" class="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600" title="删除图片">
                    <i class="ph-bold ph-x text-xs"></i>
                </button>
                
                <!-- 图片预览 -->
                <div class="aspect-square bg-gray-200 rounded-lg overflow-hidden relative mb-2">
                    <img src="${url}" class="w-full h-full object-cover">
                </div>
                
                <!-- 操作按钮区 -->
                <div class="flex gap-1">
                    <!-- 切换分类按钮 -->
                    <button onclick="toggleGalleryType(${i})" class="flex-1 ${typeClass} text-white text-[10px] py-1 rounded font-bold hover:brightness-110 transition-all active:scale-95" title="点击切换分类">
                        ${type === '手绘' ? '🎨 手绘' : '🖼️ 制图'}
                    </button>
                    
                    <!-- 编辑标题按钮 -->
                    <button onclick="editGalleryTitle(${i})" class="bg-gray-600 text-white w-7 h-7 rounded flex items-center justify-center hover:bg-gray-700 transition-all active:scale-95" title="编辑标题">
                        <i class="ph-bold ph-pencil-simple text-xs"></i>
                    </button>
                </div>
                
                <!-- 标题显示 -->
                ${title ? `<div class="mt-1 text-[10px] text-gray-600 truncate text-center px-1" title="${title}">📝 ${title}</div>` : '<div class="mt-1 text-[10px] text-gray-400 text-center">无标题</div>'}
            </div>
        `}).join('');
    }

    const tList = document.getElementById('settings-tools-list');
    if (tList && homepageConfig.tools) {
        tList.innerHTML = homepageConfig.tools.map((item, i) => `
            <div class="clay-card p-3 flex items-center gap-3 bg-white" data-index="${i}">
                <i class="ph-bold ph-dots-six-vertical drag-handle cursor-move text-gray-400 hover:text-gray-600"></i>
                <div class="w-10 h-10 ${item.color || 'bg-gray-400'} rounded-lg flex items-center justify-center text-white shadow-md">
                    <i class="ph-bold ${item.icon} text-xl"></i>
                </div>
                <div class="flex-1 min-w-0">
                    <p class="font-bold text-sm truncate">${item.title}</p>
                    <p class="text-xs text-clay-subtext truncate">${item.desc}</p>
                    <p class="text-[10px] text-gray-400 truncate">${item.link || ''}</p>
                </div>
                <button onclick="removeToolItem(${i})" class="text-red-400 hover:text-red-600 p-2"><i class="ph-bold ph-trash"></i></button>
            </div>
        `).join('');
    }
    
    const aList = document.getElementById('settings-articles-list');
    if (aList && homepageConfig.articles) {
        aList.innerHTML = homepageConfig.articles.map((item, i) => `
            <div class="clay-card p-3 flex items-center gap-3 bg-white" data-index="${i}">
                <i class="ph-bold ph-dots-six-vertical drag-handle cursor-move text-gray-400 hover:text-gray-600"></i>
                    <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-clay-text shadow-sm">
                    <i class="ph-bold ph-article text-xl"></i>
                </div>
                <div class="flex-1 min-w-0">
                    <p class="font-bold text-sm truncate">${item.title}</p>
                    <p class="text-xs text-clay-subtext truncate">${item.link}</p>
                </div>
                <button onclick="removeArticleItem(${i})" class="text-red-400 hover:text-red-600 p-2"><i class="ph-bold ph-trash"></i></button>
            </div>
        `).join('');
    }
    
    const cList = document.getElementById('settings-certificates-list');
    if (cList && homepageConfig.certificates) {
        cList.innerHTML = homepageConfig.certificates.map((url, i) => `
            <div class="clay-card p-2 bg-white relative group" data-index="${i}">
                <div class="absolute top-1 left-1 bg-black/50 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-move drag-handle"><i class="ph-bold ph-dots-six-vertical text-xs"></i></div>
                <button onclick="removeCertificateItem(${i})" class="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity"><i class="ph-bold ph-x text-xs"></i></button>
                <div class="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden">
                    <img src="${url}" class="w-full h-full object-contain">
                </div>
            </div>
        `).join('');
    }

    initSortables();
}

function initSortables() {
    const setupSortable = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        
        if (el._sortable) {
            el._sortable.destroy();
        }

        el._sortable = new Sortable(el, {
            animation: 150,
            handle: '.drag-handle',
            ghostClass: 'bg-blue-50', 
            onEnd: function (evt) {
                if (evt.oldIndex === evt.newIndex) return;
                
                const list = homepageConfig[key];
                const item = list.splice(evt.oldIndex, 1)[0];
                list.splice(evt.newIndex, 0, item);
                
                updateHomepageConfig(key, list);
            }
        });
    };

    setupSortable('settings-portfolio-list', 'portfolio');
    setupSortable('settings-videos-list', 'videos');
    setupSortable('settings-gallery-list', 'gallery');
    setupSortable('settings-certificates-list', 'certificates');
    setupSortable('settings-tools-list', 'tools');
    setupSortable('settings-articles-list', 'articles');
}

// --- Data Manipulation ---
function addPortfolioItem() {
    const title = prompt("项目名称:");
    if (!title) return;
    const link = prompt("链接地址 (http...):");
    const desc = prompt("简短描述:");
    
    homepageConfig.portfolio.push({
        title,
        link: link || '#',
        desc: desc || 'New Project',
        tag: 'App',
        color: 'bg-blue-400',
        emoji: '📦'
    });
    updateHomepageConfig('portfolio', homepageConfig.portfolio);
}

function removePortfolioItem(index) {
    if(confirm('确定删除?')) {
        homepageConfig.portfolio.splice(index, 1);
        updateHomepageConfig('portfolio', homepageConfig.portfolio);
    }
}

function handleVideoUpload(file) {
    if (!file) return;
    
    const defaultTitle = file.name.replace(/\.[^/.]+$/, "");
    const title = prompt("视频标题:", defaultTitle);
    if (!title) return;

    console.log('Video upload started for:', file.name);
    uploadFile(file, 'video', (videoUrl) => {
        if (!videoUrl || videoUrl.length < 5) {
            alert("视频上传失败，返回的 URL 无效");
            return;
        }
        console.log('Video uploaded, adding to config:', videoUrl);
        homepageConfig.videos.push({
            title,
            videoUrl,
            cover: '', // Use video as cover
            duration: '00:00',
            views: '0'
        });
        updateHomepageConfig('videos', homepageConfig.videos);
    });
}

function removeVideoItem(index) {
    if(confirm('确定删除?')) {
        homepageConfig.videos.splice(index, 1);
        updateHomepageConfig('videos', homepageConfig.videos);
    }
}

function removeGalleryItem(index) {
    if(confirm('确定删除?')) {
        homepageConfig.gallery.splice(index, 1);
        updateHomepageConfig('gallery', homepageConfig.gallery);
    }
}

function removeCertificateItem(index) {
    if(confirm('确定删除?')) {
        homepageConfig.certificates.splice(index, 1);
        updateHomepageConfig('certificates', homepageConfig.certificates);
    }
}

function addToolItem() {
    const title = prompt("工具名称 (如 VS Code):");
    if (!title) return;
    const desc = prompt("简短描述:");
    const link = prompt("链接地址 (http...):");
    const icon = prompt("图标 Class (如 ph-code, ph-wrench):", "ph-wrench");
    const color = prompt("背景颜色 Class (如 bg-blue-500):", "bg-blue-500");

    if (!homepageConfig.tools) homepageConfig.tools = [];
    homepageConfig.tools.push({
        title,
        desc: desc || '',
        link: link || '#',
        icon: icon || 'ph-wrench',
        color: color || 'bg-gray-500'
    });
    updateHomepageConfig('tools', homepageConfig.tools);
}

function removeToolItem(index) {
    if(confirm('确定删除?')) {
        homepageConfig.tools.splice(index, 1);
        updateHomepageConfig('tools', homepageConfig.tools);
    }
}

function addArticleItem() {
    const title = prompt("文章标题:");
    if (!title) return;
    const link = prompt("文章链接 (http...):");
    const desc = prompt("简短描述 (可选):");

    if (!homepageConfig.articles) homepageConfig.articles = [];
    homepageConfig.articles.push({
        title,
        link: link || '#',
        desc: desc || ''
    });
    updateHomepageConfig('articles', homepageConfig.articles);
}

function removeArticleItem(index) {
        if(confirm('确定删除?')) {
        homepageConfig.articles.splice(index, 1);
        updateHomepageConfig('articles', homepageConfig.articles);
    }
}

// --- Settings Modal ---
function openSettings() {
    // Always show password modal
    const pModal = document.getElementById('password-modal');
    pModal.classList.remove('hidden');
    void pModal.offsetWidth;
    pModal.classList.remove('opacity-0');
    pModal.querySelector('.clay-card').classList.remove('scale-95');
    const input = document.getElementById('settings-password-input');
    if(input) {
        input.value = '';
        setTimeout(() => input.focus(), 100);
    }
}

async function checkPassword() {
    const input = document.getElementById('settings-password-input');
    const password = input.value;
    
    // Hash the input password using SHA-256
    const hashPassword = async (pwd) => {
        const encoder = new TextEncoder();
        const data = encoder.encode(pwd);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };
    
    const inputHash = await hashPassword(password);
    // Hash of "siri93" - only the hash is stored, not the actual password
    const correctHash = homepageConfig.settingsPasswordHash || '6efc81c04fb9640a2feca8fe446e9fdd66c43852ef2fae09b4b87831e06d2864';
    
    if (inputHash === correctHash) {
        closePasswordModal();
        showSettingsPanel();
    } else {
        alert('密码错误');
        input.value = '';
        input.focus();
    }
}

function closePasswordModal() {
    const pModal = document.getElementById('password-modal');
    pModal.classList.add('opacity-0');
    pModal.querySelector('.clay-card').classList.add('scale-95');
    setTimeout(() => {
        pModal.classList.add('hidden');
    }, 300);
}

function showSettingsPanel() {
    const modal = document.getElementById('settings-modal');
    modal.classList.remove('hidden');
    void modal.offsetWidth; 
    modal.classList.remove('opacity-0');
    modal.querySelector('.clay-card').classList.remove('scale-95');
    renderSettingsLists();
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    modal.classList.add('opacity-0');
    modal.querySelector('.clay-card').classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function switchSettingsTab(tab) {
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
        if(btn.dataset.tab === tab) {
            btn.classList.add('active', 'bg-white', 'shadow-sm', 'text-clay-text');
            btn.classList.remove('text-gray-300', 'hover:text-clay-text');
        } else {
            btn.classList.remove('active', 'bg-white', 'shadow-sm', 'text-clay-text');
            btn.classList.add('text-gray-300', 'hover:text-clay-text');
        }
    });
    document.querySelectorAll('.settings-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`settings-${tab}`).classList.remove('hidden');
}

// --- Video Modal ---
function openVideo(url, title) {
    const modal = document.getElementById('video-modal');
    const container = modal.querySelector('.aspect-video');
    
    if (url) {
        container.innerHTML = `
            <video src="${url}" controls class="w-full h-full bg-black rounded-2xl"></video>
        `;
    } else {
        container.innerHTML = `
                <div class="absolute inset-0 flex items-center justify-center text-white/50 flex-col gap-4">
                    <i class="ph-duotone ph-film-strip text-6xl"></i>
                    <p>暂无视频源</p>
                </div>
        `;
    }
    
    modal.classList.remove('hidden');
    void modal.offsetWidth;
    modal.classList.remove('opacity-0');
}

function closeVideo() {
    const modal = document.getElementById('video-modal');
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.querySelector('.aspect-video').innerHTML = ''; 
    }, 300);
}

// --- Cursor Effect ---
function initCursor() {
    let lastTime = 0;
    // 使用节流和passive优化性能
    const throttledMouseMove = (e) => {
        const now = Date.now();
        if (now - lastTime > 50) { 
            createStar(e.clientX, e.clientY);
            lastTime = now;
        }
    };
    document.addEventListener('mousemove', throttledMouseMove, { passive: true });
    document.addEventListener('mousedown', (e) => {
        for(let i=0; i<5; i++) {
            createStar(e.clientX, e.clientY, true);
        }
    }, { passive: true });
}

function createStar(x, y, burst = false) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.innerHTML = '✦'; 
    
    const size = Math.random() * 10 + 10 + 'px';
    const angle = Math.random() * 360;
    const distance = burst ? Math.random() * 50 + 20 : Math.random() * 20;
    
    const tx = Math.cos(angle * Math.PI / 180) * distance;
    const ty = Math.sin(angle * Math.PI / 180) * distance;
    
    star.style.left = x + 'px';
    star.style.top = y + 'px';
    star.style.fontSize = size;
    star.style.setProperty('--tx', `${tx}px`);
    star.style.setProperty('--ty', `${ty}px`);
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, 800);
}

// --- Deploy Logic ---
async function deployWebsite() {
    const btn = document.getElementById('btn-deploy');
    const statusDiv = document.getElementById('deploy-status');
    const logsDiv = document.getElementById('deploy-logs');
    
    // UI Loading State
    btn.disabled = true;
    btn.innerHTML = '<i class="ph-bold ph-spinner animate-spin"></i> 保存并发布中...';
    btn.classList.add('opacity-75', 'cursor-not-allowed');
    statusDiv.classList.remove('hidden', 'text-green-500', 'text-red-500');
    statusDiv.classList.add('text-blue-500');
    statusDiv.textContent = '正在保存配置...';
    
    // Add Log
    const addLog = (msg) => {
        const p = document.createElement('p');
        p.textContent = `> ${msg}`;
        logsDiv.appendChild(p);
        logsDiv.scrollTop = logsDiv.scrollHeight;
    };
    
    addLog('开始发布流程...');
    
    try {
        // 步骤1: 先保存所有配置到服务器
        addLog('步骤 1/2: 保存配置到文件...');
        statusDiv.textContent = '正在保存配置到文件...';
        
        const saveRes = await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(homepageConfig)
        });
        
        if (!saveRes.ok) {
            throw new Error('配置保存失败');
        }
        
        addLog('✓ 配置已保存到 config.json');
        
        // 等待一下确保文件写入完成
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 步骤2: 发布到GitHub
        addLog('步骤 2/2: 推送到 GitHub...');
        statusDiv.textContent = '正在推送到 GitHub...';
        
        const deployRes = await fetch('/api/deploy', { method: 'POST' });
        const deployData = await deployRes.json();
        
        if (deployRes.ok && deployData.status === 'success') {
            addLog('✅ 推送成功！');
            addLog('Vercel 正在自动构建中，请稍候...');
            
            statusDiv.classList.remove('text-blue-500');
            statusDiv.classList.add('text-green-500');
            statusDiv.textContent = deployData.message || '发布成功！Vercel 将在几分钟内更新上线。';
            
            // Reset Button after 3s
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = '<i class="ph-bold ph-rocket-launch"></i> 保存并发布';
                btn.classList.remove('opacity-75', 'cursor-not-allowed');
            }, 3000);
        } else if (deployData.status === 'info') {
            // 没有变化
            addLog('ℹ️ ' + deployData.message);
            statusDiv.classList.remove('text-blue-500');
            statusDiv.classList.add('text-yellow-500');
            statusDiv.textContent = deployData.message;
            
            btn.disabled = false;
            btn.innerHTML = '<i class="ph-bold ph-rocket-launch"></i> 保存并发布';
            btn.classList.remove('opacity-75', 'cursor-not-allowed');
        } else {
            throw new Error(deployData.message || '发布失败');
        }
    } catch (e) {
        console.error("Deploy failed", e);
        addLog(`❌ 错误: ${e.message}`);
        
        statusDiv.classList.remove('text-blue-500');
        statusDiv.classList.add('text-red-500');
        statusDiv.innerHTML = `<i class="ph-bold ph-warning"></i> ${e.message}`;
        
        btn.disabled = false;
        btn.innerHTML = '<i class="ph-bold ph-rocket-launch"></i> 重试发布';
        btn.classList.remove('opacity-75', 'cursor-not-allowed');
    }
}

// 下载配置文件
function downloadConfig() {
    const configStr = JSON.stringify(homepageConfig, null, 4);
    const blob = new Blob([configStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `config_${new Date().getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('配置文件已下载！\n\n请将下载的文件重命名为 config.json，\n替换本地项目中的 config.json 文件，\n然后在本地服务器中点击"立即发布"。');
}

// --- Helpers ---
function setupTabs() {
    // Handled in HTML
}

function switchTab(tabId) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.tab === tabId) {
            btn.classList.add('bg-clay-blue', 'text-white', 'shadow-sm');
            btn.classList.remove('text-clay-subtext', 'hover:bg-clay-bg');
        } else {
            btn.classList.remove('bg-clay-blue', 'text-white', 'shadow-sm');
            btn.classList.add('text-clay-subtext', 'hover:bg-clay-bg');
        }
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    const activeContent = document.getElementById(`tab-${tabId}`);
    if (activeContent) {
        activeContent.classList.remove('hidden');
        activeContent.classList.remove('fade-in');
        void activeContent.offsetWidth;
        activeContent.classList.add('fade-in');
    }
}

function setupAudioListeners() {
    const audio = document.getElementById('audio-element');
    if(!audio) return;
    audio.addEventListener('timeupdate', () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        // Update desktop player progress
        const prog = document.getElementById('player-progress');
        if(prog) prog.style.width = `${percent}%`;
        // Update mobile player progress
        const mobileProg = document.getElementById('mobile-player-progress');
        if(mobileProg) mobileProg.style.width = `${percent}%`;
        
        // Update time displays
        const timeEl = document.getElementById('player-current-time');
        if(timeEl) timeEl.textContent = formatTime(audio.currentTime);
        const mobileTimeEl = document.getElementById('mobile-player-current-time');
        if(mobileTimeEl) mobileTimeEl.textContent = formatTime(audio.currentTime);
    });
    audio.addEventListener('loadedmetadata', () => {
        // Update desktop player duration
        const durEl = document.getElementById('player-duration');
        if(durEl) durEl.textContent = formatTime(audio.duration);
        // Update mobile player duration
        const mobileDurEl = document.getElementById('mobile-player-duration');
        if(mobileDurEl) mobileDurEl.textContent = formatTime(audio.duration);
    });
}

function toggleMusic() {
    const audio = document.getElementById('audio-element');
    if (audio.paused) {
        audio.play().catch(e => console.log("Interaction needed first"));
    } else {
        audio.pause();
    }
    updatePlayerUI();
}

// Toggle mobile player expand/collapse
window.toggleMobilePlayer = function() {
    const miniPlayer = document.getElementById('mobile-player-mini');
    const fullPlayer = document.getElementById('mobile-player-full');
    
    if (!miniPlayer || !fullPlayer) return;
    
    const isExpanded = !fullPlayer.classList.contains('hidden');
    
    if (isExpanded) {
        // Collapse to mini
        fullPlayer.classList.add('hidden');
        miniPlayer.classList.remove('hidden');
    } else {
        // Expand to full
        miniPlayer.classList.add('hidden');
        fullPlayer.classList.remove('hidden');
    }
}

function updatePlayerUI() {
    const audio = document.getElementById('audio-element');
    const isPlaying = !audio.paused;
    const playIcons = ['player-play-icon', 'mobile-player-play-icon', 'mobile-player-mini-icon'];
    const navIcon = document.getElementById('nav-music-icon');
    const indicator = document.getElementById('music-indicator');

    if (isPlaying) {
        playIcons.forEach(id => {
            const el = document.getElementById(id);
            if(el) {
                el.classList.remove('ph-play', 'ml-0.5');
                el.classList.add('ph-pause');
            }
        });
        if(navIcon) navIcon.classList.add('text-clay-blue');
        if(indicator) indicator.classList.remove('hidden');
    } else {
        playIcons.forEach(id => {
            const el = document.getElementById(id);
            if(el) {
                el.classList.remove('ph-pause');
                el.classList.add('ph-play', 'ml-0.5');
            }
        });
        if(navIcon) navIcon.classList.remove('text-clay-blue');
        if(indicator) indicator.classList.add('hidden');
    }
}

function formatTime(s) {
    if(isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
}

function nextTrack() {
    // Placeholder
}
function prevTrack() {
    // Placeholder
}
function seekAudio(e) {
    const audio = document.getElementById('audio-element');
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
}

// --- Draggable Player ---
function initDraggablePlayer() {
    const player = document.getElementById('floating-player');
    if (!player) return;

    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    player.addEventListener("mousedown", dragStart);
    document.addEventListener("mouseup", dragEnd);
    document.addEventListener("mousemove", drag);

    function dragStart(e) {
        // Allow interaction with buttons and progress bar
        if (e.target.closest('button') || e.target.closest('.group') || e.target.closest('input')) {
            return;
        }
        
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;

        if (e.target === player || player.contains(e.target)) {
            isDragging = true;
            player.style.cursor = 'grabbing';
        }
    }

    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        player.style.cursor = 'move';
    }

    function drag(e) {
        if (isDragging) {
            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            xOffset = currentX;
            yOffset = currentY;

            setTranslate(currentX, currentY, player);
        }
    }

    function setTranslate(xPos, yPos, el) {
        el.style.transform = "translate3d(" + xPos + "px, " + yPos + "px, 0)";
    }
}


// ==================== 数字分身管理函数 ====================

// 保存数字分身名字
function saveAvatarName() {
    const name = document.getElementById('avatar-name').value.trim();
    if (!name) {
        alert('请输入数字分身名字');
        return;
    }
    
    // 保存到config.json
    updateHomepageConfig('digitalAvatar', {
        ...homepageConfig.digitalAvatar,
        name: name
    });
    
    // 同时更新digitalAvatar实例
    if (window.digitalAvatar) {
        window.digitalAvatar.updateName(name);
    }
    
    alert('保存成功！');
}

// 上传数字分身头像
async function uploadAvatarImage(file) {
    if (!file) return;
    
    await uploadFile(file, 'image', (url) => {
        // 保存到config.json
        updateHomepageConfig('digitalAvatar', {
            ...homepageConfig.digitalAvatar,
            avatar: url
        });
        
        // 同时更新digitalAvatar实例
        if (window.digitalAvatar) {
            window.digitalAvatar.updateAvatar(url);
        }
        document.getElementById('avatar-preview').src = url;
    });
}

// 保存打招呼文本
function saveAvatarGreeting() {
    const greeting = document.getElementById('avatar-greeting').value.trim();
    if (!greeting) {
        alert('请输入打招呼文本');
        return;
    }
    
    // 保存到config.json
    updateHomepageConfig('digitalAvatar', {
        ...homepageConfig.digitalAvatar,
        greeting: greeting
    });
    
    // 同时更新digitalAvatar实例
    if (window.digitalAvatar) {
        window.digitalAvatar.updateGreeting(greeting);
    }
    
    alert('保存成功！');
}

// 保存API配置
function saveAvatarAPIConfig() {
    const endpoint = document.getElementById('avatar-api-endpoint').value.trim();
    const apiKey = document.getElementById('avatar-api-key').value.trim();
    const model = document.getElementById('avatar-model').value.trim();
    
    if (!endpoint || !apiKey || !model) {
        alert('请填写完整的API配置信息');
        return;
    }
    
    // 保存到config.json
    updateHomepageConfig('digitalAvatar', {
        ...homepageConfig.digitalAvatar,
        apiEndpoint: endpoint,
        apiKey: apiKey,
        model: model
    });
    
    // 同时更新digitalAvatar实例
    if (window.digitalAvatar) {
        window.digitalAvatar.updateAPIConfig(endpoint, apiKey, model);
    }
    
    alert('API配置保存成功！');
}

// 加载数字分身配置到设置面板
function loadAvatarSettings() {
    if (!window.digitalAvatar) return;
    
    const config = window.digitalAvatar.config;
    
    // 加载名字
    if (config.name) {
        document.getElementById('avatar-name').value = config.name;
    }
    
    // 加载头像
    if (config.avatar) {
        document.getElementById('avatar-preview').src = config.avatar;
    }
    
    // 加载打招呼文本
    if (config.greeting) {
        document.getElementById('avatar-greeting').value = config.greeting;
    }
    
    // 加载API配置
    if (config.apiEndpoint) {
        document.getElementById('avatar-api-endpoint').value = config.apiEndpoint;
    }
    if (config.apiKey) {
        document.getElementById('avatar-api-key').value = config.apiKey;
    }
    if (config.model) {
        document.getElementById('avatar-model').value = config.model;
    }
}

// 在打开设置面板时加载数字分身配置
const originalOpenSettings = window.openSettings;
window.openSettings = function() {
    if (originalOpenSettings) originalOpenSettings();
    setTimeout(loadAvatarSettings, 100);
};


// ==================== 云文档卡片管理函数 ====================

// 上传卡片图标
window.uploadCardIcon = async function(cardIndex, file) {
    if (!file) return;
    
    await uploadFile(file, 'image', (url) => {
        const input = document.getElementById(`card-${cardIndex + 1}-icon`);
        if (input) input.value = url;
        alert('图标上传成功！记得点击保存按钮');
    });
}

// 设置卡片渐变色
window.setCardGradient = function(cardIndex, gradient) {
    const input = document.getElementById(`card-${cardIndex + 1}-bg-color`);
    if (input) input.value = gradient;
}

// 上传卡片背景图
window.uploadCardBackground = async function(cardIndex, file) {
    if (!file) return;
    
    await uploadFile(file, 'image', (url) => {
        const input = document.getElementById(`card-${cardIndex + 1}-bg-image`);
        if (input) input.value = url;
        alert('背景图上传成功！记得点击保存按钮');
    });
}

// 预览卡片效果
window.previewCustomCard = function(cardIndex) {
    const cardNum = cardIndex + 1;
    const title = document.getElementById(`card-${cardNum}-title`).value;
    const icon = document.getElementById(`card-${cardNum}-icon`).value;
    const desc = document.getElementById(`card-${cardNum}-desc`).value;
    const link = document.getElementById(`card-${cardNum}-link`).value;
    const bgImage = document.getElementById(`card-${cardNum}-bg-image`).value;
    const bgColor = document.getElementById(`card-${cardNum}-bg-color`).value;
    const opacity = parseFloat(document.getElementById(`card-${cardNum}-opacity`).value) || 0.3;
    const textColor = document.getElementById(`card-${cardNum}-text-color`).value || '#ffffff';
    
    // 临时应用到卡片
    const bgEl = document.getElementById(`custom-card-${cardNum}-bg`);
    const maskEl = document.getElementById(`custom-card-${cardNum}-mask`);
    const iconEl = document.getElementById(`custom-card-${cardNum}-icon`);
    const titleEl = document.getElementById(`custom-card-${cardNum}-title`);
    const descEl = document.getElementById(`custom-card-${cardNum}-desc`);
    
    if (bgEl) {
        if (bgImage) {
            bgEl.style.backgroundImage = `url('${bgImage}')`;
        } else {
            bgEl.style.background = bgColor;
        }
    }
    if (maskEl) maskEl.style.backgroundColor = `rgba(0, 0, 0, ${opacity})`;
    if (iconEl) {
        // 判断是图片URL还是Emoji
        if (icon.startsWith('http') || icon.startsWith('/uploads')) {
            // 是图片URL
            iconEl.innerHTML = `<img src="${icon}" alt="icon" class="w-16 h-16 object-contain drop-shadow-lg" style="display: inline-block;">`;
            iconEl.style.display = 'block';
        } else if (icon.trim() !== '') {
            // 是Emoji
            iconEl.textContent = icon;
            iconEl.innerHTML = icon;
            iconEl.style.display = 'block';
        } else {
            // 为空
            iconEl.style.display = 'none';
        }
    }
    if (titleEl) {
        titleEl.textContent = title;
        titleEl.style.color = textColor;
    }
    if (descEl) {
        descEl.textContent = desc;
        descEl.style.color = textColor;
    }
    
    // 关闭设置面板，查看效果
    closeSettings();
    
    // 3秒后提示
    setTimeout(() => {
        if (confirm('预览效果满意吗？\n点击"确定"返回设置面板保存，点击"取消"继续查看')) {
            openSettings();
        }
    }, 3000);
}

// 保存单个卡片
window.saveCustomCard = async function(cardIndex) {
    const cardNum = cardIndex + 1;
    const title = document.getElementById(`card-${cardNum}-title`).value.trim();
    const icon = document.getElementById(`card-${cardNum}-icon`).value.trim();
    const desc = document.getElementById(`card-${cardNum}-desc`).value.trim();
    const link = document.getElementById(`card-${cardNum}-link`).value.trim();
    const bgImage = document.getElementById(`card-${cardNum}-bg-image`).value.trim();
    const bgColor = document.getElementById(`card-${cardNum}-bg-color`).value.trim();
    const opacity = parseFloat(document.getElementById(`card-${cardNum}-opacity`).value) || 0.3;
    const textColor = document.getElementById(`card-${cardNum}-text-color`).value || '#ffffff';
    
    console.log(`保存卡片${cardNum}:`, { title, icon, desc, link, bgImage, bgColor, opacity, textColor });
    
    if (!title) {
        alert('请输入卡片标题');
        return;
    }
    
    // 初始化customCards数组
    if (!homepageConfig.customCards) {
        homepageConfig.customCards = [
            { title: '', icon: '', desc: '', link: '#', backgroundImage: '', backgroundColor: '', opacity: 0.3, textColor: '#ffffff' },
            { title: '', icon: '', desc: '', link: '#', backgroundImage: '', backgroundColor: '', opacity: 0.3, textColor: '#ffffff' },
            { title: '', icon: '', desc: '', link: '#', backgroundImage: '', backgroundColor: '', opacity: 0.3, textColor: '#ffffff' }
        ];
    }
    
    // 更新指定卡片
    homepageConfig.customCards[cardIndex] = {
        title,
        icon,
        desc,
        link,
        backgroundImage: bgImage,
        backgroundColor: bgColor,
        opacity,
        textColor
    };
    
    console.log('更新后的customCards:', homepageConfig.customCards);
    
    await updateHomepageConfig('customCards', homepageConfig.customCards);
    alert(`✅ 卡片${cardNum}保存成功！`);
}

// 保存所有卡片
window.saveAllCustomCards = async function() {
    const cards = [];
    
    for (let i = 0; i < 3; i++) {
        const cardNum = i + 1;
        const title = document.getElementById(`card-${cardNum}-title`).value.trim();
        const icon = document.getElementById(`card-${cardNum}-icon`).value.trim();
        const desc = document.getElementById(`card-${cardNum}-desc`).value.trim();
        const link = document.getElementById(`card-${cardNum}-link`).value.trim();
        const bgImage = document.getElementById(`card-${cardNum}-bg-image`).value.trim();
        const bgColor = document.getElementById(`card-${cardNum}-bg-color`).value.trim();
        const opacity = parseFloat(document.getElementById(`card-${cardNum}-opacity`).value) || 0.3;
        const textColor = document.getElementById(`card-${cardNum}-text-color`).value || '#ffffff';
        
        cards.push({
            title: title || `卡片${cardNum}`,
            icon: icon || '',
            desc: desc || '点击查看',
            link: link || '#',
            backgroundImage: bgImage,
            backgroundColor: bgColor,
            opacity,
            textColor
        });
    }
    
    await updateHomepageConfig('customCards', cards);
    alert('✅ 所有卡片保存成功！');
}

// 加载卡片配置到设置面板
function loadCustomCardsToSettings() {
    if (!homepageConfig.customCards || !Array.isArray(homepageConfig.customCards)) {
        return;
    }
    
    homepageConfig.customCards.forEach((card, index) => {
        const cardNum = index + 1;
        const titleInput = document.getElementById(`card-${cardNum}-title`);
        const iconInput = document.getElementById(`card-${cardNum}-icon`);
        const descInput = document.getElementById(`card-${cardNum}-desc`);
        const linkInput = document.getElementById(`card-${cardNum}-link`);
        const bgImageInput = document.getElementById(`card-${cardNum}-bg-image`);
        const bgColorInput = document.getElementById(`card-${cardNum}-bg-color`);
        const opacityInput = document.getElementById(`card-${cardNum}-opacity`);
        const textColorInput = document.getElementById(`card-${cardNum}-text-color`);
        const textColorTextInput = document.getElementById(`card-${cardNum}-text-color-input`);
        
        if (titleInput) titleInput.value = card.title || '';
        if (iconInput) iconInput.value = card.icon || '';
        if (descInput) descInput.value = card.desc || '';
        if (linkInput) linkInput.value = card.link || '#';
        if (bgImageInput) bgImageInput.value = card.backgroundImage || '';
        if (bgColorInput) bgColorInput.value = card.backgroundColor || '';
        if (opacityInput) opacityInput.value = card.opacity !== undefined ? card.opacity : 0.3;
        if (textColorInput) textColorInput.value = card.textColor || '#ffffff';
        if (textColorTextInput) textColorTextInput.value = card.textColor || '#ffffff';
    });
}

// 在loadHomepageConfig后调用，加载卡片配置到设置面板
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        loadCustomCardsToSettings();
    }, 1000);
});
