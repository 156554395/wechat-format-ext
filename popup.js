// 微信公众号排版助手 - Popup Script

// 显示状态信息
function showStatus(message, type = 'info') {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;

  // 3秒后隐藏
  setTimeout(() => {
    statusEl.textContent = '';
    statusEl.className = 'status';
  }, 3000);
}

// 应用模板
async function applyTemplate(templateId) {
  try {
    // 检查是否在公众号页面
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.url.includes('mp.weixin.qq.com')) {
      showStatus('❌ 请先打开微信公众号编辑页面', 'error');
      return;
    }

    // 发送消息到 content script
    const response = await chrome.tabs.sendMessage(tab.id, {
      action: 'applyTemplate',
      templateId: templateId
    });

    if (response && response.success) {
      showStatus('✅ 排版应用成功！', 'success');
    } else {
      showStatus('❌ 排版应用失败', 'error');
    }

  } catch (error) {
    console.error('应用模板失败:', error);
    showStatus('❌ 请刷新页面后重试', 'error');
  }
}

// 快捷键支持
document.addEventListener('keydown', (e) => {
  if (e.shiftKey) {
    const templates = document.querySelectorAll('.template-item');
    templates.forEach(item => {
      item.style.display = 'block';
    });
  }
});

// 页面加载完成
document.addEventListener('DOMContentLoaded', () => {
  console.log('[排版助手] Popup 已加载');

  // 检查是否在公众号页面
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab.url.includes('mp.weixin.qq.com')) {
      showStatus('⚠️ 请在公众号编辑页面使用', 'error');
    }
  });
});

// 监听来自 background 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openPopup') {
    // Popup 已经打开，不需要额外操作
    sendResponse({ success: true });
  }
});
