// 主页面导航和通用功能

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

// 页面导航功能
function showPage(pageId) {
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
    
    // 更新导航栏活动状态
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 找到对应的导航链接并激活
    navLinks.forEach(link => {
        if (link.getAttribute('onclick').includes(pageId)) {
            link.classList.add('active');
        }
    });
    
    // 初始化对应页面
    initializePage(pageId);
}

// 初始化页面
function initializePage(pageId) {
    switch (pageId) {
        case 'social':
            // 初始化社交页面
            loadFriendsList();
            loadChatFriendsList();
            loadSharesList();
            break;
        case 'ai-companion':
            // 初始化AI陪伴页面
            loadNewsList();
            loadJokesList();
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

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 默认显示首页
    showPage('home');
    
    // 为聊天输入框添加回车键发送功能
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    const aiChatInput = document.getElementById('ai-chat-input');
    if (aiChatInput) {
        aiChatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
});
