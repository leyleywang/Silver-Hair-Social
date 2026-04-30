// 主页面导航和通用功能

// 页面历史栈 - 用于实现返回上一级功能
let pageHistory = [];
let currentPageId = 'home';

// 全局数据存储
const appData = {
    currentUser: {
        id: 'user1',
        name: '李爷爷',
        avatar: '李'
    },
    friends: [
        { id: 'friend1', name: '王奶奶', avatar: '王', status: '在线' },
        { id: 'friend2', name: '张爷爷', avatar: '张', status: '在线' },
        { id: 'friend3', name: '刘奶奶', avatar: '刘', status: '离线' }
    ],
    messages: {},
    shares: [
        { id: 'share1', author: '王奶奶', avatar: '王', title: '我的月季花终于开了', content: '今天早上起来，发现我的月季花终于开了！粉红色的花朵特别漂亮，心情一下子就变好了。', category: '养花', time: '昨天 10:30', likes: 12 },
        { id: 'share2', author: '张爷爷', avatar: '张', title: '今天和老伙计下棋赢了', content: '今天下午和小区的老伙计们下棋，经过三局激战，我终于赢了！真是开心的一天。', category: '下棋', time: '昨天 16:45', likes: 8 }
    ],
    reminders: [
        { id: 'reminder1', type: '吃药', content: '每天早上8点吃降压药', time: '2026-05-01T08:00', repeat: 'daily', urgent: true },
        { id: 'reminder2', type: '体检', content: '下周三去医院做年度体检', time: '2026-05-07T09:00', repeat: 'once', urgent: false }
    ],
    aiChatHistory: [],
    news: [
        { id: 'news1', title: '老年人健康养生：春季护肝正当时', summary: '春季是护肝的最佳时节，老年人可以通过饮食调理、适当运动等方式保护肝脏健康。', source: '健康时报', time: '2小时前' },
        { id: 'news2', title: '社区活动中心新增老年人兴趣班', summary: '为丰富老年人的业余生活，社区活动中心新增了书法、绘画、舞蹈等多个兴趣班，欢迎老年朋友们积极参与。', source: '社区报', time: '昨天' },
        { id: 'news3', title: '科技助力养老：智能设备让老年人生活更便捷', summary: '随着科技的发展，越来越多的智能设备进入老年人的生活，如智能手表、智能家居等，让老年人的生活更加便捷和安全。', source: '科技日报', time: '3天前' }
    ],
    jokes: [
        { id: 'joke1', title: '聪明的老爷爷', content: '老爷爷在公园长椅上休息，一个年轻人走过来问："大爷，请问您今年高寿？" 老爷爷笑着说："我啊，记性不太好，只记得我儿子今年40岁，比我小一半。" 年轻人想了想，笑着说："那您就是80岁了！" 老爷爷摇摇头："不对，我儿子比我小一半的时候，我还没他现在大呢。"' },
        { id: 'joke2', title: '老花眼', content: '张奶奶去配眼镜，医生问："您是要近用还是远用？" 张奶奶想了想说："我要那种既能看清楚菜单上的小字，又能看清楚远处帅哥的眼镜。"' },
        { id: 'joke3', title: '下棋', content: '李爷爷和王爷爷在下棋，旁边围了一群人。李爷爷突然站起来说："我赢了！" 王爷爷不服气："你怎么就赢了？" 李爷爷说："你看，我的马把你的将给踩了！" 旁边的人提醒道："李爷爷，那是你的象。" 李爷爷看了看，说："哦，我说怎么感觉走得有点远呢。"' }
    ]
};

// 初始化消息存储
appData.friends.forEach(friend => {
    if (!appData.messages[friend.id]) {
        appData.messages[friend.id] = [];
    }
});

// 更新返回按钮显示状态
function updateBackButton() {
    const backButton = document.getElementById('back-button');
    if (!backButton) return;
    
    // 只有当历史栈有记录时才显示返回按钮
    if (pageHistory.length > 0) {
        backButton.style.display = 'block';
    } else {
        backButton.style.display = 'none';
    }
}

