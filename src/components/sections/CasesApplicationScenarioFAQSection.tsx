export default function CasesApplicationScenarioFAQSection() {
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
              <strong>{'Tansr 是什么？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\n\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。'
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
              <strong>{'Tansr 支持哪些扩展构件？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr 支持自定义工具、MCP、Agent Skills，以及命令、技能、生命周期钩子、子代理和插件等扩展构件。\n\nNode SDK 可用 defineTool 接入业务函数，用 createMcpHost 连接 MCP 服务，也可用 defineSkill 或技能目录装载领域知识。\n\n这些扩展构件执行时仍受应用能力和运行时权限约束，不能绕过终端用户的业务授权与平台控制。'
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
