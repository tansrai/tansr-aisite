export default function ProductsProduct5FAQSection() {
  return (
    <section className={'section faq-section'} data-geo-page-faq={'true'}>
      <div className={'container faq-layout'}>
        <div className={'faq-heading'}>
          <div className={'section-title section-heading'}>
            <div>
              <h2>{'常见问题'}</h2>
            </div>
          </div>
          <div className={'faq-visual'} aria-hidden={'true'} data-geo-media-slot={'faq'}>
            <span
              className={'template-faq-fallback'}
              data-geo-placeholder={'component-faq'}
              role={'img'}
              aria-label={'常见问题与联系支持'}
            />
          </div>
        </div>
        <div className={'accordion faq-list'}>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 支持哪些操作系统和终端平台？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '命令行 npm 包支持 Windows、macOS、Linux；SEA 单文件版目前提供 Linux x64 与 arm64。Node SDK 支持 Node.js 与 Electron 主进程，移动客户端覆盖 Android、iOS 和 HarmonyOS。\n\nPC Electron Demo 适用于 macOS、Windows、Ubuntu。下一步可根据目标平台选择 CLI、SDK 或对应客户端 SDK。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'如何选择适合的接入方式？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\n\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'实际可用的模型以什么为准？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '实际可用模型以应用配置、权限和控制台目录为准，不因文档示例而自动生效。\n\n知识库和文档示例中的模型、平台或行业只证明一种接法，不代表全部适配。\n\n如采用本地直连或 BYOK，还需结合本地 settings.json 声明的模型与运行配置确认。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'如何保护客户端 AI 密钥？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '平台采用凭据分层。appid 与 appkey 只保存在开发者服务端，不下发终端，也不写入日志、错误响应或版本库。\n\n服务端在验证自有登录态后，为稳定的 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。\n\n平台还支持按用户吊销令牌、停用应用及轮换应用密钥。移动端 SDK 不缓存凭据，视图状态仅保存在内存。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'移动端是否直接连接 Tansr 平台？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\n\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 的会话和终端数据保存在哪里？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存储终端会话内容，只进行计量。\n\n会话服务的历史记录落在部署方配置的 store，其加密、密钥管理、驻留地和访问控制由部署方负责；移动端 SDK 不缓存凭据，视图状态保存在内存。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'移动端 SDK 如何接入服务并保护凭据？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\n\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。'
              }
            </p>
          </details>
        </div>
        <a className={'more-link'} href={'/faq/'}>
          {'查看全部常见问题'}
        </a>
      </div>
    </section>
  );
}
