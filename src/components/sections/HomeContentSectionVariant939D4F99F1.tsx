export default function HomeContentSectionVariant939D4F99F1() {
  return (
    <section className={'section'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'典型应用场景'}</h2>
            <p>
              {
                '以下为企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等典型应用场景示例，用于展示 Tansr 接入方式与参考价值，不代表具名客户合作或实测成效。'
              }
            </p>
          </div>
        </div>
        <div className={'case-grid'}>
          <article
            className={'case-card'}
            data-geo-card-href={'/cases/application-scenario/'}
            role={'link'}
            tabIndex={0}
          >
            <div className={'case-visual'}>
              <img
                src={
                  '/generated-assets/4dd0d790fd80776d282efc99eedd0217eb49c9358e4a91cacf444f467ce21d57.webp'
                }
                alt={'Tansr 应用场景示例示意图：智能体连接模型、数据、工具与业务运行环境'}
                data-geo-universal-cover={'true'}
                data-geo-media-slot={'case-cover'}
                data-geo-knowledge-kind={'case'}
                data-geo-knowledge-name={
                  'Tansr 应用场景示例示意图：智能体连接模型、数据、工具与业务运行环境'
                }
                data-geo-knowledge-field={'image'}
              />
            </div>
            <div className={'case-body'}>
              <span className={'tag'}>{'应用场景示例'}</span>
              <span
                className={'service-card-tag'}
                data-slot-path={'cases.application-scenario.card.industry'}
              >
                {'软件开发 / 人工智能与智能体开发工具'}
              </span>
              <span
                className={'service-card-tag'}
                data-slot-path={'cases.application-scenario.card.customer_type'}
              >
                {'开发者、企业信息化团队与产品集成方'}
              </span>
              <h3>{'Tansr 应用场景示例'}</h3>
              <p>
                {
                  '基于 Tansr 已发布产品能力，展示企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等可设计场景；相关内容为应用场景示例，不构成具名客户合作或实测成效证明。'
                }
              </p>
              <a className={'card-link'} href={'/cases/application-scenario/'}>
                {'查看应用场景示例'}
              </a>
            </div>
          </article>
        </div>
        <div className={'section-more'}>
          <a className={'button ghost'} href={'/cases/'}>
            {'查看全部场景'}
          </a>
        </div>
      </div>
    </section>
  );
}
