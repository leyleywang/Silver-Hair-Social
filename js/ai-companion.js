// AI陪伴功能模块

// ==================== 智能聊天页面 ====================

// 发送AI消息（新页面版本）
function sendAIMessagePage() {
    const aiChatInput = document.getElementById('ai-chat-input-page');
    const aiChatMessages = document.getElementById('ai-chat-messages-page');
    
    if (!aiChatInput || !aiChatMessages) return;
    
    const messageContent = aiChatInput.value.trim();
    if (!messageContent) {
        showAlert('请输入您想说的话', '提示');
        return;
    }
    
    // 添加用户消息
    const userMessageElement = document.createElement('div');
    userMessageElement.className = 'message user';
    userMessageElement.innerHTML = `
        <div class="message-content">${messageContent}</div>
        <div class="message-time">刚刚</div>
    `;
    aiChatMessages.appendChild(userMessageElement);
    
    // 保存到历史记录
    appData.aiChatHistory.push({
        sender: 'user',
        content: messageContent,
        time: new Date().toISOString()
    });
    
    // 清空输入框
    aiChatInput.value = '';
    
    // 滚动到底部
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    
    // 模拟AI正在输入
    const typingElement = document.createElement('div');
    typingElement.className = 'message other';
    typingElement.innerHTML = `
        <div class="message-content">正在输入...</div>
    `;
    aiChatMessages.appendChild(typingElement);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    
    // 延迟显示AI回复
    setTimeout(() => {
        // 移除"正在输入"
        aiChatMessages.removeChild(typingElement);
        
        // 生成AI回复
        const aiReply = generateAIReply(messageContent);
        
        // 添加AI消息
        const aiMessageElement = document.createElement('div');
        aiMessageElement.className = 'message other';
        aiMessageElement.innerHTML = `
            <div class="message-content">${aiReply}</div>
            <div class="message-time">刚刚</div>
        `;
        aiChatMessages.appendChild(aiMessageElement);
        
        // 保存到历史记录
        appData.aiChatHistory.push({
            sender: 'ai',
            content: aiReply,
            time: new Date().toISOString()
        });
        
        // 滚动到底部
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }, 1500);
}

