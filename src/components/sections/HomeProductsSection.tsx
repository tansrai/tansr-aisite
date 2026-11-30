export default function HomeProductsSection() {
  return (
    <section className={'section'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'核心产品与解决方案'}</h2>
            <p>
              {
                'Tansr 提供 CLI、Node SDK、Skill 与会话服务，并覆盖 Android、iOS、鸿蒙等多端接入，帮助用户把需求转化为可运行、可检查的智能产品，支持模型中立、权限可控和成本追踪。'
              }
            </p>
          </div>
        </div>
        <div className={'card-grid service-grid'}>
          <article
            className={'service-card reveal visible'}
            data-geo-source-product={'true'}
            data-geo-card-href={'/products/product-6/'}
            role={'link'}
            tabIndex={0}
          >
            <div className={'card-visual product-photo'}>
              <img
                src={
                  '/generated-assets/79ff8b9a1496a6755e7c8fddade53dad13882390815436c0de35f0006ea15d59.webp'
                }
                alt={'Tansr iOS SDK（tansr-ios-spm'}
                data-geo-universal-cover={'true'}
                data-geo-media-slot={'product-cover'}
                data-geo-knowledge-kind={'product'}
                data-geo-knowledge-name={'Tansr iOS SDK（tansr-ios-spm'}
                data-geo-knowledge-field={'image'}
              />
            </div>
            <h3>{'Tansr iOS SDK（tansr-ios-spm'}</h3>
            <p
              style={{
                display: '-webkit-box',
                WebkitLineClamp: '3',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              }}
            >
              {
                'iOS SDK 通过 SwiftPM 集成，连接开发者自己的会话服务。智能体内核运行在 @tansr/serve，终端不直接持有平台凭据。'
              }
            </p>
            <a className={'card-link service-card-link'} href={'/products/product-6/'}>
              {'查看产品详情'}
            </a>
          </article>
        </div>
        <div className={'section-more'}>
          <a className={'button ghost'} href={'/products/'}>
            {'查看全部产品'}
          </a>
        </div>
      </div>
    </section>
  );
}
