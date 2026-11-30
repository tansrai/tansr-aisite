export default function ProductsProduct5HeroSection() {
  return (
    <section
      className={'hero product-detail-hero hero-compact'}
      data-geo-hero-role={'product_detail'}
      data-geo-source-product={'true'}
    >
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'Tansr Android SDK'}
          </h1>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-knowledge-kind={'product'}
          data-geo-knowledge-name={'Tansr Android SDK'}
          data-geo-knowledge-field={'images'}
        >
          <span
            className={'template-services-fallback'}
            data-geo-placeholder={'detail-product-1'}
            role={'img'}
            aria-label={'Tansr Android SDK 通过 @tansr/serve 接入智能体能力示意图'}
          />
        </div>
      </div>
    </section>
  );
}