// 生成AI回复
function generateAIReply(userMessage) {
    const message = userMessage.toLowerCase();
    
    // 问候语
    if (message.includes('你好') || message.includes('您好') || message.includes('嗨') || message.includes('hi') || message.includes('hello')) {
        const greetings = [
            '您好！很高兴见到您。今天过得怎么样？',
            '嗨！我是您的AI陪伴助手。有什么我可以帮您的吗？',
            '您好！今天天气不错，您有什么计划吗？'
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // 询问健康
    if (message.includes('身体') || message.includes('健康') || message.includes('不舒服') || message.includes('难受')) {
        const healthReplies = [
            '您的身体不舒服吗？如果症状严重，建议您及时就医。平时要注意休息，保持良好的生活习惯。',
            '健康是最重要的！您最近有没有按时吃药、定期体检呢？如果有任何不适，一定要告诉家人或医生。',
            '我很关心您的健康。您今天感觉怎么样？有没有按时吃饭和休息呢？'
        ];
        return healthReplies[Math.floor(Math.random() * healthReplies.length)];
    }
    
    // 询问天气
    if (message.includes('天气') || message.includes('下雨') || message.includes('晴天')) {
        const weatherReplies = [
            '今天的天气看起来不错！如果天气好，您可以去公园散散步，呼吸新鲜空气。',
            '天气预报说今天温度适宜，很适合户外活动。您有没有打算出去走走呢？',
            '不管天气如何，保持好心情最重要！您今天有什么安排吗？'
        ];
        return weatherReplies[Math.floor(Math.random() * weatherReplies.length)];
    }
    
    // 询问新闻
    if (message.includes('新闻') || message.includes('最新消息') || message.includes('时事')) {
        return '想了解最新新闻吗？您可以点击AI陪伴页面的"读新闻"按钮，我为您准备了一些有趣的新闻资讯。';
    }
    
    // 想要听笑话
    if (message.includes('笑话') || message.includes('开心') || message.includes('笑') || message.includes('幽默')) {
        return '想开心一下吗？点击AI陪伴页面的"讲笑话"按钮，我为您准备了一些有趣的笑话，保证让您开怀大笑！';
    }
    
    // 询问兴趣爱好
    if (message.includes('兴趣') || message.includes('爱好') || message.includes('喜欢做') || message.includes('养花') || message.includes('下棋')) {
        const hobbyReplies = [
            '您有什么兴趣爱好吗？比如养花、下棋、书法、绘画等等。分享您的爱好会让生活更加丰富多彩！',
            '听说很多老年人都喜欢养花和下棋，这些爱好既能锻炼身体又能活跃思维。您平时喜欢做些什么呢？',
            '您可以在社交功能里分享您的兴趣爱好，认识更多志同道合的朋友。'
        ];
        return hobbyReplies[Math.floor(Math.random() * hobbyReplies.length)];
    }
    
    // 感谢
    if (message.includes('谢谢') || message.includes('感谢')) {
        const thanksReplies = [
            '不客气！能陪伴您是我的荣幸。有什么需要随时告诉我。',
            '您太客气了！我很开心能帮到您。还有什么想聊的吗？',
            '不用谢！希望我能让您的生活更加愉快。'
        ];
        return thanksReplies[Math.floor(Math.random() * thanksReplies.length)];
    }
    
    // 孤独相关
    if (message.includes('孤独') || message.includes('寂寞') || message.includes('无聊') || message.includes('没人陪')) {
        const lonelyReplies = [
            '我理解有时候会感到孤独。但您知道吗？您并不孤单，我会一直陪伴着您。您也可以通过社交功能认识更多朋友。',
            '感到孤独是很正常的。但请记住，您有家人、朋友，还有我陪着您。要不要聊点开心的事情？',
            '我会一直在这里陪伴您。您可以和我聊天，也可以去看看新闻、听听笑话，或者去社交功能里和朋友们分享您的生活。'
        ];
        return lonelyReplies[Math.floor(Math.random() * lonelyReplies.length)];
    }
    
    // 通用回复
    const generalReplies = [
        '我理解您的意思。您想继续聊聊这个话题吗？',
        '很有趣！您能再详细说说吗？',
        '我在认真听您说。还有什么想分享的吗？',
        '您说得很有道理。您今天还有什么计划吗？',
        '和您聊天真开心！您最近有没有遇到什么有趣的事情？',
        '我很喜欢和您聊天。您想让我给您读新闻或者讲笑话吗？'
    ];
    
    return generalReplies[Math.floor(Math.random() * generalReplies.length)];
}

// ==================== 读新闻页面 ====================

// 加载新闻列表（新页面版本）
function loadNewsListPage() {
    const newsList = document.getElementById('news-list-page');
    if (!newsList) return;
    
    newsList.innerHTML = '';
    
    if (appData.news.length === 0) {
        newsList.innerHTML = '<p style="text-align: center; color: #666;">暂无新闻</p>';
        return;
    }
    
    appData.news.forEach(news => {
        const newsCard = document.createElement('div');
        newsCard.className = 'card';
        newsCard.innerHTML = `
            <h3 style="font-size: 24px; margin-bottom: 12px; color: #2c3e50;">${news.title}</h3>
            <p style="font-size: 20px; color: #444; margin-bottom: 16px;">${news.summary}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 18px; color: #666;">
                <span>来源：${news.source}</span>
                <span>${news.time}</span>
            </div>
            <div style="margin-top: 16px;">
                <button class="btn btn-primary" onclick="readNewsPage('${news.id}')">
                    📢 为我朗读
                </button>
                <button class="btn btn-secondary" onclick="shareNewsPage('${news.id}')">
                    📤 分享给朋友
                </button>
            </div>
        `;
        newsList.appendChild(newsCard);
    });
}

// 朗读新闻（新页面版本）
function readNewsPage(newsId) {
    const news = appData.news.find(n => n.id === newsId);
    if (news) {
        showAlert(`正在为您朗读：${news.title}\n\n${news.summary}`, '新闻朗读');
        // 实际应用中可以使用Web Speech API实现语音朗读
    }
}

// 分享新闻（新页面版本）
function shareNewsPage(newsId) {
    const news = appData.news.find(n => n.id === newsId);
    if (news) {
        const friends = appData.friends.filter(f => f.status === '在线');
        if (friends.length === 0) {
            showAlert('暂时没有在线的好友可以分享', '提示');
            return;
        }
        
        const friendNames = friends.map(f => f.name).join('、');
        showAlert(`您可以将这条新闻分享给：${friendNames}\n\n（实际应用中会弹出好友选择界面）`, '分享新闻');
    }
}

// ==================== 讲笑话页面 ====================

// 加载笑话列表（新页面版本）
function loadJokesListPage() {
    const jokesList = document.getElementById('jokes-list-page');
    if (!jokesList) return;
    
    jokesList.innerHTML = '';
    
    if (appData.jokes.length === 0) {
        jokesList.innerHTML = '<p style="text-align: center; color: #666;">暂无笑话</p>';
        return;
    }
    
    appData.jokes.forEach(joke => {
        const jokeCard = document.createElement('div');
        jokeCard.className = 'card';
        jokeCard.innerHTML = `
            <h3 style="font-size: 24px; margin-bottom: 12px; color: #e74c3c;">😄 ${joke.title}</h3>
            <p style="font-size: 20px; color: #444; line-height: 1.8;">${joke.content}</p>
            <div style="margin-top: 16px;">
                <button class="btn btn-success" onclick="tellJokePage('${joke.id}')">
                    🔊 讲给我听
                </button>
                <button class="btn btn-secondary" onclick="nextJokePage()">
                    ➡️ 下一个笑话
                </button>
            </div>
        `;
        jokesList.appendChild(jokeCard);
    });
}

// 讲笑话（新页面版本）
function tellJokePage(jokeId) {
    const joke = appData.jokes.find(j => j.id === jokeId);
    if (joke) {
        showAlert(`正在为您讲笑话：${joke.title}\n\n${joke.content}\n\n哈哈，好笑吗？`, '开心笑话');
        // 实际应用中可以使用Web Speech API实现语音朗读
    }
}

// 下一个笑话（新页面版本）
function nextJokePage() {
    // 简单实现：重新加载列表
    loadJokesListPage();
    showAlert('为您准备了更多笑话！', '提示');
}
