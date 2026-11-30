export default function ResourcesDownloadDownloadsSectionVariant2F9C3EE1D3() {
  return (
    <section className={'section'}>
      <div className={'container'}>
        <form className={'slot-form'} data-lead-form={'true'} data-slot-form={'true'}>
          <h2 data-slot-path={'pages.download.form.title'}>{'获取资料'}</h2>
          <p data-slot-path={'pages.download.form.intro'}>
            {'填写称呼和联系方式即可查看资料预览。当前页面不连接真实表单，不会提交或存储您的信息。'}
          </p>
          <div className={'slot-form-grid'}>
            <label className={'slot-field'}>
              {'称呼'}
              <input name={'name'} type={'text'} required={true} placeholder={'请输入您的称呼'} />
            </label>
            <label className={'slot-field'}>
              {'手机号码'}
              <input name={'phone'} type={'tel'} required={true} placeholder={'请输入手机号码'} />
            </label>
            <label className={'slot-field'}>
              {'公司名称'}
              <input name={'company'} type={'text'} placeholder={'请输入公司名称'} />
            </label>
            <label className={'slot-field slot-field-requirement'}>
              {'需求说明'}
              <textarea
                name={'requirement'}
                required={true}
                placeholder={'请简要描述你的接入、部署或合作需求'}
                defaultValue={''}
              />
            </label>
          </div>
          <p className={'slot-form-hint'}>
            {'我们仅会将你提供的信息用于本次资料发送与需求沟通，不会用于无关用途。'}
          </p>
          <button className={'button primary'} type={'submit'}>
            {'提交领取'}
          </button>
          <div data-knowledge-form-status={'true'} role={'status'} aria-live={'polite'} />
        </form>
      </div>
    </section>
  );
}
