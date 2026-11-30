export default function ArticlesHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'articles'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'技术文章与知识中心'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '汇集 Tansr 在产品理念、模型接入、安全隐私、计费规则与开发资源等方面的说明，帮助开发者、企业用户快速了解接入方式、能力边界与合规要点。'
            }
          </p>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'预约咨询'}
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
            aria-label={'技术文章与知识中心视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
