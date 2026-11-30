export default function CasesApplicationScenarioContentSection() {
  return (
    <section className={'cta-section cta-band'} data-geo-contact-section={'true'}>
      <div className={'container cta-inner cta-panel'}>
        <div>
          <h2>{'提交需求，获取方案建议'}</h2>
          <p>
            {
              '您可通过页面入口提交需求，说明合作方向与项目需求，我们可协助初步判断适用产品、接入方式和部署方案。'
            }
          </p>
          <a className={'btn light button light-button'} href={'/contact/'}>
            {'提交需求'}
          </a>
        </div>
        <div className={'visual image-visual cta-visual'} data-geo-media-slot={'cta'}>
          <span
            className={'template-cta-fallback'}
            data-geo-placeholder={'component-cta'}
            role={'img'}
            aria-label={'企业业务咨询与方案沟通示意图'}
          />
        </div>
      </div>
    </section>
  );
}
