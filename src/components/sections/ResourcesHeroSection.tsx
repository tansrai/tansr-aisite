export default function ResourcesHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'resources'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'开发资源·实用指南'}
          </p>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'开发资源与实用文档'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '围绕 Tansr 的 CLI、SDK、会话服务与 Skill，整理快速开始、接入说明、安全边界和计费口径，帮助开发者、产品与技术人员快速完成选型与接入。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'快速开始'}>
              {'快速开始'}
            </span>
            <span data-geo-hero-tag={'true'} title={'Node SDK'}>
              {'Node SDK'}
            </span>
            <span data-geo-hero-tag={'true'} title={'会话服务'}>
              {'会话服务'}
            </span>
            <span data-geo-hero-tag={'true'} title={'安全与计费'}>
              {'安全与计费'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'获取项目资料'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看产品服务'}
            </a>
          </div>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'menu-resources'}
            role={'img'}
            aria-label={'Tansr 开发资源与文档中心示意图'}
          />
        </div>
      </div>
    </section>
  );
}
