# 部署指南

## 部署到Vercel

### 1. 准备Supabase项目

1. 访问 [Supabase](https://supabase.com) 并创建新项目
2. 在项目设置中获取以下信息：
   - Project URL
   - Anon public key

### 2. 在Vercel中部署

1. 将代码推送到GitHub仓库
2. 访问 [Vercel](https://vercel.com) 并登录
3. 点击 "New Project"
4. 导入你的GitHub仓库
5. 在环境变量中添加：
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
6. 点击 "Deploy"

### 3. 配置域名（可选）

在Vercel项目设置中可以配置自定义域名。

## 本地开发

### 1. 克隆项目
```bash
git clone <your-repo-url>
cd ai-name-generator
```

### 2. 安装依赖
```bash
npm install
```

### 3. 创建环境变量文件
创建 `.env.local` 文件：
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 运行开发服务器
```bash
npm run dev
```

## 故障排除

### 构建错误
- 确保所有依赖已正确安装
- 检查环境变量是否正确设置
- 验证Supabase项目配置

### 运行时错误
- 检查浏览器控制台的错误信息
- 验证Supabase连接是否正常
- 确认中间件配置正确

## 性能优化

- 启用Vercel的Edge Functions
- 使用Supabase的缓存功能
- 优化图片和静态资源

## 监控和维护

- 使用Vercel Analytics监控性能
- 设置Supabase监控和告警
- 定期更新依赖包
