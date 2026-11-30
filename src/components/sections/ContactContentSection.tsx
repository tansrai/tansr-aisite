export default function ContactContentSection() {
  return (
    <section className={'cta-section cta-band'} data-geo-contact-section={'true'}>
      <div className={'container cta-inner cta-panel'}>
        <div>
          <h2>{'准备开始合作？'}</h2>
          <p>
            {
              '无论是模型采购、Token 销售、SDK 集成部署，还是商务与融资合作，都欢迎通过邮件或表单说明方向与项目需求。建议同时准备现有技术资料与目标场景，便于后续判断。'
            }
          </p>
          <a className={'btn light button light-button active'} href={'/contact/'}>
            {'提交合作需求'}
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
