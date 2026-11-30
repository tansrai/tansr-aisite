export default function AboutContentSectionVariantD47774D78F() {
  return (
    <section className={'section'} data-slot-section={'pages.about.brand'}>
      <div className={'container'}>
        <div className={'split slot-about'}>
          <div>
            <div className={'section-title section-heading'}>
              <div>
                <h2>{'企业介绍'}</h2>
                <p>
                  {
                    '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，面向开发者、企业与个人提供智能体接入和运行基础。'
                  }
                </p>
              </div>
            </div>
            <div className={'intro-copy'}>
              <p data-slot-path={'pages.about.brand.text'}>
                {
                  '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，做智能体与人之间的桥梁，而不是再做一个模型。公司连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供易于接入和复用的智能体产品基础。开发者保留业务数据、界面、登录和业务授权；Tansr Skill 负责开发指引，SDK 与会话服务负责运行时任务执行、工具调用、会话、上下文、权限和用量。公司使命是连接人的需求与智能体的行动。'
                }
              </p>
            </div>
          </div>
          <div className={'about-visual'}>
            <img
              src={'https://static.tansr.com/qrcode/eb5e83b7a6f18b3e06901f6f1bcfc571.jpg'}
              alt={'面向开发者与企业的智能体接入与运行场景示意图'}
              data-geo-media-slot={'about'}
              data-geo-knowledge-kind={'company'}
              data-geo-knowledge-name={'面向开发者与企业的智能体接入与运行场景示意图'}
              data-geo-knowledge-field={'image'}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
