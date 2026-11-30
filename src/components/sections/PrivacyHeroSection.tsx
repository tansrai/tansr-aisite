export default function PrivacyHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'privacy'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'隐私政策'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '我们仅在提供产品信息、技术支持和商务咨询所必需的范围内处理您的联系信息，并依据官网公开口径说明数据留存、凭据保护与第三方服务边界。'
            }
          </p>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'fallback'}
            role={'img'}
            aria-label={'隐私政策视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
