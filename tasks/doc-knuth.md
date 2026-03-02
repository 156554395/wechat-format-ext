# Knuth - 文档任务

## P2 优先级（文档完善）

### 1. 架构文档
**文件：** `docs/ARCHITECTURE.md`

**内容结构：**
```markdown
# 微信公众号排版助手 - 架构设计

## 概述
一句话说明项目目标

## 组件架构
```
┌─────────────┐     chrome.runtime     ┌─────────────┐
│   Popup     │◄──────────────────────►│ Content     │
│  (Popup)    │   sendMessage/onMessage│  Script     │
└─────────────┘                        └──────┬──────┘
       │                                      │
       │ chrome.tabs                          │
       │ sendMessage                          │
       ▼                                      ▼
┌─────────────┐                       ┌─────────────┐
│   Tab       │                       │   Editor    │
│  (API)      │                       │  (DOM)      │
└─────────────┘                       └─────────────┘
```

## 数据流

### 应用模板流程
1. 用户点击 Popup 中的模板
2. Popup 向 Content Script 发送消息
3. Content Script 查询编辑器 DOM
4. 提取内容并包装模板
5. 更新编辑器并触发 input 事件

### 编辑器检测流程
1. Content Script 加载
2. 轮询查询编辑器元素
3. 找到后触发回调
4. 添加浮动按钮

## 技术栈
- Chrome Extension API (Manifest V3)
- JavaScript ES6+
- CSS3

## 扩展点
- 添加新模板
- 自定义样式编辑器
- 云端同步

## 性能考虑
- DOM 查询缓存
- 事件防抖节流
- 样式隔离
```

**验收标准：**
- 架构图清晰
- 数据流描述准确
- 扩展点明确

---

### 2. API 文档
**文件：** `docs/API.md`

**内容结构：**
```markdown
# API 文档

## Content Script API

### `waitForEditor(callback: Function): void`

等待公众号编辑器加载完成。

**参数：**
- `callback(editor: HTMLElement)` - 编辑器加载后的回调函数

**返回值：**
- `void`

**超时时间：** 10 秒

**示例：**
```javascript
waitForEditor((editor) => {
  console.log('编辑器已就绪', editor);
});
```

---

### `getEditor(): HTMLElement | null`

获取编辑器元素引用（带缓存）。

**返回值：**
- `HTMLElement` - 编辑器元素
- `null` - 编辑器不存在

**示例：**
```javascript
const editor = getEditor();
if (editor) {
  console.log(editor.innerHTML);
}
```

---

### `applyTemplate(templateId: string): void`

应用排版模板到编辑器。

**参数：**
- `templateId` - 模板 ID（simple/modern/elegant）

**错误处理：**
- 编辑器不存在时弹出 alert

**示例：**
```javascript
applyTemplate('simple');
```

---

### `wrapWithTemplate(content: string, templateId: string): string`

用模板包装 HTML 内容。

**参数：**
- `content` - 原始 HTML 内容
- `templateId` - 模板 ID

**返回值：**
- `string` - 包装后的 HTML

**示例：**
```javascript
const styled = wrapWithTemplate('<p>Hello</p>', 'simple');
```

## Popup API

### `showStatus(message: string, type: string): void`

显示状态提示。

**参数：**
- `message` - 提示文本
- `type` - 类型（info/success/error）

**自动隐藏时间：** 3 秒

## 模板系统

### 模板结构

每个模板包含：
- CSS 类名（.wx-format-{name}）
- HTML 包装结构
- 样式定义

### 扩展模板

参见 CONTRIBUTING.md
```

**验收标准：**
- 所有公开 API 有文档
- 参数和返回值明确
- 示例代码可运行

---

### 3. 代码注释
**文件：** `content-script.js`, `popup.js`

**要求：**
- JSDoc 风格注释
- 所有公开函数有注释
- 复杂逻辑有行内注释

**示例：**
```javascript
/**
 * 等待公众号编辑器加载完成
 *
 * @description 轮询查询编辑器元素，超时时间 10 秒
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
    throw new Error('未找到编辑器');
  }

  const content = editor.innerHTML;
  const styledContent = wrapWithTemplate(content, templateId);
  editor.innerHTML = styledContent;

  // 触发 input 事件，让公众号保存
  editor.dispatchEvent(new Event('input', { bubbles: true }));
}
```

**验收标准：**
- 所有函数有 JSDoc 注释
- 类型声明完整
- 示例代码正确

---

### 4. 开发者指南
**文件：** `docs/CONTRIBUTING.md`

