export default function ProductsServicesSection() {
  return (
    <section className={'section'} data-slot-section={'pages.products.process'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'服务推进与交付流程'}</h2>
            <p>
              {
                '从沟通业务目标、确认接入方式，到配置模型与权限、集成会话和终端，再进行测试、发布和运行观察，按项目逐步推进交付。'
              }
            </p>
          </div>
        </div>
        <div className={'slot-info-grid slot-process'}>
          <article className={'slot-info-card'}>
            <b className={'slot-step-number'}>{'01'}</b>
            <h3 data-slot-path={'pages.products.process.0.title'}>{'梳理需求，选择接入形态'}</h3>
            <p data-slot-path={'pages.products.process.0.text'}>
              {
                'Tansr 面向不同终端与工作流提供多种产品形态：开发者终端和自动化工作流可使用 @tansr/cli，自有 Node.js 或 Electron 产品可嵌入 @tansr/sdk，移动端薄客户端可通过开发者自己的 @tansr/serve 会话服务接入。选择前应先确认产品运行位置和交互方式，并明确界面、业务数据、登录和业务授权由应用方自行负责。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <b className={'slot-step-number'}>{'02'}</b>
            <h3 data-slot-path={'pages.products.process.1.title'}>{'完成接线与能力配置'}</h3>
            <p data-slot-path={'pages.products.process.1.text'}>
              {
                '根据所选形态准备运行环境并完成接线。Node SDK 要求 Node.js ≥ 22.19，采用 ESM only，TypeScript target 需 ≥ ES2022；Electron 如适用需 ≥ 39，且 SDK 运行在主进程。可按需通过 defineTool 接入业务函数、createMcpHost 连接 MCP 服务、defineSkill 或技能目录装载领域知识。模型可从平台按应用配置下发的目录获取，BYOK 托管档可使用本地 settings.json 中声明的模型别名。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <b className={'slot-step-number'}>{'03'}</b>
            <h3 data-slot-path={'pages.products.process.2.title'}>{'验证发布并持续治理'}</h3>
            <p data-slot-path={'pages.products.process.2.text'}>
              {
                '发布前在测试环境验证会话、工具调用、事件流、断点重连、存储恢复和权限审批，确认模型用量与 Token 事件符合预期。安全上应把应用 appkey 只放在服务端，向终端仅下发短期 app_user 令牌和 expiresAt。上线后通过控制台核对套餐并发、用量记录、余额和占位情况，并按实际业务持续调整权限与成本边界。'
              }
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
