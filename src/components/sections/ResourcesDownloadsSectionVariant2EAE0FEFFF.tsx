export default function ResourcesDownloadsSectionVariant2EAE0FEFFF() {
  return (
    <section className={'section'} data-slot-section={'pages.resources.download'}>
      <div className={'container'}>
        <div className={'split slot-download'}>
          <div>
            <div className={'section-title section-heading'}>
              <div>
                <h2>{'资料下载与接入清单'}</h2>
                <p>
                  {
                    '整理 Tansr CLI、Node SDK、会话服务与移动端示例的接入清单，便于团队按运行环境、权限与计费口径开展评估。'
                  }
                </p>
              </div>
            </div>
            <a className={'button primary'} href={'/resources/download/'}>
              {'查看资料清单'}
            </a>
          </div>
          <div className={'about-visual'}>
            <span
              className={'template-download-fallback'}
              data-geo-placeholder={'component-download'}
              role={'img'}
              aria-label={'Tansr 项目资料与接入清单示意图'}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
