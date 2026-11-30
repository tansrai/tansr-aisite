export default function SiteHeader603CCEF3C0() {
  return (
    <header className={'site-header geo-slot-header'}>
      <div className={'nav-shell'}>
        <a className={'brand'} href={'/'} aria-label={'返回杭州云联慧算科技有限公司首页'}>
          <b data-slot-path={'global.brand.company_name'}>{'杭州云联慧算科技有限公司'}</b>
        </a>
        <button
          className={'menu-button'}
          type={'button'}
          data-geo-menu-button={'true'}
          aria-label={'打开导航菜单'}
        >
          <svg
            aria-hidden={'true'}
            viewBox={'0 0 24 24'}
            fill={'none'}
            stroke={'currentColor'}
            strokeWidth={'1.8'}
            strokeLinecap={'round'}
            strokeLinejoin={'round'}
          >
            <path d={'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <nav aria-label={'打开导航菜单'}>
          <a className={'nav-button'} href={'/'} data-nav-page-id={'index'} aria-label={'首页'}>
            {'首页'}
          </a>
          <a
            className={'nav-button'}
            href={'/products/'}
            data-nav-page-id={'products'}
            aria-label={'产品服务'}
          >
            {'产品服务'}
          </a>
          <a
            className={'nav-button'}
            href={'/cases/'}
            data-nav-page-id={'cases'}
            aria-label={'行业案例'}
          >
            {'行业案例'}
          </a>
          <a
            className={'nav-button'}
            href={'/resources/'}
            data-nav-page-id={'resources'}
            aria-label={'新闻资讯'}
          >
            {'新闻资讯'}
          </a>
          <a
            className={'nav-button'}
            href={'/faq/'}
            data-nav-page-id={'faq'}
            aria-label={'常见问题'}
          >
            {'常见问题'}
          </a>
          <a
            className={'nav-button'}
            href={'/about/'}
            data-nav-page-id={'about'}
            aria-label={'关于我们'}
          >
            {'关于我们'}
          </a>
          <a
            className={'nav-button'}
            href={'/contact/'}
            data-nav-page-id={'contact'}
            aria-label={'联系我们'}
          >
            {'联系我们'}
          </a>
        </nav>
        <a className={'header-consult'} href={'/contact/'} data-geo-consult-cta={'header'}>
          {'立即咨询'}
        </a>
      </div>
    </header>
  );
}
