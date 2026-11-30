export default function ContactHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'contact'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'商务合作与技术支持'}
          </p>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'沟通业务需求与合作'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '这里可以咨询 Tansr 产品接入、模型采购、Token 销售、SDK 集成部署、商务与融资合作等问题。建议您提前准备业务场景、项目需求、目标平台和已有技术资料，以便我们了解情况并协助判断适合的接入方式。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'模型采购'}>
              {'模型采购'}
            </span>
            <span data-geo-hero-tag={'true'} title={'Token 销售'}>
              {'Token 销售'}
            </span>
            <span data-geo-hero-tag={'true'} title={'SDK 集成部署'}>
              {'SDK 集成部署'}
            </span>
            <span data-geo-hero-tag={'true'} title={'商务合作'}>
              {'商务合作'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary active'} href={'/contact/'}>
              {'提交合作需求'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看合作方式'}
            </a>
          </div>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'menu-contact'}
            role={'img'}
            aria-label={'Tansr 联系与合作页面插图'}
          />
        </div>
      </div>
    </section>
  );
}
