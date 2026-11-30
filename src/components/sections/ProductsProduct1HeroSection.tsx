export default function ProductsProduct1HeroSection() {
  return (
    <section
      className={'hero product-detail-hero hero-compact'}
      data-geo-hero-role={'product_detail'}
      data-geo-source-product={'true'}
    >
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'Tansr Node SDK（@tansr/sdk）'}
          </h1>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-knowledge-kind={'product'}
          data-geo-knowledge-name={'Tansr Node SDK（@tansr/sdk）'}
          data-geo-knowledge-field={'images'}
        >
          <span
            className={'template-services-fallback'}
            data-geo-placeholder={'detail-product-1'}
            role={'img'}
            aria-label={'Tansr Node SDK 产品示意图'}
          />
        </div>
      </div>
    </section>
  );
}
