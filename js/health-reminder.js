// 健康提醒功能模块

// 加载提醒列表
function loadRemindersList() {
    const remindersList = document.getElementById('reminders-list');
    if (!remindersList) return;
    
    remindersList.innerHTML = '';
    
    if (appData.reminders.length === 0) {
        remindersList.innerHTML = '<p style="text-align: center; color: #666;">还没有任何提醒，快来添加一个吧！</p>';
        return;
    }
    
    // 按时间排序，紧急的在前
    const sortedReminders = [...appData.reminders].sort((a, b) => {
        if (a.urgent && !b.urgent) return -1;
        if (!a.urgent && b.urgent) return 1;
        return new Date(a.time) - new Date(b.time);
    });
    
    sortedReminders.forEach(reminder => {
        const reminderCard = document.createElement('div');
        reminderCard.className = `reminder-card ${reminder.urgent ? 'urgent' : ''}`;
        
        // 格式化重复频率显示
        let repeatText = '';
        switch (reminder.repeat) {
            case 'daily':
                repeatText = '每天';
                break;
            case 'weekly':
                repeatText = '每周';
                break;
            case 'monthly':
                repeatText = '每月';
                break;
            default:
                repeatText = '仅一次';
                break;
        }
        
        // 格式化时间显示
        const reminderDate = new Date(reminder.time);
        const timeText = `${reminderDate.getFullYear()}年${reminderDate.getMonth() + 1}月${reminderDate.getDate()}日 ${reminderDate.getHours().toString().padStart(2, '0')}:${reminderDate.getMinutes().toString().padStart(2, '0')}`;
        
        reminderCard.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                    <div class="reminder-title">
                        ${reminder.urgent ? '🔴 ' : '🔔 '}${reminder.type}提醒
                    </div>
                    <div class="reminder-time">
                        ⏰ ${timeText}
                    </div>
                    <div class="reminder-description">
                        ${reminder.content}
                    </div>
                    <div style="margin-top: 8px; font-size: 18px; color: #666;">
                        🔄 重复：${repeatText}
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px; margin-left: 16px;">
                    <button class="btn btn-secondary" onclick="editReminder('${reminder.id}')" style="padding: 12px 20px; font-size: 18px;">
                        ✏️ 编辑
                    </button>
                    <button class="btn btn-danger" onclick="deleteReminder('${reminder.id}')" style="padding: 12px 20px; font-size: 18px;">
                        🗑️ 删除
                    </button>
                </div>
            </div>
        `;
        remindersList.appendChild(reminderCard);
    });
}

// 添加提醒
function addReminder() {
    const typeInput = document.getElementById('reminder-type');
    const contentInput = document.getElementById('reminder-content');
    const timeInput = document.getElementById('reminder-time');
    const repeatInput = document.getElementById('reminder-repeat');
    
    if (!typeInput || !contentInput || !timeInput || !repeatInput) return;
    
    const type = typeInput.value;
    const content = contentInput.value.trim();
    const time = timeInput.value;
    const repeat = repeatInput.value;
    
    // 验证输入
    if (!content) {
        showAlert('请输入提醒内容', '提示');
        return;
    }
    
    if (!time) {
        showAlert('请选择提醒时间', '提示');
        return;
    }
    
    // 检查时间是否已过
    const reminderTime = new Date(time);
    const now = new Date();
    const isUrgent = (reminderTime - now) < 24 * 60 * 60 * 1000; // 24小时内的提醒标记为紧急
    
    // 创建新提醒
    const newReminder = {
        id: `reminder${Date.now()}`,
        type: type,
        content: content,
        time: time,
        repeat: repeat,
        urgent: isUrgent
    };
    
    // 添加到提醒列表
    appData.reminders.push(newReminder);
    
    // 清空输入框
    contentInput.value = '';
    timeInput.value = '';
    
    // 刷新提醒列表
    loadRemindersList();
    
    // 显示成功提示
    const successMessage = `提醒添加成功！\n\n类型：${type}\n内容：${content}\n时间：${formatDateTime(time)}`;
    showAlert(successMessage, '成功');
    
    // 如果是紧急提醒，额外提示
    if (isUrgent) {
        setTimeout(() => {
            showAlert('⚠️ 注意：这是一个紧急提醒（24小时内），请留意！', '重要提醒');
        }, 500);
    }
}

// 格式化日期时间显示
function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
}

// 编辑提醒
function editReminder(reminderId) {
    const reminder = appData.reminders.find(r => r.id === reminderId);
    if (!reminder) return;
    
    showPrompt('请编辑提醒内容：', '编辑提醒', reminder.content, function(result) {
        if (result !== null && result.trim()) {
            reminder.content = result.trim();
            loadRemindersList();
            showAlert('提醒已更新！', '成功');
        }
    });
}

// 删除提醒
function deleteReminder(reminderId) {
    const reminder = appData.reminders.find(r => r.id === reminderId);
    if (!reminder) return;
    
    const confirmMessage = `确定要删除这个"${reminder.type}"提醒吗？\n\n内容：${reminder.content}`;
    
    showConfirm(confirmMessage, '确认删除', function(result) {
        if (result === true) {
            // 从数组中移除
            const index = appData.reminders.findIndex(r => r.id === reminderId);
            if (index !== -1) {
                appData.reminders.splice(index, 1);
            }
            
            // 刷新列表
            loadRemindersList();
            showAlert('提醒已删除！', '成功');
        }
    });
}

// 检查即将到来的提醒（页面加载时调用）
function checkUpcomingReminders() {
    const now = new Date();
    const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000); // 1小时后
    
    const upcomingReminders = appData.reminders.filter(reminder => {
        const reminderTime = new Date(reminder.time);
        return reminderTime >= now && reminderTime <= oneHourLater;
    });
    
    if (upcomingReminders.length > 0) {
        let message = '⚠️ 您有即将到来的提醒：\n\n';
        upcomingReminders.forEach((reminder, index) => {
            message += `${index + 1}. ${reminder.type}提醒\n`;
            message += `   内容：${reminder.content}\n`;
            message += `   时间：${formatDateTime(reminder.time)}\n\n`;
        });
        
        // 延迟显示，让页面先加载完成
        setTimeout(() => {
            showAlert(message, '即将到来的提醒');
        }, 1000);
    }
}
