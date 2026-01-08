# 学习英雄 - AI问答引导式学习平台

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0.2-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-4.4.5-purple" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind-3.3.3-cyan" alt="Tailwind">
</p>

## 🎯 项目简介

**学习英雄**是一款基于AI的问答引导式学习微信小程序，通过游戏化的闯关答题模式，让用户更轻松愉快地掌握知识。用户可以自主设置学习主题，AI将围绕主题生成有趣的知识问答卡片，通过闯关答题的形式引导用户学习。

### ✨ 核心特色

- 🎮 **游戏化学习** - 闯关答题模式，提升学习趣味性
- 🤖 **AI智能生成** - 基于用户主题自动生成问答内容
- 📱 **移动端优先** - 专为微信小程序优化的响应式设计
- 📊 **学习分析** - 详细的学习记录和成绩统计
- 🎨 **精美UI** - 活力橙色主题，流畅的动画效果

## 🚀 快速开始

### 环境要求

- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

### 开发模式

```bash
# 启动开发服务器
npm run dev

# 项目将在 http://localhost:5173 运行
```

### 构建生产版本

```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 代码检查

```bash
# 运行 ESLint 检查
npm run lint
```

## 📁 项目结构

```
study-hero/
├── src/
│   ├── components/          # 可复用UI组件
│   │   └── ui/
│   │       ├── Button.tsx   # 按钮组件
│   │       ├── Card.tsx     # 卡片组件
│   │       └── ProgressBar.tsx # 进度条组件
│   ├── pages/              # 页面组件
│   │   ├── HomePage.tsx    # 首页
│   │   ├── TopicSetPage.tsx # 主题设置页
│   │   ├── QuizPage.tsx    # 问答闯关页
│   │   ├── ResultPage.tsx  # 成绩展示页
│   │   ├── RecordPage.tsx  # 学习记录页
│   │   └── ProfilePage.tsx # 个人中心页
│   ├── store/              # 状态管理
│   │   └── useStore.ts     # Zustand 状态管理
│   ├── types/              # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx             # 应用根组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── public/                 # 静态资源
├── dist/                   # 构建输出目录
└── 配置文件
```

## 🎨 页面功能

### 1. 首页 (`/`)
- 学习统计概览
- 快速开始学习
- 热门主题推荐
- 用户成就展示

### 2. 主题设置页 (`/topic-set`)
- 自定义学习主题
- 难度级别选择
- 题目数量设置
- AI生成配置

### 3. 问答闯关页 (`/quiz`)
- 卡片式题目展示
- 30秒倒计时答题
- 实时答题反馈
- AI解析展示

### 4. 成绩展示页 (`/result`)
- 答题得分统计
- 详细答题分析
- 错题回顾功能
- 学习建议

### 5. 学习记录页 (`/record`)
- 历史学习记录
- 成绩趋势分析
- 学习时长统计
- 进步情况展示

### 6. 个人中心页 (`/profile`)
- 用户信息管理
- 成就徽章展示
- 应用设置
- 反馈与帮助

## 🛠️ 技术栈

### 前端框架
- **React 18** - 现代化前端框架
- **TypeScript** - 类型安全的JavaScript
- **Vite** - 快速构建工具

### 样式与UI
- **Tailwind CSS** - 实用优先的CSS框架
- **Lucide React** - 精美图标库

### 状态管理
- **Zustand** - 轻量级状态管理

### 路由管理
- **React Router** - 客户端路由

### 开发工具
- **ESLint** - 代码质量检查
- **TypeScript** - 类型检查

## 🎮 核心功能实现

### 答题流程
1. **选题** → 用户选择学习主题和难度
2. **答题** → 30秒内完成每道题目
3. **判题** → 实时显示正确/错误
4. **解析** → AI提供详细解析
5. **下一题** → 自动进入下一关卡

### 状态管理
使用Zustand实现全局状态管理：
- 用户状态：用户信息和偏好设置
- 问答状态：当前题目、进度、得分
- 学习记录：历史成绩和统计信息

### 响应式设计
- 移动端优先的设计理念
- 适配不同屏幕尺寸
- 触摸友好的交互设计

## 🎨 设计规范

### 色彩方案
- **主色调**：活力橙 (#FF6B35)
- **辅助色**：深蓝 (#1E3A8A)
- **背景色**：渐变背景
- **文字色**：深灰 (#374151)

### 交互设计
- 卡片式布局设计
- 流畅的动画过渡
- 实时反馈机制
- 游戏化元素融入

## 🔧 开发指南

### 添加新页面
1. 在 `src/pages/` 目录下创建新组件
2. 在 `src/App.tsx` 中添加路由配置
3. 更新类型定义（如需要）

### 自定义组件
所有可复用UI组件位于 `src/components/ui/` 目录，支持：
- 多种样式变体
- 尺寸配置
- 事件处理
- 响应式适配

### 状态管理
使用Zustand进行状态管理，示例：
```typescript
import { create } from 'zustand'

interface QuizState {
  currentQuestion: number
  score: number
  setScore: (score: number) => void
}

export const useQuizStore = create<QuizState>((set) => ({
  currentQuestion: 0,
  score: 0,
  setScore: (score) => set({ score })
}))
```

## 🚀 部署说明

### 开发环境
- 运行 `npm run dev` 启动开发服务器
- 访问 http://localhost:5173

### 生产构建
- 运行 `npm run build` 生成生产版本
- 输出文件位于 `dist/` 目录

### 微信小程序部署
项目采用React技术栈，可通过以下方式适配微信小程序：
1. 使用Taro框架进行跨端适配
2. 或使用微信小程序原生开发重构

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进项目！

### 开发流程
1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](https://github.com/your-repo/issues)
- 发送邮件至：developer@example.com

---

<p align="center">
  Made with ❤️ for better learning experience
</p>