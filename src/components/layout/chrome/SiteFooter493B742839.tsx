export default function SiteFooter493B742839() {
  return (
    <footer className={'site-footer geo-slot-footer'}>
      <div className={'container footer-inner'}>
        <section>
          <h2 data-slot-path={'global.footer.company_name'}>{'杭州云联慧算科技有限公司'}</h2>
          <p data-slot-path={'global.footer.company_description'}>
            {
              '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础，帮助用户将需求转化为可运行、可检查的智能产品。'
            }
          </p>
        </section>
        <section>
          <h2 data-slot-path={'global.footer.contact_title'}>{'联系我们'}</h2>
          <p className={'footer-contact-line'}>
            <strong data-slot-path={'global.footer.phone_label'}>{'电话'}</strong>
            {'：'}
            <a
              href={'tel:19157950998'}
              data-geo-contact-phone={'footer'}
              data-slot-path={'global.footer.phone'}
            >
              {'19157950998'}
            </a>
          </p>
          <p className={'footer-contact-line'}>
            <strong data-slot-path={'global.footer.email_label'}>{'邮箱'}</strong>
            {'：'}
            <span data-slot-path={'global.footer.email'}>{'contact@tansr.com'}</span>
          </p>
          <p className={'footer-contact-line'}>
            <strong data-slot-path={'global.footer.address_label'}>{'地址'}</strong>
            {'：'}
            <span data-slot-path={'global.footer.address'}>{'杭州市余杭区靖源国际3号楼601-1'}</span>
          </p>
        </section>
        <section>
          <h2 data-slot-path={'global.footer.site_info_title'}>{'站点信息'}</h2>
          <p data-slot-path={'global.footer.icp'}>{'浙ICP备2025206744号-5'}</p>
          <a href={'/privacy/'}>{'隐私政策'}</a>
          <a href={'/terms/'}>{'用户协议'}</a>
        </section>
      </div>
      <div className={'container'}>
        <p data-slot-path={'global.footer.copyright'}>{'© 2026 杭州云联慧算科技有限公司'}</p>
      </div>
    </footer>
  );
}
