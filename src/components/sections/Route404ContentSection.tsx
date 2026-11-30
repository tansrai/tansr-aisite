export default function Route404ContentSection() {
  return (
    <section className={'section'}>
      <div className={'container'}>
        <p data-slot-path={'pages.notfound.search_hint'}>{'输入关键词，搜索 Tansr 产品与服务'}</p>
        <nav>
          <a className={'button ghost'} href={'/'}>
            {'连接人与智能体的桥梁'}
          </a>
          <a className={'button ghost'} href={'/products/'}>
            {'智能体产品与接入体系'}
          </a>
          <a className={'button ghost'} href={'/contact/'}>
            {'沟通业务需求与合作'}
          </a>
        </nav>
      </div>
    </section>
  );
}
