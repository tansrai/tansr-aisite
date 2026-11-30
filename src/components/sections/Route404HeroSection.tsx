export default function Route404HeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'not_found'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'页面未找到'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '您访问的页面不存在、已被移动或链接失效。请检查网址后重试，或返回首页继续浏览产品与服务。'
            }
          </p>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/'}>
              {'返回首页'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看产品服务'}
            </a>
          </div>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-faq-fallback'}
            data-geo-placeholder={'fallback'}
            role={'img'}
            aria-label={'页面未找到视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
