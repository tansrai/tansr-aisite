export default function CasesApplicationScenarioHeroSection() {
  return (
    <section className={'hero hero-compact'} data-geo-hero-role={'case_detail'}>
      <div className={'container hero-inner hero-layout'}>
        <div className={'hero-content'}>
          <h1 data-geo-hero-title={'true'}>{'Tansr 应用场景与接入边界'}</h1>
          <p className={'hero-copy hero-summary'} data-geo-hero-summary={'true'}>
            {
              '从企业知识查询到已有软件的 AI 功能扩展，Tansr 通过 SDK、会话服务与 Skill 把通用智能体能力组织为可接入、可检查的应用基础。以下内容为应用场景示例，不作为客户案例或实测成效证明。'
            }
          </p>
        </div>
        <div
          className={'visual image-visual hero-visual'}
          data-geo-media-slot={'hero'}
          data-geo-knowledge-kind={'case'}
          data-geo-knowledge-name={'Tansr 应用场景示例'}
          data-geo-knowledge-field={'images'}
        >
          <span
            className={'template-services-fallback'}
            data-geo-placeholder={'cover-case'}
            role={'img'}
            aria-label={'Tansr 应用场景示例详情页主视觉：连接智能体与业务工具'}
          />
        </div>
      </div>
    </section>
  );
}
