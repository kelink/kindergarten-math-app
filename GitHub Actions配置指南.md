# 🚀 GitHub Actions CI/CD 配置指南

## 📋 已创建的工作流

### 1. 🔨 Build and Deploy (`.github/workflows/build-and-deploy.yml`)
**功能**：
- 自动构建项目
- 多Node.js版本测试 (18.x, 20.x)
- 自动部署到GitHub Pages
- 构建产物上传

**触发条件**：
- 推送到master分支
- 创建Pull Request到master

### 2. 🔍 Quality Check (`.github/workflows/quality-check.yml`)
**功能**：
- TypeScript类型检查
- ESLint代码规范检查
- Prettier格式化检查
- 打包大小分析
- PWA功能验证
- 安全审计
- PR预览部署

**触发条件**：
- 推送到master/develop分支
- Pull Request

### 3. 🌐 Vercel Deploy (`.github/workflows/vercel-deploy.yml`)
**功能**：
- 自动部署到Vercel
- 生产环境和预览环境
- 自动评论PR预览链接
- 部署状态报告

**触发条件**：
- 推送到master分支
- Pull Request

## 🔧 配置步骤

### 步骤1：启用GitHub Pages
1. 进入GitHub仓库 → Settings
2. 找到 "Pages" 选项
3. Source选择 "GitHub Actions"
4. 保存设置

### 步骤2：配置Vercel (可选)
如果需要Vercel部署，需要设置Secrets：

1. **获取Vercel信息**：
   ```bash
   npm install -g vercel
   vercel login
   vercel link
   ```

2. **添加GitHub Secrets**：
   进入仓库 → Settings → Secrets and variables → Actions
   
   添加以下Secrets：
   - `VERCEL_TOKEN`: Vercel API Token
   - `VERCEL_ORG_ID`: Vercel组织ID
   - `VERCEL_PROJECT_ID`: Vercel项目ID

3. **获取Vercel Token**：
   - 访问 [Vercel Dashboard](https://vercel.com/dashboard)
   - Settings → Tokens → Create Token
   - 复制token到GitHub Secrets

### 步骤3：测试工作流
1. **推送代码测试**：
   ```bash
   git add .github/workflows/
   git commit -m "Add GitHub Actions workflows"
   git push origin master
   ```

2. **查看运行状态**：
   - 进入仓库 → Actions 标签
   - 查看工作流运行状态

## 📊 工作流功能详解

### 自动构建流程
```mermaid
graph LR
    A[代码推送] --> B[触发工作流]
    B --> C[检出代码]
    C --> D[安装Node.js]
    D --> E[安装依赖]
    E --> F[运行测试]
    F --> G[构建项目]
    G --> H[上传构建产物]
    H --> I[部署到平台]
```

### 质量检查功能
- ✅ **TypeScript类型检查**：确保类型安全
- ✅ **ESLint检查**：代码规范和最佳实践
- ✅ **Prettier检查**：代码格式统一
- ✅ **PWA验证**：确保PWA功能正常
- ✅ **安全审计**：检查依赖包安全漏洞
- ✅ **打包分析**：监控构建产物大小

### 部署选项
1. **GitHub Pages**（免费）
   - 自动部署到：`https://用户名.github.io/仓库名/`
   - 适合静态网站
   - 无需额外配置

2. **Vercel**（推荐）
   - 更快的全球CDN
   - 自定义域名支持
   - 边缘函数支持
   - 更好的PWA支持

## 🔍 监控和日志

### 查看构建状态
1. **Actions标签页**：查看所有工作流运行
2. **构建摘要**：查看详细的构建报告
3. **错误日志**：排查构建失败原因
4. **构建产物**：下载和分析构建文件

### 常见问题排查

#### 构建失败
```bash
# 本地测试构建
npm run build

# 检查类型错误
npx tsc --noEmit

# 检查代码规范
npx eslint src --ext .ts,.tsx
```

#### 部署失败
1. 检查Secrets配置
2. 验证仓库权限
3. 查看部署日志

#### PWA验证失败
```bash
# 本地验证PWA
npm install -g pwabuilder-cli
pwabuilder-cli validate dist/
```

## 🎯 最佳实践

### 1. 分支策略
- `master`: 生产环境分支
- `develop`: 开发环境分支
- `feature/*`: 功能分支
- `hotfix/*`: 热修复分支

### 2. 提交规范
```bash
# 好的提交信息
git commit -m "feat: add new math game module"
git commit -m "fix: resolve PWA manifest issue"
git commit -m "docs: update deployment guide"
```

### 3. 性能优化
- 监控构建大小
- 优化图片资源
- 启用代码分割
- 配置缓存策略

## 🚀 部署完成后

### 访问方式
1. **GitHub Pages**：`https://kelink.github.io/kindergarten-math-app/`
2. **Vercel**：自定义域名或 `.vercel.app`

### PWA安装
1. 在手机浏览器打开网站
2. 浏览器会提示"添加到主屏幕"
3. 点击安装，即可像APP一样使用

### 监控性能
- Google PageSpeed Insights
- Chrome DevTools Lighthouse
- Vercel Analytics（如果使用Vercel）

---

配置完成后，每次推送代码都会自动触发构建和部署！🎉