**内容结构：**
```markdown
# 贡献指南

## 如何开始

### 安装依赖
\`\`\`bash
npm install
\`\`\`

### 开发模式
\`\`\`bash
# 加载扩展到 Chrome
# 打开 chrome://extensions/
# 开启开发者模式
# 点击"加载已解压的扩展程序"
\`\`\`

### 调试
参见 DEBUGGING.md

## 如何添加新模板

### 1. 定义 CSS 样式
在 `content-style.css` 中添加：

\`\`\`css
.wx-format-custom {
  font-family: -apple-system, sans-serif;
  line-height: 1.8;
  /* ... 更多样式 */
}
\`\`\`

### 2. 添加模板定义
在 `content-script.js` 的 `templates` 对象中添加：

\`\`\`javascript
const templates = {
  // ...
  'custom': \`
    <div class="wx-format-custom">
      \${content}
    </div>
  \`
};
\`\`\`

### 3. 添加 UI 选项
在 `popup.html` 中添加：

\`\`\`html
<div class="template-item" onclick="applyTemplate('custom')">
  <span class="template-icon">✨</span>
  <div class="template-name">自定义模板</div>
  <div class="template-desc">我的个性化样式</div>
</div>
\`\`\`

## 代码规范

### JavaScript
- 使用 ES6+ 语法
- 函数名用 camelCase
- 常量用 UPPER_SNAKE_CASE

### CSS
- 使用 BEM 命名
- 优先使用 class 选择器
- 避免内联样式

### 测试
- 单元测试覆盖率 > 80%
- 关键功能必须有测试
- 遵循 TDD 原则

## 提交代码

### Commit Message 格式
\`\`\`
<type>(<scope>): <subject>

<body>

<footer>
\`\`\`

**Type:**
- feat: 新功能
- fix: 修复 bug
- docs: 文档
- test: 测试
- refactor: 重构
- style: 样式调整

**示例：**
\`\`\`
feat(template): 添加自定义模板支持

- 实现 CSS 样式定义
- 添加模板包装逻辑
- 更新 Popup UI

Closes #123
\`\`\`

## 测试

\`\`\`bash
# 运行所有测试
npm test

# 运行单元测试
npm run test:unit

# 运行 E2E 测试
npm run test:e2e

# 查看覆盖率
npm run test:coverage
\`\`\`

## 发布流程

1. 更新版本号（manifest.json）
2. 更新 CHANGELOG.md
3. 提交代码
4. 打包扩展
5. 上传到 Chrome Web Store
```

**验收标准：**
- 新手可以按文档完成开发
- 示例代码可运行
- 规范清晰明确

---

### 5. 调试指南
**文件：** `docs/DEBUGGING.md`

**内容：**
```markdown
# 调试指南

## Content Script 调试

### 方法一：Chrome DevTools
1. 打开微信公众号编辑页面
2. 按 F12 打开开发者工具
3. 在 Console 中查看日志
4. 在 Sources 面板设置断点

### 方法二：断点调试
\`\`\`javascript
// 在代码中添加断点
debugger;
\`\`\`

## Popup 调试

### 右键检查
1. 右键点击插件图标
2. 选择"检查弹出内容"
3. 使用 Chrome DevTools 调试

## 常见问题

### 编辑器检测失败
**症状：** 控制台显示"未找到编辑器"

**调试步骤：**
1. 检查是否在公众号页面
2. 查看编辑器选择器是否匹配
3. 等待页面完全加载

### 样式不生效
**症状：** 应用模板后样式没有变化

**调试步骤：**
1. 检查 CSS 是否正确注入
2. 查看是否有样式冲突
3. 验证 class 名称是否正确

### 消息通信失败
**症状：** Popup 点击无反应

**调试步骤：**
1. 查看 Console 错误
2. 验证消息发送和接收
3. 检查 tab ID 是否正确
```

---

### 6. 版本历史
**文件：** `CHANGELOG.md`

**格式：**
```markdown
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- 3 种排版模板（简约/现代/优雅）
- 浮动快捷按钮
- 即时预览功能

### Fixed
- 编辑器检测超时问题
- 样式冲突问题

## [1.0.0] - 2026-03-01

### Added
- 初始版本发布
- MVP 功能完成
```

---

## 提交要求

- 每个文档文件单独 commit
- Commit message 格式：`docs: 添加架构文档`
- 文档通过拼写检查
- 示例代码可运行

---

**目标：** 文档完整度 100%，新手可按文档完成开发
