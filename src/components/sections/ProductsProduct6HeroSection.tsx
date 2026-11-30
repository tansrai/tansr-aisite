export default function ProductsProduct6HeroSection() {
  return (
    <section
      className={'hero product-detail-hero hero-compact'}
      data-geo-hero-role={'product_detail'}
      data-geo-source-product={'true'}
    >
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'Tansr iOS SDK（tansr-ios-spm'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              'iOS SDK 通过 SwiftPM 集成，连接开发者自己的会话服务。智能体内核运行在 @tansr/serve，终端不直接持有平台凭据。'
            }
          </p>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-knowledge-kind={'product'}
          data-geo-knowledge-name={'Tansr iOS SDK（tansr-ios-spm'}
          data-geo-knowledge-field={'images'}
        >
          <span
            className={'template-services-fallback'}
            data-geo-placeholder={'detail-product-3'}
            role={'img'}
            aria-label={'Tansr iOS SDK 产品示意图'}
          />
        </div>
      </div>
    </section>
  );
}
