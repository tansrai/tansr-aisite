export default function HomeAboutSection() {
  return (
    <section className={'section'} data-slot-section={'pages.home.about'}>
      <div className={'container'}>
        <div className={'split slot-about'}>
          <div>
            <div className={'section-title section-heading'}>
              <div>
                <h2>{'关于我们'}</h2>
                <p>
                  {
                    '云联慧算以 Tansr 为核心产品方向，做智能体与人之间的桥梁，连接模型、数据、工具、业务和运行环境，保持模型厂商中立。'
                  }
                </p>
              </div>
            </div>
            <div className={'intro-copy'}>
              <p data-slot-path={'pages.home.about.text'}>
                {
                  '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，面向个人、开发者与企业，连接模型、数据、工具、业务和运行环境，帮助用户把需求转化为可运行、可检查并能够持续发展的智能产品。公司保持模型厂商中立，Tansr Skill 负责开发指引，SDK 与会话服务负责运行时任务执行、工具调用、会话、上下文、权限和用量；开发者保留业务数据、界面、登录和业务授权。'
                }
              </p>
            </div>
          </div>
          <div className={'about-visual'}>
            <img
              src={'https://static.tansr.com/qrcode/eb5e83b7a6f18b3e06901f6f1bcfc571.jpg'}
              alt={'云联慧算业务连接与智能体产品示意图'}
              data-geo-media-slot={'about'}
              data-geo-knowledge-kind={'company'}
              data-geo-knowledge-name={'云联慧算业务连接与智能体产品示意图'}
              data-geo-knowledge-field={'image'}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
