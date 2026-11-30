export default function HomeHeroSection() {
  return (
    <section className={'hero'} data-geo-hero-role={'home'} data-geo-home-hero={'true'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'智能体开发•模型中立'}
          </p>
          <h1
            className={'hero-title-single-line'}
            data-geo-home-title={'true'}
            data-geo-hero-title={'true'}
          >
            {'连接人与智能体的桥梁'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '杭州云联慧算科技有限公司以 Tansr 为核心产品，为个人、开发者与企业连接模型、数据、工具、业务与运行环境，提供 CLI、SDK、会话服务等接入能力，帮助用户把需求转化为可运行、可检查的智能产品，并保持模型厂商中立。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'模型中立'}>
              {'模型中立'}
            </span>
            <span data-geo-hero-tag={'true'} title={'多端接入'}>
              {'多端接入'}
            </span>
            <span data-geo-hero-tag={'true'} title={'安全可控'}>
              {'安全可控'}
            </span>
            <span data-geo-hero-tag={'true'} title={'成本可追踪'}>
              {'成本可追踪'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'沟通业务需求'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看产品服务'}
            </a>
          </div>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-home-display-image={'true'}
          style={{ aspectRatio: '1200/675' }}
          data-geo-media-source={'template-default'}
          data-geo-display-layout={'composite-v4-safe-caption'}
        >
          <img
            className={'geo-display-composite'}
            src={
              '/site-assets/user_348/site_1438/template1-complete-939b1b5fee0a97151e80972b6634565b.png'
            }
            alt={'云联慧算：模型中立、多端接入、安全可控、成本可追踪'}
            width={'1200'}
            height={'675'}
          />
          <img
            className={'geo-display-background'}
            src={
              '/site-assets/user_348/site_1438/template1-default-acbbb4c45c21064b2da74c5acc24c59c.png'
            }
            alt={''}
            aria-hidden={'true'}
            style={{ height: '100.00000%', objectFit: 'cover' }}
            width={'1200'}
            height={'675'}
          />
          <div className={'geo-display-band'}>
            <svg
              className={'geo-display-band-art'}
              aria-hidden={'true'}
              viewBox={'0 0 1200 162'}
              preserveAspectRatio={'none'}
              style={{ height: '24.00000%' }}
            >
              <defs>
                <linearGradient id={'geo-display-blue'} x1={'0'} x2={'0'} y1={'0'} y2={'1'}>
                  <stop stopColor={'#086fdb'} />
                  <stop offset={'1'} stopColor={'#052659'} />
                </linearGradient>
              </defs>
              <path d={'M0 0 Q600 36 1200 0 L1200 162 L0 162Z'} fill={'url(#geo-display-blue)'} />
              <path d={'M0 0 Q600 36 1200 0'} stroke={'#a9edff'} strokeWidth={'2'} fill={'none'} />
            </svg>
            <span
              className={'geo-display-title'}
              style={{
                position: 'absolute',
                left: '4.50000%',
                top: '84.14815%',
                width: '16.50000%',
                fontSize: '4.08333cqw',
              }}
            >
              {'云联慧算'}
            </span>
            <span
              className={'geo-display-service'}
              style={{
                position: 'absolute',
                left: '24.83333%',
                top: '86.37037%',
                width: '9.50000%',
                fontSize: '2.33333cqw',
              }}
            >
              {'模型中立'}
            </span>
            <span
              className={'geo-display-service'}
              style={{
                position: 'absolute',
                left: '38.16667%',
                top: '86.37037%',
                width: '9.50000%',
                fontSize: '2.33333cqw',
              }}
            >
              {'多端接入'}
            </span>
            <span
              className={'geo-display-service'}
              style={{
                position: 'absolute',
                left: '51.50000%',
                top: '86.37037%',
                width: '9.50000%',
                fontSize: '2.33333cqw',
              }}
            >
              {'安全可控'}
            </span>
            <span
              className={'geo-display-service'}
              style={{
                position: 'absolute',
                left: '64.83333%',
                top: '86.37037%',
                width: '11.83333%',
                fontSize: '2.33333cqw',
              }}
            >
              {'成本可追踪'}
            </span>
            <i
              className={'geo-display-divider'}
              aria-hidden={'true'}
              style={{ left: '22.83333%' }}
            />
            <i
              className={'geo-display-divider'}
              aria-hidden={'true'}
              style={{ left: '36.16667%' }}
            />
            <i
              className={'geo-display-divider'}
              aria-hidden={'true'}
              style={{ left: '49.50000%' }}
            />
            <i
              className={'geo-display-divider'}
              aria-hidden={'true'}
              style={{ left: '62.83333%' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
