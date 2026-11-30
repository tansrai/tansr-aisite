export default function ResourcesContentSection() {
  return (
    <section className={'section'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'精选资源'}</h2>
            <p>
              {
                '按快速开始、接入说明与安全计费整理 Tansr 官方资料，帮助开发者快速定位所需文档与示例。'
              }
            </p>
          </div>
        </div>
        <div className={'article-grid'} data-geo-article-grid={'true'} data-geo-page-size={'15'} />
      </div>
    </section>
  );
}
