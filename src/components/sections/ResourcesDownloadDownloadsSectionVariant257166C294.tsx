export default function ResourcesDownloadDownloadsSectionVariant257166C294() {
  return (
    <section className={'section'} data-slot-section={'pages.download.contents'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'资料包含什么'}</h2>
            <p>
              {
                '围绕从立项到接入验证的常见准备项，将资料分为产品理解、运行环境、权限与计费三个部分，逐项核对可减少信息遗漏。'
              }
            </p>
          </div>
        </div>
        <div className={'slot-info-grid'}>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.download.contents.0.title'}>{'产品理解清单'}</h3>
            <p data-slot-path={'pages.download.contents.0.text'}>
              {
                '梳理 Tansr 的产品形态和边界，区分 Node SDK、CLI、会话服务与 Skill，记录目标应用类型、交互方式和运行端。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.download.contents.1.title'}>{'运行环境清单'}</h3>
            <p data-slot-path={'pages.download.contents.1.text'}>
              {
                '整理 Node.js 版本、操作系统、Electron 或移动端平台，确认 SDK、CLI 或服务端依赖，并列出所需模型、数据和工具能力。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.download.contents.2.title'}>{'权限与计费清单'}</h3>
            <p data-slot-path={'pages.download.contents.2.text'}>
              {
                '记录终端用户登录、应用密钥保管、会话存储、网络出口与额度信息，提前判断套餐、模型代付和 BYOK 归属。'
              }
            </p>
          </article>
        </div>
        <div className={'slot-note'}>
          <h3 data-slot-path={'pages.download.contents.audience_title'}>{'适合对象'}</h3>
          <p data-slot-path={'pages.download.contents.audience_text'}>
            {
              '适合准备接入 Tansr 的开发者、技术负责人与项目运营人员；在需求梳理、环境准备、数据与权限确认及套餐选择阶段均可使用。'
            }
          </p>
        </div>
        <div className={'slot-note'}>
          <h3 data-slot-path={'pages.download.contents.value_title'}>{'使用价值'}</h3>
          <p data-slot-path={'pages.download.contents.value_text'}>
            {
              '通过逐项填写和确认，可减少方案沟通遗漏，帮助团队更快判断可落地的接入路径；校验结果以官方文档和控制台信息为准，不承诺确定效果。'
            }
          </p>
        </div>
      </div>
    </section>
  );
}
