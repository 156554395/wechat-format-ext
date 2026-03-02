# 团队协作指南

## 工作流程

### 1. 任务分配

- 每个成员有自己的任务文件
- 按 P0 → P1 → P2 优先级完成
- 每个任务单独 commit

### 2. 代码审查

- Rauch 审查前端代码
- Kent Beck 审查测试代码
- Knuth 审查文档质量

### 3. 集成顺序

1. **前端优化** (Rauch)
   - 先完成 P0 任务
   - 测试验证功能正常

2. **测试框架** (Kent Beck)
   - 搭建测试环境
   - 编写单元测试

3. **文档完善** (Knuth)
   - 前端和测试稳定后
   - 补充完整文档

---

## 分支策略

```
main (生产分支)
├── feature/frontend-optimization (Rauch)
├── feature/testing-framework (Kent Beck)
└── feature/documentation (Knuth)
```

### 提交规范

**格式：**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type:**
- `feat` - 新功能
- `fix` - 修复 bug
- `docs` - 文档
- `test` - 测试
- `refactor` - 重构
- `style` - 样式调整

**示例：**
```
feat(frontend): 实现编辑器缓存机制

- 添加 getEditor() 缓存函数
- 替换所有重复的 DOM 查询
- 添加缓存失效检测

Closes #1
```

---

## 代码规范

### JavaScript

**命名：**
- 函数：camelCase
- 常量：UPPER_SNAKE_CASE
- 类：PascalCase

**代码风格：**
- 使用 ES6+ 语法
- 函数参数 < 4 个
- 避免嵌套 > 3 层

**注释：**
- 所有公开函数有 JSDoc
- 复杂逻辑有行内注释

### CSS

**命名：**
- BEM 风格：.block__element--modifier

**示例：**
```css
.wx-format-simple
.wx-format-simple__paragraph
.wx-format-simple__paragraph--highlight
```

---

## 测试规范

### 单元测试

- 覆盖率目标：> 80%
- 关键功能：100%
- 测试文件：`tests/unit/{module}.test.js`

### E2E 测试

- 完整用户流程
- 边界情况
- 错误处理
- 测试文件：`tests/e2e/{scenario}.spec.js`

---

## 文档规范

### API 文档

- 参数类型
- 返回值类型
- 错误情况
- 示例代码

### README

- 项目简介
- 安装步骤
- 使用说明
- 常见问题

---

## 沟通

### 每日站会

**每个成员回答：**
1. 昨天完成了什么？
2. 今天计划做什么？
3. 有什么阻塞？

### 阻塞处理

- 遇到问题立即在团队中同步
- 阻塞时间 > 2h：升级处理

---

## 质量标准

### 代码质量

- ESLint 无警告
- 测试全部通过
- 代码审查通过

### 文档质量

- 无拼写错误
- 示例代码可运行
- 新手可按文档操作

### 性能标准

- 编辑器检测 < 1s
- 应用模板 < 100ms
- 内存占用 < 5MB

---

## 发布检查清单

- [ ] 所有 P0 任务完成
- [ ] 测试覆盖率达标
- [ ] 文档完整
- [ ] 代码审查通过
- [ ] 本地测试通过
- [ ] 版本号更新
- [ ] CHANGELOG 更新

---

**团队原则：**
- 代码质量 > 速度
- 测试先行 > 补测试
- 文档清晰 > 猜代码
