export default function ResourcesDownloadHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'download'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'Tansr项目接入准备清单'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '面向准备用 Tansr 构建智能体应用的开发者与项目负责人，覆盖目标描述、运行环境、数据与权限、模型及套餐选择、接入验证等前期准备项，帮助减少沟通遗漏，更快进入方案实施。'
            }
          </p>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'fallback'}
            role={'img'}
            aria-label={'Tansr项目接入准备清单视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