// 页面导航功能
function showPage(pageId) {
    // 如果是主页面（home, social, ai-companion, health-reminder），清空历史栈
    const mainPages = ['home', 'social', 'ai-companion', 'health-reminder'];
    if (mainPages.includes(pageId)) {
        pageHistory = [];
    } else {
        // 如果是子页面，且不是从同一页面跳转的，添加到历史栈
        if (currentPageId !== pageId && currentPageId !== 'home') {
            pageHistory.push(currentPageId);
        }
    }
    
    // 更新当前页面ID
    currentPageId = pageId;
    
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // 更新导航栏活动状态（只对主页面）
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 找到对应的导航链接并激活
    navLinks.forEach(link => {
        const onclickAttr = link.getAttribute('onclick');
        if (onclickAttr && onclickAttr.includes(`'${pageId}'`)) {
            link.classList.add('active');
        }
    });
    
    // 更新返回按钮状态
    updateBackButton();
    
    // 初始化对应页面
    initializePage(pageId);
    initializeSubPage(pageId);
}

// 返回上一级
function goBack() {
    if (pageHistory.length > 0) {
        const previousPage = pageHistory.pop();
        // 直接显示上一页，不添加到历史栈
        currentPageId = previousPage;
        
        // 隐藏所有页面
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // 显示目标页面
        const targetPage = document.getElementById(`${previousPage}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // 更新导航栏活动状态
        const navLinks = document.querySelectorAll('.navbar-menu a');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        navLinks.forEach(link => {
            const onclickAttr = link.getAttribute('onclick');
            if (onclickAttr && onclickAttr.includes(`'${previousPage}'`)) {
                link.classList.add('active');
            }
        });
        
        // 更新返回按钮状态
        updateBackButton();
        
        // 初始化对应页面
        initializePage(previousPage);
        initializeSubPage(previousPage);
    }
}

// 显示子页面（用于社交和AI陪伴的子功能）
function showSubPage(subPageId) {
    // 添加当前页面到历史栈
    if (currentPageId !== subPageId) {
        pageHistory.push(currentPageId);
    }
    
    // 更新当前页面ID
    currentPageId = subPageId;
    
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标子页面
    const targetPage = document.getElementById(`${subPageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // 更新返回按钮状态
    updateBackButton();
    
    // 初始化对应子页面
    initializeSubPage(subPageId);
}

// 初始化子页面
function initializeSubPage(subPageId) {
    switch (subPageId) {
        case 'social-friends':
            loadFriendsListPage();
            break;
        case 'social-chat':
            loadChatFriendsListPage();
            break;
        case 'social-share':
            loadSharesListPage();
            break;
        case 'ai-chat':
            // AI聊天页面已初始化
            break;
        case 'ai-news':
            loadNewsListPage();
            break;
        case 'ai-jokes':
            loadJokesListPage();
            break;
        default:
            break;
    }
}

// 初始化页面
function initializePage(pageId) {
    switch (pageId) {
        case 'social':
            // 社交入口页面，不需要初始化
            break;
        case 'ai-companion':
            // AI陪伴入口页面，不需要初始化
            break;
        case 'health-reminder':
            // 初始化健康提醒页面
            loadRemindersList();
            break;
        default:
            break;
    }
}

// 格式化时间
function formatTime(timeString) {
    const date = new Date(timeString);
    const now = new Date();
    const diff = now - date;
    
    // 今天的时间
    if (date.toDateString() === now.toDateString()) {
        return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 昨天
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
        return `昨天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // 其他时间
    return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
}

// ==================== 自定义提示框函数 ====================

// 全局回调函数存储
let confirmCallback = null;
let promptCallback = null;

// 显示Alert提示框
function showAlert(message, title = '提示') {
    const overlay = document.getElementById('modal-overlay');
    const alertModal = document.getElementById('alert-modal');
    const alertTitle = document.getElementById('alert-title');
    const alertMessage = document.getElementById('alert-message');
    
    if (overlay && alertModal && alertTitle && alertMessage) {
        alertTitle.textContent = title;
        alertMessage.textContent = message;
        overlay.style.display = 'flex';
        alertModal.style.display = 'block';
    }
}

// 关闭Alert提示框
function closeAlertModal() {
    const overlay = document.getElementById('modal-overlay');
    const alertModal = document.getElementById('alert-modal');
    
    if (overlay && alertModal) {
        overlay.style.display = 'none';
        alertModal.style.display = 'none';
    }
}

// 显示Confirm确认框
function showConfirm(message, title = '确认', callback = null) {
    const overlay = document.getElementById('modal-overlay');
    const confirmModal = document.getElementById('confirm-modal');
    const confirmTitle = document.getElementById('confirm-title');
    const confirmMessage = document.getElementById('confirm-message');
    
    if (overlay && confirmModal && confirmTitle && confirmMessage) {
        confirmTitle.textContent = title;
        confirmMessage.textContent = message;
        confirmCallback = callback;
        overlay.style.display = 'flex';
        confirmModal.style.display = 'block';
    }
}

// 关闭Confirm确认框
function closeConfirmModal(result) {
    const overlay = document.getElementById('modal-overlay');
    const confirmModal = document.getElementById('confirm-modal');
    
    if (overlay && confirmModal) {
        overlay.style.display = 'none';
        confirmModal.style.display = 'none';
    }
    
    // 执行回调函数
    if (typeof confirmCallback === 'function') {
        confirmCallback(result);
        confirmCallback = null;
    }
}

// 显示Prompt输入框
function showPrompt(message, title = '输入', defaultValue = '', callback = null) {
    const overlay = document.getElementById('modal-overlay');
    const promptModal = document.getElementById('prompt-modal');
    const promptTitle = document.getElementById('prompt-title');
    const promptMessage = document.getElementById('prompt-message');
    const promptInput = document.getElementById('prompt-input');
    
    if (overlay && promptModal && promptTitle && promptMessage && promptInput) {
        promptTitle.textContent = title;
        promptMessage.textContent = message;
        promptInput.value = defaultValue || '';
        promptCallback = callback;
        overlay.style.display = 'flex';
        promptModal.style.display = 'block';
        
        // 聚焦到输入框
        setTimeout(() => {
            promptInput.focus();
        }, 100);
    }
}

// 关闭Prompt输入框
function closePromptModal(useValue = true) {
    const overlay = document.getElementById('modal-overlay');
    const promptModal = document.getElementById('prompt-modal');
    const promptInput = document.getElementById('prompt-input');
    
    let result = null;
    
    if (useValue && promptInput) {
        result = promptInput.value;
    }
    
    if (overlay && promptModal) {
        overlay.style.display = 'none';
        promptModal.style.display = 'none';
    }
    
    // 执行回调函数
    if (typeof promptCallback === 'function') {
        promptCallback(result);
        promptCallback = null;
    }
    
    return result;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 默认显示首页
    showPage('home');
    
    // 为聊天输入框添加回车键发送功能
    const chatInputPage = document.getElementById('chat-input-page');
    if (chatInputPage) {
        chatInputPage.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessagePage();
            }
        });
    }
    
    const aiChatInputPage = document.getElementById('ai-chat-input-page');
    if (aiChatInputPage) {
        aiChatInputPage.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessagePage();
            }
        });
    }
    
    // 为Prompt输入框添加回车键确认功能
    const promptInput = document.getElementById('prompt-input');
    if (promptInput) {
        promptInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                closePromptModal(true);
            }
        });
    }
    
    // 检查即将到来的提醒
    checkUpcomingReminders();
    
    // 设置定时检查（每30分钟检查一次）
    setInterval(checkUpcomingReminders, 30 * 60 * 1000);
});
