# 🚀 年华的个人主页

一个现代化、响应式的个人主页网站，专为AI技术爱好者和开发者设计。

## 🎯 项目特点

- **⚡ 基于 Next.js** - 快速的React框架，支持服务器端渲染
- **🎨 现代化设计** - Tailwind CSS + Framer Motion 实现流畅动画
- **📱 完全响应式** - 完美适配各种设备尺寸
- **🌙 深色模式支持** - 自动跟随系统主题切换
- **🎯 单页应用** - 平滑滚动导航，优秀用户体验
- **⚡ 性能优化** - 代码分割、懒加载、缓存优化

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
在 [http://localhost:3000](http://localhost:3000) 查看

### 生产构建
```bash
npm run build
```

## 📂 项目结构

```
├── components/          # 可复用组件
│   ├── Navigation.tsx   # 响应式导航栏
│   ├── Hero.tsx         # 英雄区域
│   ├── Skills.tsx       # 技能展示
│   ├── Projects.tsx     # 项目展示
│   ├── Achievement.tsx  # 成就展示
│   ├── Contact.tsx      # 联系表单
│   └── Footer.tsx       # 页脚
├── app/                 # Next.js 应用目录
│   ├── layout.tsx       # 全局布局
│   ├── page.tsx         # 主页
│   └── globals.css      # 全局样式
└── public/              # 静态资源
```

## 🎨 技术栈

- **框架**: Next.js 16.1.6
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **动画**: Framer Motion
- **图标**: Lucide React, Heroicons
- **通知**: Sonner

## 📱 移动优化

- ✅ 100% 响应式设计
- ✅ 触摸友好交互
- ✅ 手势支持
- ✅ 移动端导航优化
- ✅ 文本可读性优化

## 📄 个人信息配置

你可以轻松修改个人信息，编辑对应的组件文件：

- **基本信息**: `components/Hero.tsx`
- **技能配置**: `components/Skills.tsx`
- **项目展示**: `components/Projects.tsx`
- **联系信息**: `components/Contact.tsx`

## 🌟 添加头像

将你的头像图片放在 `public/` 目录下，然后在 `Hero.tsx` 中更新图片路径。

## 🔧 自定义配置

### 主题颜色
修改 `tailwind.config.js` 中的颜色配置

### 动画效果
调整 `components/` 中的动画参数

### 页面内容
编辑相应的组件文件

## 📈 性能优化

- ✅ 代码分割和懒加载
- ✅ 图片优化
- ✅ 字体优化
- ✅ 缓存策略
- ✅ 资源预加载

## 🌐 部署

支持多种部署方式：

- **Vercel**: 一次点击部署
- **Netlify**: 静态站点部署
- **GitHub Pages**: 免费静态托管

### 部署到 Vercel

1. Fork 这个仓库
2. 登录 [Vercel](https://vercel.com)
3. 导入你的 Fork
4. 点击部署

## 📚 其他功能

- **SEO 优化**: 完整的元标签配置
- **可访问性**: 支持键盘导航和屏幕阅读器
- **PWA 支持**: 可以配置为渐进式 Web 应用
- **多语言**: 可以轻松添加国际化支持

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🎉 致谢

- [Next.js](https://nextjs.org/) - 优秀的 React 框架
- [Tailwind CSS](https://tailwindcss.com/) - 现代化的 CSS 框架
- [Framer Motion](https://www.framer.com/motion/) - 强大的动画库
- [Lucide Icons](https://lucide.dev/) - 精美的图标库

---

💡 **提示**: 这是一个演示项目，你可以根据需要进行任何修改！

如果你有任何问题，欢迎通过项目中的联系方式与我联系。🚀
