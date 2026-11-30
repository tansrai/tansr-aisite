export default function TermsContentSection() {
  return (
    <section className={'section'} data-slot-section={'pages.terms.sections'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2 />
          </div>
        </div>
        <div className={'slot-policy'}>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.terms.sections.0.title'}>{'服务说明与适用范围'}</h3>
            <p data-slot-path={'pages.terms.sections.0.text'}>
              {
                '本网站由杭州云联慧算科技有限公司运营，用于展示 Tansr 产品方向、开发资源、商务合作、计费说明与反馈入口。Tansr 连接模型、数据、工具、业务和运行环境，提供 CLI、SDK、Skill、会话服务等形态；开发者仍保留业务数据、界面、登录和业务授权。本页面内容不构成具体服务承诺，实际可用范围以控制台目录、套餐规则及双方约定为准。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.terms.sections.1.title'}>{'用户使用规则与责任'}</h3>
            <p data-slot-path={'pages.terms.sections.1.text'}>
              {
                '用户应遵守适用的法律法规，不得利用本网站或 Tansr 开发者工具从事违法活动或干扰服务运行。涉及应用密钥、个人访问令牌等凭据时，应按官方安全说明存放于服务端，防止泄露。模型与媒体调用可能产生费用，用户应自行核对控制台用量、余额和账单；本地直连与 BYOK 不属于平台代付模型用量。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.terms.sections.2.title'}>{'免责声明与服务变更'}</h3>
            <p data-slot-path={'pages.terms.sections.2.text'}>
              {
                '本网站提供的产品信息、定价示例和规划内容可能调整，实际以控制台目录、账单和正式发布状态为准。官网展示的 SOC 2 等合规表述不构成已获认证声明。因不可抗力、系统维护或第三方服务导致的中断或延迟，在法律允许范围内不承担责任。如服务条款发生变更，将在本页面更新并保留生效日期。'
              }
            </p>
          </article>
        </div>
        <div className={'slot-policy'}>
          <span
            className={'geo-missing-fact'}
            data-geo-v2-missing={'true'}
            data-slot-path={'pages.terms.effective_date'}
          >
            <strong>{'待补充'}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
