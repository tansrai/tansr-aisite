export default function CasesApplicationScenarioArticlesSection() {
  return (
    <article className={'section case-review'}>
      <div className={'container article-detail-page slot-detail'}>
        <p className={'eyebrow'} data-slot-case-type={'application_scenario'}>
          {'应用场景示例'}
        </p>
        <p data-slot-path={'cases.application-scenario.detail.lead'}>
          {
            '本页展示基于已确认产品与服务能力的应用场景示例，重点说明如何接入、由谁负责业务授权与数据边界，以及哪些内容仅作为代码示例或产品规划。'
          }
        </p>
        <div
          className={'knowledge-body geo-slot-rich-text'}
          data-slot-path={'cases.application-scenario.detail.rich_text_content'}
        >
          <h2>{'为什么不是“案例”，而是“应用场景示例”'}</h2>
          <p>
            {
              '当前知识库未发现新闻栏目、公告列表或具名真实客户案例页面；官网与产品资料中的 Electron 桌面应用、Android 客户端以及订单查询、合同审阅等内容，属于官方示例或代码示例，不作为客户合作或实测成效证明。因此本页仅基于已经披露的产品能力，说明“可以怎样接入”，不虚构客户名称、量化收益或交付结果。'
            }
          </p>
          <h2>{'可设计的接入方向'}</h2>
          <p>
            {
              'Tansr 的 SDK、会话服务与 Skill 适合围绕模型、数据、工具、业务和运行环境组织智能体应用。常见的可设计方向包括：'
            }
          </p>
          <ul>
            <li>
              <strong>{'企业知识与业务查询助手：'}</strong>
              {
                '接入经过授权的检索接口或 MCP，结合领域知识、权限和流式事件；知识维护、来源展示和身份权限由应用方实现。'
              }
            </li>
            <li>
              <strong>{'个人文件与资料助手：'}</strong>
              {'使用只读文件与检索工具，写入前明确授权；文件范围、解析与保存逻辑由应用方实现。'}
            </li>
            <li>
              <strong>{'客服与工单处理助手：'}</strong>
              {
                '连接查询工具和处理流程，对外发送或更新工单前经过确认；接口、业务授权和人工接管由应用方实现。'
              }
            </li>
            <li>
              <strong>{'已有软件的 AI 功能扩展：'}</strong>
              {'保留原架构与用户体系，通过 SDK 或会话服务接入业务工具并展示执行状态。'}
            </li>
            <li>
              <strong>{'个人计划与记录工具：'}</strong>
              {
                '通过会话、自定义工具和状态展示构建可编辑结果；存储、提醒和外部同步须实际接入相应服务。'
              }
            </li>
          </ul>
          <h2>{'接入时的边界'}</h2>
          <p>
            {
              '这些场景不是“开箱即用”的具名客户成果，接入方仍须完成环境准备、数据接入、权限配置、测试与发布。涉及企业业务时，应用方保留业务数据、界面、登录和业务授权；移动端薄客户端只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不直接持有平台凭据。工具执行、模型可用范围与费用以应用配置、权限、控制台目录和实际账单为准。'
            }
          </p>
          <h2>{'建议的落地步骤'}</h2>
          <ol>
            <li>
              {
                '先确认场景属于查询、生成、工单处理还是已有系统扩展，选择合适的 SDK、CLI 或会话服务形态。'
              }
            </li>
            <li>
              {'梳理需要接入的业务工具、检索接口或 MCP 服务，并明确数据读取、写入和确认边界。'}
            </li>
            <li>
              {'按照官方文档完成应用密钥服务端保存、短期终端用户令牌签发、权限审批与用量追踪。'}
            </li>
            <li>
              {'通过真实接口和运行环境测试，确认提交、更新、外发等动作符合业务授权与人工接管规则。'}
            </li>
          </ol>
          <p>
            {
              '以上内容为应用场景示例，不构成真实客户合作证明。若需进一步讨论模型采购、Token 销售、部署服务或商务合作，可发送邮件至 contact@tansr.com 说明合作方向与项目需求。'
            }
          </p>
        </div>
      </div>
    </article>
  );
}
