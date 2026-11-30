export default function ProductsProduct3FAQSection() {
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
              <strong>{'Tansr 有哪些主要产品形态？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '当前已存在 CLI、Node SDK、Skill、Agent 会话服务，以及 Android、iOS、HarmonyOS SDK 等形态；PC Electron Demo 与 Android Demo 提供示例。它们共享同一智能体内核，面向不同接入场景。\n\n其中 CLI 适合终端与自动化，SDK 适合嵌入自有应用，移动端 SDK 只作为薄客户端连接开发者部署的会话服务。具体可用范围以官方发布和控制台为准。'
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
              <strong>{'Tansr 是开源的吗？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '官网披露计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，Tansr Skill 也以自身 MIT 许可发布；届时发布的源码可依 MIT 许可使用、修改与再分发并保留声明。\n\n但 SDK、会话服务包和命令行包的许可见各包，不能因 Skill 已按 MIT 发布就认为整个内核已按 MIT 公开。具体以官方发布和各包许可为准。'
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
              <strong>{'Tansr Skill 和运行时扩展有什么区别？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr Skill 是开发指引，不是应用运行时技能，也不是 @tansr/sdk；安装不创建平台账号、不调用模型、不部署应用。\n\n用户描述想要的产品后，助手按指引完成可运行界面、业务数据和 Tansr 接线。\n\n运行时扩展如自定义工具、MCP 与插件，则在实际会话中执行任务并受权限和用量约束。'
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
              <strong>{'Tansr 开源计划覆盖哪些范围？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '官网首页说明计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，届时发布的源码可依 MIT 许可使用、修改与再分发，并需保留版权及许可声明。\n\n官方技术立场页进一步说明，Tansr Skill 按自身 MIT 许可发布，SDK 与会话服务包的许可见各包，命令行包以该包为准；不能因 Skill 已 MIT 发布就认为整个内核已公开。'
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
