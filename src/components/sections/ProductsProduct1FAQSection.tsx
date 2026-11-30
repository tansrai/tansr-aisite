export default function ProductsProduct1FAQSection() {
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
              <strong>{'Tansr 支持哪些 AI 模型？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\n\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。'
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
              <strong>{'Node SDK 如何获取可用模型？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Node SDK 的令牌档从平台按应用配置下发的模型目录与能力位获取模型。\n\nBYOK 托管档可使用本地 settings.json 中声明的模型别名。\n\n应用自行负责界面、业务数据与登录，实际模型选择仍受应用能力和运行时权限约束。'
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
              <strong>{'BYOK 托管档如何使用本地模型？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'BYOK 托管档可使用本地 settings.json 中声明的模型别名，接入用户自有模型。\n\n本地直连与 BYOK 不属于平台代付模型用量，实际可用模型以应用配置、权限和控制台目录为准。\n\n模型供应商地址由用户配置，MCP、搜索与媒体端点也由用户决定。'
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
              <strong>{'SDK 套餐费和模型调用费有什么区别？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\n\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。'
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
              <strong>{'如何用 Node SDK 接入自定义工具？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '通过 defineTool 把业务函数接入 Tansr 内核，工具执行结果会以事件流返回。\n\n应用仍须自行负责登录、业务数据、业务授权和终端用户收费；平台只执行被授权的调用。\n\n接入前应确认应用能力位和运行时权限，工具执行结果只返回给授权会话。'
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
              <strong>{'如何连接 MCP 服务？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '可使用 createMcpHost 把外部 MCP 服务接入会话，具体端点与工具由开发者在运行环境配置。\n\n完全本地模式下，MCP、搜索与媒体端点也由用户决定；无人值守部署建议使用网络出口白名单并配合最小权限。\n\n连接后仍受应用能力、权限审批和会话服务配置约束，平台密钥不应下发终端。'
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
