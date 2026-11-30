export default function CasesHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'cases'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'智能体应用场景'}
          </p>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'行业应用场景示例'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '围绕企业知识查询、个人文件助手、客服工单和已有软件 AI 扩展等方向，展示从业务问题、接入思路到实施条件与边界，帮助读者评估 Tansr 的可行接入方式，内容均为应用场景示例。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'企业知识查询'}>
              {'企业知识查询'}
            </span>
            <span data-geo-hero-tag={'true'} title={'个人文件助手'}>
              {'个人文件助手'}
            </span>
            <span data-geo-hero-tag={'true'} title={'客服工单'}>
              {'客服工单'}
            </span>
            <span data-geo-hero-tag={'true'} title={'已有软件 AI 扩展'}>
              {'已有软件 AI 扩展'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'评估相似场景'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看产品服务'}
            </a>
          </div>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'menu-cases'}
            role={'img'}
            aria-label={'Tansr 智能体行业应用场景示意图'}
          />
        </div>
      </div>
    </section>
  );
}
