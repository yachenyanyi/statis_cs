# Precise Click Test (Cloudflare Workers Version)

这是一个精准点击测试小游戏，已经配置为可以部署到 Cloudflare Workers。

## 部署方法 (Deployment)

### 方法一：使用 Wrangler CLI (推荐)

1. 安装依赖：
   ```bash
   npm install
   ```

2. 登录 Cloudflare (如果尚未登录)：
   ```bash
   npx wrangler login
   ```

3. 部署项目：
   ```bash
   npm run deploy
   ```

### 方法二：Git 集成

如果你将此代码库推送到 GitHub/GitLab，可以在 Cloudflare Dashboard 中创建一个新的 Worker 项目，并连接到此仓库。Cloudflare 会自动检测 `wrangler.toml` 并进行部署。

## 项目结构

- `src/index.js`: Worker 入口文件，负责服务 HTML 内容。
- `src/index.html`: 游戏的前端 HTML/CSS/JS 代码。
- `wrangler.toml`: Cloudflare Workers 配置文件。
