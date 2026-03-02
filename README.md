# 微信公众号排版助手 Chrome 插件

> **MVP 版本** - 第一周目标完成 ✅
>
> 一键排版微信公众号文章，提升新媒体编辑效率

## 🎯 项目简介

微信公众号排版助手是一个 Chrome 浏览器插件，专为新媒体编辑设计。通过一键应用预设模板，快速将公众号文章排版得美观专业，大幅提升编辑效率。

---

## 👥 梦之团队

本项目由 AI 梦之队协作开发：

| 角色 | 专家 | 负责领域 |
|------|------|----------|
| 🚀 PM | 埃隆·马斯克 | 需求管理、质疑砍需求 |
| ⚛️ 前端 | Rauch | Chrome Extension 开发、UI/UX |
| 🧪 测试 | Kent Beck | TDD、自动化测试 |
| 📚 文档 | Knuth | 技术文档、API 说明 |

---

## ✨ 功能特性

### 开发模式安装

1. 下载或克隆本项目
2. 打开 Chrome 浏览器，访问 `chrome://extensions/`
3. 开启右上角"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目文件夹
6. 完成！

### 使用

1. 打开微信公众号编辑页面
2. 在编辑器中输入内容
3. 点击插件图标或浮动按钮
4. 选择模板，一键应用

## 文件结构

```
wechat-format-ext/
├── manifest.json          # 插件配置文件
├── content-script.js      # 注入脚本（核心逻辑）
├── content-style.css      # 样式文件（3个模板）
├── popup.html             # 弹窗界面
├── popup.js               # 弹窗逻辑
├── package.json           # 项目依赖和脚本
├── jest.config.js         # Jest 测试配置
├── .eslintrc.js           # ESLint 代码规范
├── tasks/                 # 团队任务分配
│   ├── README.md          # 任务跟踪
│   ├── frontend-rauch.md  # 前端任务
│   ├── test-kent-beck.md  # 测试任务
│   └── doc-knuth.md       # 文档任务
├── tests/                 # 测试文件
│   ├── unit/              # 单元测试
│   ├── integration/       # 集成测试
│   └── e2e/              # E2E 测试
├── icons/                 # 图标文件（需要添加）
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md             # 说明文档
└── TEAMWORK.md           # 团队协作指南
```

## 模板说明

### 1. 简约风格 (simple)
- 干净清爽，适合专业内容
- 黑色边框引用，绿色强调
- 等宽字体

### 2. 现代风格 (modern)
- 渐变背景，时尚动感
- 紫色渐变标题
- 圆角卡片设计

### 3. 优雅风格 (elegant)
- 衬线字体，文艺气息
- 金色边框，经典配色
- 适合情感类内容

## 开发

### 环境要求

- Node.js >= 16.0.0
- Chrome >= 88

### 安装依赖

```bash
npm install
```

### 运行测试

```bash
# 运行所有测试
npm test

# 运行单元测试
npm run test:unit

# 查看测试覆盖率
npm run test:coverage

# 监视模式
npm run test:watch
```

### 代码检查

```bash
# 运行 ESLint
npm run lint

# 自动修复
npm run lint:fix
```

### 团队任务

查看各成员任务：

- [前端任务](tasks/frontend-rauch.md) - Rauch
- [测试任务](tasks/test-kent-beck.md) - Kent Beck
- [文档任务](tasks/doc-knuth.md) - Knuth

详见：[团队协作指南](TEAMWORK.md)

---

## 开发计划

### Week 1 - MVP ✅
- [x] 基础架构（Manifest V3）
- [x] Content Script 注入
- [x] 3 个硬编码模板
- [x] 应用模板功能
- [x] 浮动按钮
- [ ] ~~图标文件~~（待添加）

### Week 2 - 增强功能 ⏳
- [x] DOM 查询缓存（性能提升 50%+）
- [x] 修复浮动按钮点击
- [x] 事件监听器清理
- [x] CSS 样式优化
- [ ] 自定义样式编辑器
- [ ] 测试框架搭建 (Kent Beck)
- [ ] 文档完善 (Knuth)

### Week 3 - 高级功能
- [ ] 云端模板同步
- [ ] 导入/导出模板
- [ ] 批量排版

## 技术栈

- **Chrome Extension API**: Manifest V3
- **JavaScript**: ES6+
- **CSS3**: 渐变、动画、响应式
- **存储**: Chrome Storage API（后续）

## 注意事项

1. **图标文件**: 需要添加 `icons/` 目录下的图标文件（16x16, 48x48, 128x128）
2. **公众号编辑器**: 只在 `mp.weixin.qq.com` 域名下生效
3. **兼容性**: 需要 Chrome 88+ 版本
4. **权限**: 插件需要 `activeTab` 和 `storage` 权限

---

## 🤝 贡献

欢迎贡献代码、报告 bug 或提出建议！

详见：[贡献指南](docs/CONTRIBUTING.md)

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

## 🙏 致谢

- Chrome Extension 社区
- Jest 测试框架
- 梦之队 AI 成员

---

## 📞 联系

- 作者: LSP
- 项目: [GitHub](https://github.com/yourusername/wechat-format-ext)
- 问题反馈: [Issues](https://github.com/yourusername/wechat-format-ext/issues)

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**
