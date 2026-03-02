// 微信公众号排版助手 - Content Script
// 注入到公众号编辑器中

// ==================== 编辑器缓存系统 ====================

let editorCache = null;
const EDITOR_SELECTORS = [
  '#ueditor_0',
  '.edui-editor',
  '[contenteditable="true"]'
];

/**
 * 获取编辑器元素（带缓存）
 *
 * @description 查询编辑器 DOM，缓存结果以提高性能
 *              缓存失效时自动重新查询
 *
 * @returns {HTMLElement | null} 编辑器元素，不存在时返回 null
 *
 * @example
 * const editor = getEditor();
 * if (editor) {
 *   console.log(editor.innerHTML);
 * }
 */
function getEditor() {
  // 检查缓存是否有效
  if (editorCache && document.body.contains(editorCache)) {
    return editorCache;
  }

  // 重新查询编辑器
  editorCache = null;
  for (const selector of EDITOR_SELECTORS) {
    editorCache = document.querySelector(selector);
    if (editorCache) break;
  }

  return editorCache;
}

/**
 * 清空编辑器缓存
 *
 * @description 手动清空缓存，用于编辑器被替换或重新加载的场景
 *
 * @returns {void}
 */
function clearEditorCache() {
  editorCache = null;
}

// ==================== 编辑器检测 ====================

/**
 * 等待编辑器加载完成
 *
 * @description 轮询查询编辑器元素，找到后触发回调
 *              超时时间 10 秒
 *
 * @param {function(HTMLElement): void} callback - 编辑器加载后的回调函数
 * @returns {void}
 *
 * @example
 * waitForEditor((editor) => {
 *   console.log('编辑器已就绪', editor);
 * });
 */
function waitForEditor(callback) {
  const checkInterval = setInterval(() => {
    const editor = getEditor();

    if (editor) {
      clearInterval(checkInterval);
      callback(editor);
    }
  }, 500);

  // 10秒后超时
  setTimeout(() => clearInterval(checkInterval), 10000);
}

// ==================== 内容操作 ====================

/**
 * 提取当前编辑器内容
 *
 * @description 获取编辑器的 innerHTML 内容
 *
 * @returns {string | null} 编辑器内容，编辑器不存在时返回 null
 *
 * @example
 * const content = getEditorContent();
 * if (content) {
 *   console.log(content);
 * }
 */
function getEditorContent() {
  const editor = getEditor();

  if (!editor) {
    alert('未找到编辑器，请确保在公众号编辑页面');
    return null;
  }

  return editor.innerHTML;
}

/**
 * 应用排版模板到编辑器
 *
 * @description 提取编辑器内容，用模板包装，更新编辑器
 *
 * @param {string} templateId - 模板 ID（simple/modern/elegant）
 * @throws {Error} 当编辑器不存在时抛出错误
 *
 * @example
 * applyTemplate('simple');
 */
function applyTemplate(templateId) {
  const editor = getEditor();

  if (!editor) {
    alert('未找到编辑器，请确保在公众号编辑页面');
    return;
  }

  // 获取当前内容
  const content = editor.innerHTML;

  // 应用样式包装
  const styledContent = wrapWithTemplate(content, templateId);

  // 更新编辑器
  editor.innerHTML = styledContent;

  // 触发 input 事件，让公众号保存
  editor.dispatchEvent(new Event('input', { bubbles: true }));

  console.log(`[排版助手] 已应用模板: ${templateId}`);
}

/**
 * 用模板包装内容
 *
 * @description 根据模板 ID，将内容包装在对应的 HTML 结构中
 *
 * @param {string} content - 原始 HTML 内容
 * @param {string} templateId - 模板 ID
 * @returns {string} 包装后的 HTML 内容
 *
 * @example
 * const styled = wrapWithTemplate('<p>Hello</p>', 'simple');
 */
function wrapWithTemplate(content, templateId) {
  const templates = {
    'simple': `
      <div class="wx-format-simple">
        ${content}
      </div>
    `,
    'modern': `
      <div class="wx-format-modern">
        <div class="wx-format-content">
          ${content}
        </div>
      </div>
    `,
    'elegant': `
      <div class="wx-format-elegant">
        <div class="wx-format-border-left"></div>
        <div class="wx-format-content">
          ${content}
        </div>
      </div>
    `
  };

  return templates[templateId] || content;
}

// ==================== 消息通信 ====================

/**
 * 监听来自 popup 的消息
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'applyTemplate') {
    applyTemplate(request.templateId);
    sendResponse({ success: true });
  } else if (request.action === 'getEditorContent') {
    const content = getEditorContent();
    sendResponse({ content });
  }
});

// ==================== 初始化 ====================

/**
 * 清理资源
 *
 * @description 移除浮动按钮，清理监听器
 *
 * @returns {void}
 */
function cleanup() {
  const button = document.getElementById('wx-format-float-btn');
  if (button) {
    button.remove();
  }
  console.log('[排版助手] 已清理资源');
}

/**
 * 页面初始化
 *
 * @description 注入脚本后初始化，等待编辑器并添加浮动按钮
 *
 * @returns {void}
 */
function init() {
  console.log('[排版助手] 已注入到公众号编辑器');

  // 注册清理函数
  window.addEventListener('unload', cleanup);

  // 等待编辑器加载
  waitForEditor((editor) => {
    console.log('[排版助手] 编辑器已就绪');

    // 添加浮动按钮
    addFloatingButton();
  });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ==================== 浮动按钮 ====================

/**
 * 添加浮动快捷按钮
 *
 * @description 在页面右侧添加固定定位的按钮，用于快速访问排版功能
 *
 * @returns {void}
 */
function addFloatingButton() {
  const button = document.createElement('div');
  button.id = 'wx-format-float-btn';
  button.className = 'wx-format-float-btn';
  button.innerHTML = '📝';
  button.title = '点击选择排版模板';

  // 点击事件（引导用户点击插件图标）
  button.addEventListener('click', () => {
    console.log('[排版助手] 浮动按钮被点击');
    // 显示提示信息
    const tooltip = document.createElement('div');
    tooltip.textContent = '请点击浏览器右上角的插件图标选择模板';
    tooltip.style.cssText = `
      position: fixed;
      top: 110px;
      right: 80px;
      background: #333;
      color: white;
      padding: 10px 15px;
      border-radius: 4px;
      font-size: 14px;
      z-index: 10000;
      animation: fadeIn 0.3s ease-out;
    `;
    document.body.appendChild(tooltip);

    // 2秒后自动消失
    setTimeout(() => {
      tooltip.style.opacity = '0';
      tooltip.style.transition = 'opacity 0.3s';
      setTimeout(() => tooltip.remove(), 300);
    }, 2000);
  });

  document.body.appendChild(button);
  console.log('[排版助手] 浮动按钮已添加');
}
