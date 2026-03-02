# Rauch - 前端优化任务

## P0 优先级（必须修复）

### 1. DOM 查询缓存
**文件：** `content-script.js`

**问题：**
- `waitForEditor()`、`getEditorContent()`、`applyTemplate()` 都在重复查询 DOM
- 每次调用 `querySelector()` 都会遍历整个 DOM 树

**任务：**
1. 实现 `getEditor()` 缓存函数
2. 替换所有重复的 `querySelector` 调用
3. 缓存失效检测（编辑器被移除时清理）

**验收标准：**
- 编辑器引用只查询一次
- 缓存机制正确失效
- 性能提升 > 50%

---

### 2. 修复浮动按钮点击无效
**文件：** `content-script.js`

**问题：**
- `chrome.runtime.sendMessage({ action: 'openPopup' })` 不会生效
- Chrome 不允许从 content script 打开 popup

**任务：**
1. 移除无效的 `openPopup` 消息
2. 替换方案：点击时显示提示，引导用户点击插件图标
3. 或实现 Badge 提示（推荐）

**验收标准：**
- 点击浮动按钮有明确反馈
- 不会报错

---

## P1 优先级（应该修复）

### 3. 事件监听器清理
**文件：** `content-script.js`

**问题：**
- 添加了 `addEventListener` 但从未清理
- 页面多次加载会累积监听器

**任务：**
1. 实现 `cleanup()` 函数
2. 在 `window.unload` 时清理
3. 记录所有添加的监听器

**验收标准：**
- 无内存泄漏
- 页面刷新后无残留监听器

---

### 4. CSS 样式优化
**文件：** `content-script.js`, `content-style.css`

**问题：**
- 浮动按钮使用内联样式 `style.cssText`
- 不利于维护和扩展

**任务：**
1. 将内联样式移到 `content-style.css`
2. 使用 class 名 `.wx-format-float-btn`
3. 添加 hover/active 状态

**验收标准：**
- 无内联样式
- CSS 结构清晰

---

## P2 优先级（优化）

### 5. 防抖节流
**文件：** `content-script.js`

**任务：**
1. 实现通用的 `debounce()` 函数
2. 对编辑器 `input` 事件加防抖
3. 对滚动等频繁事件加节流

---

### 6. UI/UX 改进
**文件：** `popup.html`, `content-style.css`

**任务：**
1. 浮动按钮位置优化（垂直居中）
2. Popup 进入动画
3. Loading 状态显示

---

## 提交要求

- 每个任务单独 commit
- Commit message 格式：`feat: 实现编辑器缓存` 或 `fix: 修复浮动按钮点击`
- 更新 README.md 中的性能指标

---

**目标：** 代码质量达到生产级别，性能提升 50%+
