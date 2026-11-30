# 技术文件构建与交付

单一页面源为 project/site-project.json，保存页面类型、发布状态、索引决策、内容版本、日期来源与快照引用。src/pages/、public/route-manifest.json、路由及结构化数据从同一模型导出。正式域名配置在 content/discovery.json。

构建：npm ci && npm run build。构建在 SSR 预渲染后自动运行 generate:discovery 和 validate:discovery。单独重建：npm run generate:discovery && npm run validate:discovery；先保证 dist 是当前源码的构建结果。

正式发布前必须执行 npm run validate:discovery -- --require-origin，并执行 npm run quality:ci。无正式域名的本地预览不代表上线验收通过。

生产发布是推送即部署：`master` 或 `main` 推送后 GitHub Actions 构建 `dist/`，rsync 到资料站主机 `/srv/tansr-aisite/releases/<sha>/`，再原子切换 `current`。对外地址是 `https://ai.tansr.com/`。主机 nginx 配置在 tansr-deploy 的 `docs-host/conf.d/ai.conf`，证书是已购通配 `*.tansr.com`。80 端口跳转到 HTTPS。`deploy/nginx.conf` 只保留给无证书的静态参考。

公开输出：/robots.txt、/sitemap.xml（域名已确认时）、/sitemap.html、/llms.txt、/404.html 以及每条实际页面路由。超过单文件限制时拆成 /sitemap-pages-001.xml 等，并生成 /sitemap-index.xml；百度分别提交直接列网页的子文件，支持索引的平台可提交索引。robots 指向直接子文件。

robots 保留抓取分组和空 Disallow，构建时删除所有非空 Disallow 并刷新 Sitemap。私有资源使用鉴权。平台验证文件使用平台真实值加入 public/，后续构建保留；私有 API token 和密钥不得进入 public/ 或浏览器源码。

静态交付执行 npm run package:deploy。release/site-<站点ID>-static.zip 解压后直接是公开根目录，运维部署无需Node。SHA256、逐文件验收摘要、nginx.conf、deployment.md及资料缺项记录位于release/，在公开根外保存。重新解压ZIP后核对SHA256，再用目标Nginx验证。页面URL采用目录尾斜杠，已知页面的无尾斜杠地址和index.html别名301到同一路径，/404及/404/返回404。

默认沿用 llms.txt 导览；Markdown 正文、llms-full.txt、Feed、IndexNow 和媒体/多语言扩展仅在存在实际需求及真实数据时接入，不生成空文件或虚假日期。关于、联系及产品详情沿用已有真实页面，不捏造业务资料。JSON-LD 内嵌在相关页面中。

将 dist/ 内容部署为站点公开根。生产根目录由资料站主机 nginx 直接读取，不把 Nginx 配置、content/、project/、scripts/、handoff/ 及源码放进公开根。页面和技术文件随每次推送替换；CDN 若另行接入，发布时刷新。

上线后逐个匿名 GET 核心页面及技术文件，核实 200、正文、Content-Type；随机不存在地址必须 404。HTML 地图 /sitemap.html 可按实际布局加入页脚。平台提交使用真实账户，保存实际响应与覆盖范围。文件生成、上线、平台接收、抓取、索引、AI 引用分别记录。
