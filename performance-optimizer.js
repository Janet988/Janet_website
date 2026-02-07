// 性能优化模块
(function() {
    'use strict';

    // 1. 显示加载动画
    function showLoadingScreen() {
        // 确保body已经存在
        if (!document.body) {
            console.warn('document.body尚未加载，跳过加载动画');
            return;
        }
        
        const loader = document.createElement('div');
        loader.id = 'page-loader';
        loader.innerHTML = `
            <style>
                #page-loader {
                    position: fixed;
                    inset: 0;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    z-index: 99999;
                    transition: opacity 0.5s ease, visibility 0.5s ease;
                }
                #page-loader.hidden {
                    opacity: 0;
                    visibility: hidden;
                }
                .loader-spinner {
                    width: 60px;
                    height: 60px;
                    border: 4px solid rgba(255, 255, 255, 0.3);
                    border-top-color: #fff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                .loader-text {
                    color: white;
                    font-size: 18px;
                    font-weight: bold;
                    margin-top: 20px;
                    font-family: 'Varela Round', sans-serif;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            </style>
            <div class="loader-spinner"></div>
            <div class="loader-text">加载中...</div>
        `;
        document.body.appendChild(loader);
    }

    // 2. 隐藏加载动画
    function hideLoadingScreen() {
        const loader = document.getElementById('page-loader');
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 500);
        }
    }

    // 3. 图片懒加载
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // 4. 延迟加载非关键脚本
    function loadDeferredScripts() {
        // 延迟加载Sortable（拖拽排序功能）
        if (!window.Sortable) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.2/Sortable.min.js';
            script.async = true;
            document.head.appendChild(script);
        }
    }

    // 5. 优化流体背景初始化
    function optimizeFluidInit() {
        // 延迟流体背景初始化，避免阻塞主线程
        if (window.requestIdleCallback) {
            requestIdleCallback(() => {
                // 流体背景会在script.js中自动初始化
            }, { timeout: 1000 });
        }
    }

    // 6. 预加载关键资源
    function preloadCriticalResources() {
        const config = localStorage.getItem('homepageConfig');
        if (config) {
            try {
                const data = JSON.parse(config);
                // 预加载头像
                if (data.avatar) {
                    const link = document.createElement('link');
                    link.rel = 'preload';
                    link.as = 'image';
                    link.href = data.avatar;
                    document.head.appendChild(link);
                }
                // 预加载背景图
                if (data.backgroundImage) {
                    const link = document.createElement('link');
                    link.rel = 'preload';
                    link.as = 'image';
                    link.href = data.backgroundImage;
                    document.head.appendChild(link);
                }
            } catch (e) {
                console.warn('预加载配置解析失败:', e);
            }
        }
    }

    // 7. 防抖函数
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // 8. 优化滚动性能
    function optimizeScrollPerformance() {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    // 滚动相关的操作
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // 9. 初始化性能监控
    function initPerformanceMonitoring() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    if (perfData) {
                        console.log('页面加载性能:', {
                            'DNS查询': Math.round(perfData.domainLookupEnd - perfData.domainLookupStart) + 'ms',
                            '连接时间': Math.round(perfData.connectEnd - perfData.connectStart) + 'ms',
                            '首字节时间': Math.round(perfData.responseStart - perfData.requestStart) + 'ms',
                            'DOM解析': Math.round(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart) + 'ms',
                            '总加载时间': Math.round(perfData.loadEventEnd - perfData.fetchStart) + 'ms'
                        });
                    }
                }, 0);
            });
        }
    }

    // 10. 主初始化函数
    function init() {
        // 显示加载动画
        showLoadingScreen();
        
        // 预加载关键资源
        preloadCriticalResources();
        
        // 页面加载完成后
        window.addEventListener('DOMContentLoaded', () => {
            // 延迟加载非关键脚本
            setTimeout(loadDeferredScripts, 100);
            
            // 优化滚动性能
            optimizeScrollPerformance();
            
            // 图片懒加载
            setTimeout(lazyLoadImages, 200);
        });

        // 所有资源加载完成后
        window.addEventListener('load', () => {
            // 延迟隐藏加载动画，确保流畅过渡
            setTimeout(hideLoadingScreen, 300);
            
            // 优化流体背景
            optimizeFluidInit();
            
            // 性能监控
            initPerformanceMonitoring();
        });
    }

    // 立即执行初始化
    init();

    // 导出工具函数供其他模块使用
    window.PerformanceOptimizer = {
        debounce,
        lazyLoadImages
    };
})();
