# OrbitLogic - 轴承轨迹教学演示

## 项目简介

OrbitLogic 是一个交互式轴承轨迹可视化工具，用于演示正进动和反进动的叠加效果。该工具基于分解合成理论，能够直观展示转子动力学中轴承轨道的形成原理。通过调整正进动和反进动的幅值，用户可以观察到不同的轨道形态变化。

## 项目特点

- 实时交互式可视化界面
- 可调节的正进动与反进动参数
- 动态展示轴承轨迹的合成过程
- 教育性质的说明面板

## 环境要求

- Node.js (版本 18.0 或更高)
- npm 或 yarn 包管理器

## 安装步骤

1. 克隆项目到本地：
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. 安装项目依赖：
   ```bash
   npm install
   ```
   或者如果你使用 yarn：
   ```bash
   yarn install
   ```

## 运行项目

### 开发模式
```bash
npm run dev
```
这将启动开发服务器，默认在 `http://localhost:5173` 访问。

### 构建生产版本
```bash
npm run build
```
这将在 `dist` 目录下生成生产版本文件。

### 预览生产构建
```bash
npm run preview
```
这将启动一个本地服务器来预览构建后的项目。

## 项目结构

```
├── public/                 # 静态资源
├── src/                    # 源代码目录
│   ├── components/         # React 组件
│   ├── types.ts           # TypeScript 类型定义
│   ├── App.tsx            # 主应用组件
│   └── index.tsx          # 入口文件
├── package.json           # 项目配置和依赖
├── vite.config.ts         # Vite 构建配置
└── README.md              # 项目说明文档
```

## 依赖说明

> **注意**: 项目中的 `node_modules` 文件夹不应上传到 GitHub，因为它会占用大量空间，而且每个用户都可以通过运行 `npm install` 来安装所有必要的依赖项。通常 `package.json` 和 `package-lock.json` 足以确保依赖项的一致性。

项目使用以下主要依赖：
- React 19.2.0 - 前端 UI 框架
- Vite 6.2.0 - 构建工具
- TypeScript - 类型检查
- Tailwind CSS - 样式框架
- Lucide React - 图标库

## 使用方法

1. 启动开发服务器：`npm run dev`
2. 在浏览器中访问应用
3. 在控制面板中调整正进动和反进动的幅值参数
4. 观察轴承轨迹的实时变化
5. 使用理论面板了解相关概念

## 技术细节

本项目基于 React 和 TypeScript 构建，使用 Vite 作为构建工具。界面采用 Tailwind CSS 进行样式设计，确保响应式布局和美观的用户界面。

## 许可证

此项目仅供教育用途。

## 贡献

欢迎提交问题报告和拉取请求来改进此项目。