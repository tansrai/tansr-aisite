export default function ProductsAdvantagesSection() {
  return (
    <section className={'section'} data-slot-section={'pages.products.capabilities'}>
      <div className={'container'}>
        <div className={'detail-panel'}>
          <div>
            <div className={'section-title section-heading'}>
              <div>
                <h2>{'从内核到终端的核心能力'}</h2>
                <p>{'围绕模型、工具、会话、终端与服务，形成可组合的智能体基础设施。'}</p>
              </div>
            </div>
            <p data-slot-path={'pages.products.capabilities.text'}>
              {
                '围绕需求梳理、数据与权限边界、产品接入、实施部署和运行观察五个环节，云联慧算通过 Tansr 连接模型、数据、工具、业务和运行环境，保留开发者自有业务数据与授权，以 Skill 提供开发指引，由 SDK 与会话服务承接任务执行、工具调用、会话、上下文、权限和用量，形成可运行的智能体产品。'
              }
            </p>
          </div>
          <div className={'ability-list'}>
            <div>
              <b>{'01'}</b>
              <span>{'模型接入与多协议支持'}</span>
            </div>
            <div>
              <b>{'02'}</b>
              <span>{'会话引擎与事件流'}</span>
            </div>
            <div>
              <b>{'03'}</b>
              <span>{'自定义工具与 MCP'}</span>
            </div>
            <div>
              <b>{'04'}</b>
              <span>{'全端 SDK 与示例'}</span>
            </div>
            <div>
              <b>{'05'}</b>
              <span>{'计费与用量追踪'}</span>
            </div>
            <div>
              <b>{'06'}</b>
              <span>{'安全与权限分层'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
