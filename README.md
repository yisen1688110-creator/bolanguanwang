# GQ Investment 官网

一个现代化的投资公司展示网站，采用 React + TypeScript + Tailwind CSS 构建，配备完整的后台管理系统。

## 📁 项目结构

```
gq-site/
  ├── index.html
  ├── package.json
  ├── vite.config.ts
  ├── tsconfig.json
  ├── postcss.config.cjs
  ├── tailwind.config.cjs
  └── src/
      ├── main.tsx
      ├── App.tsx
      ├── styles.css
      ├── assets/
      │   ├── gq.jpg        ← 默认 GQ 图片（可选）
      │   ├── gpw.jpg       ← 默认 GPW 图片（可选）
      │   └── rybinski.mp4  ← 默认视频（可选）
      ├── pages/
      │   └── Admin.tsx     ← 后台管理页面
      └── components/
          ├── Container.tsx
          ├── Navbar.tsx
          ├── Hero.tsx
          ├── ImageTextSection.tsx
          ├── VideoSection.tsx
          └── Footer.tsx
```

## 🚀 快速开始

### 1. 安装依赖

```bash
cd gq-site
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

项目将在 http://localhost:5173 启动

### 3. 访问后台管理

在浏览器中访问：http://localhost:5173/admin

**默认密码：** `gqadmin2026`

## 🎯 功能特性

### 前台展示
- ✨ 现代化暗色主题设计
- 📱 完全响应式布局
- 🎨 精美的渐变和阴影效果
- 🔗 平滑的锚点导航
- 🎬 视频播放支持
- 🖼️ 图片懒加载
- 📄 三大内容板块：
  - GQ 国际化建设介绍
  - GPW 合作与协同说明
  - Krzysztof Rybiński 教授观点视频

### 后台管理系统
- 🔐 密码保护
- 📤 图片上传（GQ、GPW 两张图片）
- 🎥 视频上传（教授观点视频）
- 👁️ 实时预览
- 🗑️ 删除/更换功能
- 💾 本地存储（localStorage）
- 📏 文件大小限制
  - 图片：建议不超过 5MB
  - 视频：不超过 100MB

## 📝 使用说明

### 上传媒体文件

1. 访问 http://localhost:5173/admin
2. 输入密码：`gqadmin2026`
3. 点击对应板块的上传按钮
4. 选择图片或视频文件
5. 上传成功后会自动显示预览
6. 前台页面会自动使用最新上传的文件

### 文件要求

**图片（GQ、GPW）：**
- 格式：JPG、PNG
- 建议尺寸：1200x800 像素
- 文件大小：不超过 5MB
- 用途：展示公司业务和合作信息

**视频（教授观点）：**
- 格式：MP4、WebM
- 建议尺寸：1920x1080
- 文件大小：不超过 100MB
- 用途：展示专家观点和研究内容

### 修改密码

打开 `src/pages/Admin.tsx` 文件，找到第 28 行：

```typescript
if (password === "gqadmin2026") {
```

将 `"gqadmin2026"` 改为你想要的密码。

### 数据存储

- 上传的文件使用 base64 格式存储在浏览器的 localStorage 中
- 数据在用户的浏览器本地保存，不会上传到服务器
- 清除浏览器缓存会删除已上传的文件
- 如需长期保存，建议配合后端 API 使用

## 🛠️ 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **PostCSS** - CSS 处理
- **localStorage** - 本地存储

## 📦 构建生产版本

```bash
npm run build
```

构建完成后，生产文件将在 `dist/` 目录中。

## 🔧 进阶配置

### 部署到生产环境

1. 构建项目：`npm run build`
2. 将 `dist` 目录部署到服务器
3. 配置服务器支持 SPA 路由（将所有路由指向 index.html）

### 集成后端 API

如果需要将文件上传到服务器而不是本地存储：

1. 创建后端 API 接口（例如：`POST /api/upload`）
2. 修改 `src/pages/Admin.tsx` 中的 `handleFileUpload` 函数
3. 使用 `FormData` 发送文件到服务器
4. 修改 `src/App.tsx` 从 API 加载图片和视频

示例代码：

```typescript
const handleFileUpload = async (file: File, type: string) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
  
  const data = await response.json();
  // 处理响应...
};
```

## 🔒 安全建议

- ✅ 修改默认密码
- ✅ 在生产环境使用更安全的认证方式（JWT、OAuth 等）
- ✅ 添加文件类型和大小验证
- ✅ 配置 HTTPS
- ✅ 添加 CORS 保护
- ✅ 使用后端存储替代 localStorage

## 📞 支持

如有问题，请联系技术支持。

## 📄 许可

© 2026 GQ Investment. All rights reserved.
