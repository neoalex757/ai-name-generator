# AI智能起名网站

一个基于Next.js和Supabase的AI名字生成网站，使用现代化的UI设计和完整的用户认证系统。

## 功能特性

- 🚀 **AI名字生成**: 基于用户描述智能生成名字
- 🔐 **用户认证**: 完整的登录/注册系统
- 📱 **响应式设计**: 支持桌面端和移动端
- 🎨 **现代UI**: 使用Tailwind CSS和Radix UI组件
- 🌍 **多语言支持**: 支持中文、英文、日文等多种语言的名字
- ⚡ **快速部署**: 一键部署到Vercel

## 技术栈

- **前端框架**: Next.js 15
- **样式**: Tailwind CSS 4
- **身份验证**: Supabase Auth
- **数据库**: Supabase
- **部署**: Vercel
- **UI组件**: Radix UI + 自定义组件
- **图标**: Lucide React

## 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd ai-name-generator
```

### 2. 安装依赖

```bash
npm install
```

### 3. 设置环境变量

创建 `.env.local` 文件并添加以下配置：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 4. 设置Supabase

1. 访问 [Supabase](https://supabase.com) 并创建新项目
2. 在项目设置中获取URL和匿名密钥
3. 将密钥添加到环境变量文件中

### 5. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 部署到Vercel

### 1. 推送代码到GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. 在Vercel中部署

1. 访问 [Vercel](https://vercel.com)
2. 导入你的GitHub仓库
3. 添加环境变量：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. 点击部署

## 项目结构

```
ai-name-generator/
├── app/                    # Next.js App Router
│   ├── auth/              # 身份验证页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/             # React组件
│   ├── auth/              # 认证相关组件
│   ├── ui/                # UI基础组件
│   ├── navbar.tsx         # 导航栏
│   └── name-generator.tsx # 名字生成器
├── lib/                    # 工具函数和配置
│   ├── supabase.ts        # Supabase客户端
│   ├── supabase-server.ts # 服务端Supabase
│   └── utils.ts           # 工具函数
├── middleware.ts           # Next.js中间件
└── package.json            # 项目依赖
```

## 故障排除

### 依赖问题解决

如果遇到 `Module not found: Can't resolve 'ramda'` 等依赖问题：

1. **清理并重新安装依赖**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **使用兼容的Supabase配置**:
   - 项目已配置为使用 `@supabase/supabase-js` 而不是 `@supabase/ssr`
   - 避免了复杂的依赖关系

3. **检查Node.js版本**:
   - 确保使用Node.js 18+ 版本

### 构建错误

- 确保所有依赖已正确安装
- 检查环境变量是否正确设置
- 验证Supabase项目配置

### 运行时错误

- 检查浏览器控制台的错误信息
- 验证Supabase连接是否正常
- 确认中间件配置正确

## 自定义配置

### 修改主题颜色

在 `app/globals.css` 中修改CSS变量来自定义主题：

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* 主色调 */
  --secondary: 210 40% 96%;       /* 次要色调 */
  /* ... 其他颜色变量 */
}
```

### 添加新的名字类型

在 `components/name-generator.tsx` 中扩展名字生成逻辑：

```typescript
const generateNames = async () => {
  // 添加您的AI名字生成逻辑
  // 可以集成OpenAI API或其他AI服务
}
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 支持

如果您遇到任何问题或有建议，请：

1. 检查 [Issues](https://github.com/your-username/ai-name-generator/issues)
2. 创建新的 Issue
3. 联系项目维护者

---

**享受使用AI智能起名！** ✨
