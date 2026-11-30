export default function CasesFAQSection() {
  return (
    <section className={'section faq-section'} data-geo-page-faq={'true'}>
      <div className={'container faq-layout'}>
        <div className={'faq-heading'}>
          <div className={'section-title section-heading'}>
            <div>
              <h2>{'应用场景常见问题'}</h2>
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
              <strong>{'如何为已有软件增加 AI 功能？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\n\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\n\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。'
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
              <strong>{'扩展后如何管理权限、审计和费用？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr 提供凭据分层、权限审批、Token 用量事件和审计能力；appkey 只放服务端，短期 app_user 令牌按终端用户签发。\n\n会话历史存储加密、密钥管理、驻留地和访问控制由部署方负责；平台侧不存终端会话内容，只计量。\n\n模型与媒体用量按控制台目录和账单结算，实际可用模型以应用配置、权限和控制台目录为准。'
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
