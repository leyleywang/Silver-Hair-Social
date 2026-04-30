// 社交功能模块

// 当前聊天好友
let currentChatFriend = null;

// 显示社交功能标签页
function showSocialTab(tabId) {
    // 隐藏所有标签页
    const tabs = document.querySelectorAll('.social-tab');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });
    
    // 显示目标标签页
    const targetTab = document.getElementById(`${tabId}-tab`);
    if (targetTab) {
        targetTab.style.display = 'block';
    }
}

// 加载好友列表
function loadFriendsList() {
    const friendsList = document.getElementById('friends-list');
    if (!friendsList) return;
    
    friendsList.innerHTML = '';
    
    appData.friends.forEach(friend => {
        const listItem = document.createElement('li');
        listItem.className = 'list-item';
        listItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 16px;">
                <div class="avatar">${friend.avatar}</div>
                <div>
                    <h3 style="margin: 0; font-size: 22px;">${friend.name}</h3>
                    <p style="margin: 4px 0 0 0; font-size: 18px; color: ${friend.status === '在线' ? '#27ae60' : '#95a5a6'};">
                        ${friend.status}
                    </p>
                </div>
            </div>
            <button class="btn btn-primary" onclick="startChat('${friend.id}')">发消息</button>
        `;
        friendsList.appendChild(listItem);
    });
}

// 搜索好友
function searchFriend() {
    const searchInput = document.getElementById('search-friend');
    const searchResults = document.getElementById('search-results');
    const searchResultsList = document.getElementById('search-results-list');
    
    if (!searchInput || !searchResults || !searchResultsList) return;
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (!searchTerm) {
        alert('请输入搜索关键词');
        return;
    }
    
    // 模拟搜索结果（实际应用中应该从服务器获取）
    const mockResults = [
        { id: 'search1', name: '赵爷爷', avatar: '赵', status: '在线' },
        { id: 'search2', name: '孙奶奶', avatar: '孙', status: '在线' },
        { id: 'search3', name: '周爷爷', avatar: '周', status: '离线' }
    ];
    
    // 过滤结果
    const results = mockResults.filter(user => 
        user.name.toLowerCase().includes(searchTerm) || 
        user.id.toLowerCase().includes(searchTerm)
    );
    
    searchResultsList.innerHTML = '';
    
    if (results.length === 0) {
        searchResultsList.innerHTML = '<p style="text-align: center; color: #666;">没有找到匹配的好友</p>';
    } else {
        results.forEach(user => {
            const isAlreadyFriend = appData.friends.some(f => f.id === user.id);
            
            const resultItem = document.createElement('div');
            resultItem.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 16px; border-bottom: 1px solid #eee;';
            resultItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 16px;">
                    <div class="avatar">${user.avatar}</div>
                    <div>
                        <h3 style="margin: 0; font-size: 22px;">${user.name}</h3>
                        <p style="margin: 4px 0 0 0; font-size: 18px; color: ${user.status === '在线' ? '#27ae60' : '#95a5a6'};">
                            ${user.status}
                        </p>
                    </div>
                </div>
                ${isAlreadyFriend ? 
                    '<span style="color: #27ae60; font-weight: bold;">已经是好友</span>' : 
                    `<button class="btn btn-success" onclick="addFriend('${user.id}', '${user.name}', '${user.avatar}')">添加好友</button>`
                }
            `;
            searchResultsList.appendChild(resultItem);
        });
    }
    
    searchResults.style.display = 'block';
}

// 添加好友
function addFriend(id, name, avatar) {
    // 检查是否已经是好友
    const isAlreadyFriend = appData.friends.some(f => f.id === id);
    if (isAlreadyFriend) {
        alert('您已经和这位用户是好友了');
        return;
    }
    
    // 添加到好友列表
    appData.friends.push({
        id: id,
        name: name,
        avatar: avatar,
        status: '在线'
    });
    
    // 初始化消息存储
    if (!appData.messages[id]) {
        appData.messages[id] = [];
    }
    
    // 刷新好友列表
    loadFriendsList();
    loadChatFriendsList();
    
    alert(`成功添加 ${name} 为好友！`);
    
    // 刷新搜索结果
    searchFriend();
}

