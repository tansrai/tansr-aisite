export default function FaqHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'faq'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'Tansr 常见问题'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '这里汇总 Tansr 在接入选择、技术适配、实施部署、交付运营、后续维护、商务合作与联系支持等环节的常见问题。我们以知识库为依据给出直接回答、机制边界和下一步建议，帮助开发者、企业及生态伙伴快速定位适用方案。'
            }
          </p>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-faq-fallback'}
            data-geo-placeholder={'menu-faq'}
            role={'img'}
            aria-label={'Tansr 常见问题视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
