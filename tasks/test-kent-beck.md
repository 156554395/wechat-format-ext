# Kent Beck - 测试任务

## P1 优先级（必须建立）

### 1. 搭建测试框架
**目标：** 建立完整的测试基础设施

**任务：**
1. 安装测试依赖
   ```bash
   npm install --save-dev jest jest-environment-jsdom puppeteer @testing-library/dom
   ```

2. 配置 Jest
   - 创建 `jest.config.js`
   - 配置测试环境（jsdom for unit, puppeteer for e2e）
   - 添加测试脚本到 `package.json`

3. 创建测试目录结构
   ```
   tests/
   ├── unit/          # 单元测试
   ├── integration/   # 集成测试
   └── e2e/          # E2E 测试
   ```

**验收标准：**
- `npm test` 可以运行所有测试
- 测试覆盖率报告可用
- CI/CD 集成就绪

---

### 2. 单元测试 - 工具函数
**文件：** `tests/unit/wrapWithTemplate.test.js`

**测试函数：**
- `wrapWithTemplate(content, templateId)`

**测试用例：**
```javascript
describe('wrapWithTemplate', () => {
  test('包装简约模板', () => {
    // ...
  });

  test('包装现代模板', () => {
    // ...
  });

  test('包装优雅模板', () => {
    // ...
  });

  test('未知模板返回原内容', () => {
    // ...
  });

  test('空内容处理', () => {
    // ...
  });

  test('HTML 注入防护', () => {
    // ...
  });
});
```

**验收标准：**
- 覆盖率 > 90%
- 所有边界情况测试通过

---

### 3. 单元测试 - 编辑器检测
**文件：** `tests/unit/getEditor.test.js`

**测试函数：**
- `waitForEditor(callback)`
- `getEditor()`

**测试用例：**
```javascript
describe('编辑器检测', () => {
  test('找到 #ueditor_0', () => { /* ... */ });
  test('找到 .edui-editor', () => { /* ... */ });
  test('找到 [contenteditable]', () => { /* ... */ });
  test('编辑器不存在时超时', () => { /* ... */ });
  test('缓存机制正确', () => { /* ... */ });
  test('缓存失效后重新查询', () => { /* ... */ });
});
```

---

### 4. E2E 测试 - 完整流程
**文件：** `tests/e2e/template-application.spec.js`

**测试场景：**
```javascript
describe('排版助手 E2E', () => {
  test('应用简约模板到编辑器', async () => {
    // 1. 加载扩展
    // 2. 打开公众号编辑器
    // 3. 输入测试内容
    // 4. 触发模板应用
    // 5. 验证样式正确
  });

  test('应用现代模板到编辑器', async () => { /* ... */ });
  test('应用优雅模板到编辑器', async () => { /* ... */ });

  test('非公众号页面显示错误', async () => {
    // 打开其他页面
    // 验证错误提示显示
  });

  test('多次应用不会嵌套 div', async () => {
    // 应用模板 -> 检查 div 层数
    // 再次应用 -> 检查 div 层数不变
  });
});
```

---

### 5. TDD 实践 - Red-Green-Refactor

**任务：** 用 TDD 方式实现新功能

**示例：撤销功能**

```javascript
// 1️⃣ RED - 先写失败的测试
test('支持撤销上一次排版', () => {
  // 应用模板
  applyTemplate('simple');
  // 撤销
  undoTemplate();
  // 验证回到原状态
  expect(editor.innerHTML).toBe(originalContent);
});

// 2️⃣ GREEN - 实现功能让测试通过
function undoTemplate() {
  // ...
}

// 3️⃣ REFACTOR - 重构优化
// 提取状态管理逻辑
```

**验收标准：**
- 先写测试，后写实现
- 每个测试都通过
- 代码可读性良好

---

## P2 优先级（补充测试）

### 6. 集成测试 - 消息通信
**文件：** `tests/integration/message-communication.test.js`

**测试：**
- Popup 发送消息到 Content Script
- Content Script 接收并响应
- 错误消息处理
- 超时处理

---

### 7. 性能测试
**文件：** `tests/performance/editor-detection.test.js`

**测试：**
```javascript
test('编辑器检测在 1 秒内完成', () => {
  const start = performance.now();
  // ...
  expect(duration).toBeLessThan(1000);
});

test('应用模板在 100ms 内完成', () => {
  // ...
});
```

---

## 文档任务

### 8. 编写测试指南
**文件：** `docs/TESTING.md`

**内容：**
- 如何运行测试
- 如何编写新测试
- 测试覆盖率目标
- CI/CD 集成说明

---

## 提交要求

- 每个 test 文件单独 commit
- Commit message 格式：`test: 添加 wrapWithTemplate 单元测试`
- 测试覆盖率报告：`npm run test:coverage`
- CI/CD 通过（如果有）

---

**目标：** 测试覆盖率 > 80%，核心功能覆盖率 100%
