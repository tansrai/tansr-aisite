export default function ContactContactSection() {
  return (
    <section className={'section'} data-slot-section={'pages.contact.contact'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'联系方式'}</h2>
            <p>
              {
                '您可通过电话、邮箱或下方表单咨询产品接入、模型采购、Token 销售、SDK 集成部署、商务合作与技术反馈等问题。'
              }
            </p>
          </div>
        </div>
        <div className={'contact-reference-layout slot-contact-layout'}>
          <div className={'contact-cards'}>
            <article>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-contact-phone'}
                src={
                  '/generated-assets/17634c9c82dd9090d68e003aa405d287d5ff94c6f58f09146a266105c8709ce8.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
              <h3 data-slot-path={'pages.contact.contact.phone_label'}>{'电话'}</h3>
              <p>
                <a
                  href={'tel:19157950998'}
                  data-geo-contact-phone={'contact'}
                  data-slot-path={'pages.contact.contact.phone'}
                >
                  {'19157950998'}
                </a>
              </p>
            </article>
            <article>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-contact-email'}
                src={
                  '/generated-assets/61c6df3eccba893d34f17ced01e97035badfdf4d9944de0f05d8c9d04cf88da1.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
              <h3 data-slot-path={'pages.contact.contact.email_label'}>{'邮箱'}</h3>
              <p data-slot-path={'pages.contact.contact.email'}>{'contact@tansr.com'}</p>
            </article>
            <article>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-contact-address'}
                src={
                  '/generated-assets/01cb94ebc3d38c19761479f95421a68eccbaf67f4fce66b8a2c43438aa7fea4c.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
              <h3 data-slot-path={'pages.contact.contact.address_label'}>{'地址'}</h3>
              <p data-slot-path={'pages.contact.contact.address'}>
                {'杭州市余杭区靖源国际3号楼601-1'}
              </p>
              <p className={'contact-service-area'}>{'服务区域：待补充'}</p>
            </article>
          </div>
          <form
            className={'slot-form'}
            data-lead-form={'true'}
            data-slot-form={'true'}
            data-geo-lead-anchor={'true'}
          >
            <h2 data-slot-path={'pages.contact.form.title'}>{'提交需求'}</h2>
            <p data-slot-path={'pages.contact.form.intro'}>
              {
                '请填写行业、联系方式、业务问题、产品需求与目标，并可补充已有技术资料，帮助我们更准确地理解您的项目。'
              }
            </p>
            <div className={'slot-form-grid'}>
              <label className={'slot-field'}>
                {'姓名'}
                <input name={'name'} type={'text'} required={true} placeholder={'请输入姓名'} />
              </label>
              <label className={'slot-field'}>
                {'联系电话'}
                <input name={'phone'} type={'tel'} required={true} placeholder={'请输入联系电话'} />
              </label>
              <label className={'slot-field'}>
                {'公司名称'}
                <input name={'company'} type={'text'} placeholder={'请输入公司名称'} />
              </label>
              <label className={'slot-field slot-field-requirement'}>
                {'需求描述'}
                <textarea
                  name={'requirement'}
                  required={true}
                  placeholder={
                    '请简要说明您所在的行业、当前需要解决的问题、期望达到的目标，以及已有的数据、系统或运行环境等条件，便于我们评估对接方案。'
                  }
                  defaultValue={''}
                />
              </label>
            </div>
            <p className={'slot-form-hint'}>
              {
                '您提交的信息仅用于需求沟通与服务评估，我们不会用于其他用途。建议避免在留言中填写密码、密钥等敏感凭据。'
              }
            </p>
            <button className={'button primary'} type={'submit'}>
              {'提交需求'}
            </button>
            <div data-knowledge-form-status={'true'} role={'status'} aria-live={'polite'} />
          </form>
        </div>
      </div>
    </section>
  );
}
