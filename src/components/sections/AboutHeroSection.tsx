export default function AboutHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'about'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <p className={'eyebrow'}>
            <span />
            {'智能体与人之间的桥梁'}
          </p>
          <h1 className={'hero-title-single-line'} data-geo-hero-title={'true'}>
            {'关于云联慧算科技'}
          </h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '本页介绍杭州云联慧算科技有限公司及其核心产品方向 Tansr。公司连接模型、数据、工具、业务与运行环境，面向开发者、企业与个人提供智能体运行基础，帮助将需求转化为可运行、可检查并能持续发展的智能产品。'
            }
          </p>
          <div className={'hero-tags'} data-geo-hero-tags={'true'}>
            <span data-geo-hero-tag={'true'} title={'模型厂商中立'}>
              {'模型厂商中立'}
            </span>
            <span data-geo-hero-tag={'true'} title={'多端 SDK'}>
              {'多端 SDK'}
            </span>
            <span data-geo-hero-tag={'true'} title={'MCP 与工具连接'}>
              {'MCP 与工具连接'}
            </span>
            <span data-geo-hero-tag={'true'} title={'权限与审计'}>
              {'权限与审计'}
            </span>
          </div>
          <div className={'hero-actions'}>
            <a className={'button primary'} href={'/contact/'}>
              {'了解核心产品'}
            </a>
            <a className={'button ghost'} href={'/products/'}>
              {'查看产品能力'}
            </a>
          </div>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-media-source={'enterprise-knowledge'}
          data-geo-source-slot-id={'about_hero:universal-about_hero'}
          data-geo-source-asset-id={
            'fd119fb075cc3ef8a386ca5662bfa9e0bd5587fa67e9103d069aee3eb97baade'
          }
        >
          <img
            src={'https://static.tansr.com/qrcode/eb5e83b7a6f18b3e06901f6f1bcfc571.jpg'}
            alt={'Tansr 连接模型、数据、工具与业务运行环境的场景示意图'}
          />
        </div>
      </div>
    </section>
  );
}
