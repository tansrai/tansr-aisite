export default function TermsHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'terms'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'用户协议'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '本页面说明 Tansr 官网及开发者工具的内容用途、咨询提交方式与服务边界。用户可通过合作邮箱与反馈页提交问题或合作需求，具体接入、模型用量和部署服务以双方确认或控制台信息为准。'
            }
          </p>
        </div>
        <div className={'visual image-visual hero-visual'} data-geo-media-slot={'hero'}>
          <span
            className={'template-hero-fallback'}
            data-geo-placeholder={'fallback'}
            role={'img'}
            aria-label={'用户协议视觉图'}
          />
        </div>
      </div>
    </section>
  );
}
