export default function ProductsHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'product_collection'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'智能体产品矩阵'}
          </p>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'智能体产品与接入体系'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '面向个人、开发者与企业，提供从智能体内核、会话服务到终端 SDK 与示例的完整接入体系，覆盖模型调度、工具调用、会话管理、计费与安全，帮助将业务需求转化为可运行、可检查并持续发展的智能产品。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'多模态模型接入'}>
              {'多模态模型接入'}
            </span>
            <span data-geo-hero-tag={'true'} title={'会话与工具编排'}>
              {'会话与工具编排'}
            </span>
            <span data-geo-hero-tag={'true'} title={'全端 SDK'}>
              {'全端 SDK'}
            </span>
            <span data-geo-hero-tag={'true'} title={'计费与安全'}>
              {'计费与安全'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'获取选型建议'}
            </a>
            <a className={'button ghost active'} href={'/products/'}>
              {'查看产品体系'}
            </a>
          </div>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'menu-products'}
            role={'img'}
            aria-label={'Tansr 智能体产品与接入体系概览'}
          />
        </div>
      </div>
    </section>
  );
}