// 加载聊天好友列表
function loadChatFriendsList() {
    const chatFriendsList = document.getElementById('chat-friends-list');
    if (!chatFriendsList) return;
    
    chatFriendsList.innerHTML = '';
    
    appData.friends.forEach(friend => {
        const listItem = document.createElement('li');
        listItem.className = 'list-item';
        listItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 16px;">
                <div class="avatar">${friend.avatar}</div>
                <div>
                    <h3 style="margin: 0; font-size: 22px;">${friend.name}</h3>
                    <p style="margin: 4px 0 0 0; font-size: 18px; color: ${friend.status === '在线' ? '#27ae60' : '#95a5a6'};">
                        ${friend.status}
                    </p>
                </div>
            </div>
            <button class="btn btn-primary" onclick="startChat('${friend.id}')">开始聊天</button>
        `;
        chatFriendsList.appendChild(listItem);
    });
}

// 开始聊天
function startChat(friendId) {
    const friend = appData.friends.find(f => f.id === friendId);
    if (!friend) return;
    
    currentChatFriend = friend;
    
    // 更新聊天标题
    const chatHeader = document.getElementById('current-chat-friend');
    if (chatHeader) {
        chatHeader.textContent = `与 ${friend.name} 聊天`;
    }
    
    // 显示聊天容器
    const chatContainer = document.getElementById('chat-container');
    if (chatContainer) {
        chatContainer.style.display = 'block';
    }
    
    // 加载聊天消息
    loadChatMessages(friendId);
}

// 加载聊天消息
function loadChatMessages(friendId) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    chatMessages.innerHTML = '';
    
    // 获取该好友的消息
    const messages = appData.messages[friendId] || [];
    
    if (messages.length === 0) {
        // 如果没有消息，显示一条欢迎消息
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'message other';
        welcomeMessage.innerHTML = `
            <div class="message-content">您好！我是${appData.friends.find(f => f.id === friendId)?.name || '好友'}，很高兴和您聊天！</div>
            <div class="message-time">刚刚</div>
        `;
        chatMessages.appendChild(welcomeMessage);
    } else {
        messages.forEach(message => {
            const messageElement = document.createElement('div');
            messageElement.className = `message ${message.sender === 'user' ? 'user' : 'other'}`;
            messageElement.innerHTML = `
                <div class="message-content">${message.content}</div>
                <div class="message-time">${formatTime(message.time)}</div>
            `;
            chatMessages.appendChild(messageElement);
        });
    }
    
    // 滚动到底部
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 发送消息
function sendMessage() {
    if (!currentChatFriend) {
        alert('请先选择一个好友开始聊天');
        return;
    }
    
    const chatInput = document.getElementById('chat-input');
    if (!chatInput) return;
    
    const messageContent = chatInput.value.trim();
    if (!messageContent) {
        alert('请输入消息内容');
        return;
    }
    
    // 添加用户消息
    const userMessage = {
        id: Date.now(),
        sender: 'user',
        content: messageContent,
        time: new Date().toISOString()
    };
    
    // 确保消息数组存在
    if (!appData.messages[currentChatFriend.id]) {
        appData.messages[currentChatFriend.id] = [];
    }
    
    appData.messages[currentChatFriend.id].push(userMessage);
    
    // 清空输入框
    chatInput.value = '';
    
    // 刷新消息列表
    loadChatMessages(currentChatFriend.id);
    
    // 模拟好友回复（延迟1秒）
    setTimeout(() => {
        const replies = [
            '您说得对！',
            '我也是这么想的。',
            '今天天气真好！',
            '您最近在忙些什么呢？',
            '听说小区公园的花开了，我们一起去看看吧？',
            '我最近学会了一道新菜，下次做给您尝尝。',
            '您的身体最近怎么样？',
            '有什么开心的事可以分享一下吗？'
        ];
        
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        
        const friendMessage = {
            id: Date.now() + 1,
            sender: 'friend',
            content: randomReply,
            time: new Date().toISOString()
        };
        
        appData.messages[currentChatFriend.id].push(friendMessage);
        
        // 刷新消息列表
        loadChatMessages(currentChatFriend.id);
    }, 1000);
}

// 加载分享列表
function loadSharesList() {
    const sharesList = document.getElementById('shares-list');
    if (!sharesList) return;
    
    sharesList.innerHTML = '';
    
    if (appData.shares.length === 0) {
        sharesList.innerHTML = '<p style="text-align: center; color: #666;">还没有任何分享，快来分享您的生活吧！</p>';
        return;
    }
    
    appData.shares.forEach(share => {
        const shareCard = document.createElement('div');
        shareCard.className = 'card';
        shareCard.innerHTML = `
            <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                <div class="avatar">${share.avatar}</div>
                <div>
                    <h3 style="margin: 0; font-size: 22px;">${share.author}</h3>
                    <p style="margin: 4px 0 0 0; font-size: 18px; color: #666;">
                        ${share.time} · ${share.category}
                    </p>
                </div>
            </div>
            <h3 style="font-size: 24px; margin-bottom: 12px;">${share.title}</h3>
            <p style="font-size: 20px; color: #444; margin-bottom: 16px;">${share.content}</p>
            <div style="display: flex; gap: 16px;">
                <button class="btn btn-secondary" onclick="likeShare('${share.id}')">
                    👍 点赞 (${share.likes})
                </button>
                <button class="btn btn-secondary" onclick="commentShare('${share.id}')">
                    💬 评论
                </button>
            </div>
        `;
        sharesList.appendChild(shareCard);
    });
}

// 创建分享
function createShare() {
    const titleInput = document.getElementById('share-title');
    const contentInput = document.getElementById('share-content');
    const categoryInput = document.getElementById('share-category');
    
    if (!titleInput || !contentInput || !categoryInput) return;
    
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const category = categoryInput.value;
    
    if (!title) {
        alert('请输入分享标题');
        return;
    }
    
    if (!content) {
        alert('请输入分享内容');
        return;
    }
    
    // 创建新分享
    const newShare = {
        id: `share${Date.now()}`,
        author: appData.currentUser.name,
        avatar: appData.currentUser.avatar,
        title: title,
        content: content,
        category: category,
        time: formatTime(new Date().toISOString()),
        likes: 0
    };
    
    // 添加到分享列表的开头
    appData.shares.unshift(newShare);
    
    // 清空输入框
    titleInput.value = '';
    contentInput.value = '';
    
    // 刷新分享列表
    loadSharesList();
    
    alert('分享发布成功！');
}

// 点赞分享
function likeShare(shareId) {
    const share = appData.shares.find(s => s.id === shareId);
    if (share) {
        share.likes++;
        loadSharesList();
    }
}

// 评论分享
function commentShare(shareId) {
    const comment = prompt('请输入您的评论：');
    if (comment && comment.trim()) {
        alert('评论发送成功！');
        // 实际应用中这里应该保存评论
    }
}
