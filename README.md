# 杭州云联慧算科技有限公司-Tansr智能体开发与接入

本工程由标准 React 源码生成器创建。页面、布局、内容和 SEO 均以 TypeScript 组件维护；抓取到的可执行脚本不会进入业务源码。

## 本地运行

```bash
npm ci
npm run dev
```

复制 `.env.example` 为 `.env` 后可设置 `VITE_PUBLIC_API_BASE_URL`。生产环境只允许 HTTPS；留空时访客接口使用同源 `/api`，部署层必须提供反向代理。生成工程不会固化非本地 HTTP API，避免 HTTPS 页面出现 mixed content。

## 推送即部署

`master` 或 `main` 推送到 GitHub 后，`.github/workflows/deploy.yml` 执行 `npm test` 和 `npm run build`，再把 `dist/` 发布到资料站主机（`120.26.186.214`，与 `docs.tansr.com` 同一台 nginx）。站点是 `https://ai.tansr.com/`。上传键只能写入 `/srv/tansr-aisite/releases/<sha>/`，切换键只做 `switch <sha>`。

仓级 secrets：`AISITE_DEPLOY_KEY`、`AISITE_SWITCH_KEY`、`AISITE_HOST`（`aisitedeploy@120.26.186.214`）。未配置时工作流只构建，不把 push 标红。主机站点、证书和受限键在 `tansr-deploy` 的 `docs-host/`。

## 本地静态与构建检查

```bash
npm run quality
```

`npm run quality` 会依次执行格式、TypeScript strict、ESLint、组件测试、客户端构建、SSR 预渲染和所有路由静态校验；它不会启动真实浏览器，也不代表受信任 CI 已完成证明。

## 浏览器水合检查

首次执行先安装浏览器。受信任 CI 的完整命令会在上述检查之后验证所有路由水合、路由专属页头页脚及 SEO head 唯一性：

```bash
npx playwright install chromium
npm run quality:ci
```

API 返回的 required build command 是 `npm run quality:ci`。本地运行该命令只生成验证结果；是否构成发布证明仍由部署系统的受信任 CI 与制品签名策略决定。

## 目录

- `src/pages`：每条正式路由对应的语义页面组件。
- `src/components/sections`：页面业务区块组件。
- `src/components/layout`：全站复用的页头、页脚与布局。
- `src/components/runtime`：类型安全的访客客服与访问统计组件。
- `src/config/site-runtime.ts`：站点 ID 和公开 API 地址等运行配置。
- `project/site-project.json`：版本化页面模型，便于追踪生成来源。
- `public/route-manifest.json`：预渲染和深层路由验证清单。
- `content/discovery.json`：正式域名及技术文件配置。
- `scripts/generate-discovery.mjs`、`scripts/validate-discovery.mjs`：从最终 HTML 同步生成和校验抓取入口；npm run build 自动执行。
- `handoff/`：GEO 检查范围、缺失信息、部署说明与构建记录。正式发布前运行 npm run validate:discovery -- --require-origin。
