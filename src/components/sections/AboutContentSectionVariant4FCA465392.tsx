export default function AboutContentSectionVariant4FCA465392() {
  return (
    <section className={'section'} data-slot-section={'pages.about.scope'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'业务方向'}</h2>
            <p>
              {
                'Tansr 围绕 CLI、SDK、会话服务、移动端与端侧接入等产品形态协同运作，共同连接模型、工具和业务环境，形成从开发指引到运行时执行与权限审计的完整链路。'
              }
            </p>
          </div>
        </div>
        <div className={'card-grid service-grid'}>
          <article className={'service-card'}>
            <div className={'card-visual product-photo'}>
              <img
                src={
                  '/generated-assets/79ff8b9a1496a6755e7c8fddade53dad13882390815436c0de35f0006ea15d59.webp'
                }
                alt={'产品与开发者工具'}
              />
            </div>
            <h3 data-slot-path={'pages.about.scope.0.title'}>{'产品与开发者工具'}</h3>
            <p data-slot-path={'pages.about.scope.0.text'}>
              {
                '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务和运行环境，提供 Node SDK、CLI、Skill、会话服务及多端 SDK 等开发形态。Tansr 保持模型厂商中立，支持 Anthropic 与 OpenAI 双协议，让开发者基于统一智能体内核构建自己的应用，并自行保留业务数据、界面、登录和业务授权。'
              }
            </p>
          </article>
          <article className={'service-card'}>
            <div className={'card-visual product-photo'}>
              <img
                src={
                  '/generated-assets/ad3fcc6e2253923d1dcebe380b6792c0a2a7c8ad715c996d2d059250f2562d12.webp'
                }
                alt={'服务与商务合作'}
              />
            </div>
            <h3 data-slot-path={'pages.about.scope.1.title'}>{'服务与商务合作'}</h3>
            <p data-slot-path={'pages.about.scope.1.text'}>
              {
                '公司围绕模型采购、Token 销售、SDK 集成与部署服务、商务洽谈和融资合作提供对接入口，合作邮箱为 contact@tansr.com。同时通过反馈页面受理 SDK 与 CLI 集成、多端示例、模型和工具调用、会话与权限、平台功能及改进建议，建议提交产品版本、操作系统、复现步骤、预期结果、实际表现和错误码。'
              }
            </p>
          </article>
          <article className={'service-card'}>
            <div className={'card-visual product-photo'}>
              <img
                src={
                  '/generated-assets/611f73885a406794ff1f69aaf18de23f655decd417aac14d6cf7afe34fc11c03.webp'
                }
                alt={'部署与数据边界'}
              />
            </div>
            <h3 data-slot-path={'pages.about.scope.2.title'}>{'部署与数据边界'}</h3>
            <p data-slot-path={'pages.about.scope.2.text'}>
              {
                'Tansr 区分平台服务与开发者自有体系：移动端和薄客户端仅连接开发者部署的会话服务，应用密钥只保留在服务端；命令行会话数据默认落在本机存储目录，平台侧不存终端会话内容，只计量。完全本地模式可整体停用与 Tansr 平台网关的连接，模型、MCP、搜索与媒体端点由用户配置。'
              }
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
