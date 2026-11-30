export default function ProductsProduct4FAQSection() {
  return (
    <section className={'section faq-section'} data-geo-page-faq={'true'}>
      <div className={'container faq-layout'}>
        <div className={'faq-heading'}>
          <div className={'section-title section-heading'}>
            <div>
              <h2>{'常见问题'}</h2>
            </div>
          </div>
          <div className={'faq-visual'} aria-hidden={'true'} data-geo-media-slot={'faq'}>
            <span
              className={'template-faq-fallback'}
              data-geo-placeholder={'component-faq'}
              role={'img'}
              aria-label={'常见问题与联系支持'}
            />
          </div>
        </div>
        <div className={'accordion faq-list'}>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 是什么？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\n\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 提供哪些安全与隐私机制？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '官方安全文档按命令行、SDK、会话服务与端侧分别说明网络和数据边界，覆盖凭据管理、权限审批、网络出口控制、日志脱敏与数据留存。\n\n具体包括：个人访问令牌仅用于本机命令行；应用 appkey 只放服务端；短期 app_user 令牌按用户签发并具有 TTL；会话服务的存储加密、密钥管理与访问控制由部署方负责。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'移动端是否直接连接 Tansr 平台？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\n\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 的会话和终端数据保存在哪里？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存储终端会话内容，只进行计量。\n\n会话服务的历史记录落在部署方配置的 store，其加密、密钥管理、驻留地和访问控制由部署方负责；移动端 SDK 不缓存凭据，视图状态保存在内存。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'如何减少网络暴露并管理访问权限？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '建议按最小权限配置：个人访问令牌仅用于本机命令行，应用 appkey 只放服务端，app_user 采用短期 TTL。\n\n无人值守环境可设置网络出口白名单并限制工作目录；平台侧支持吊销令牌、停用应用和轮换密钥，部署方负责会话存储加密与访问控制。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'如何为已有软件增加 AI 功能？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\n\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\n\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'移动端 SDK 如何接入服务并保护凭据？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\n\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'Tansr 如何处理会话数据留存与遥测？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                '命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存终端会话内容，只计量。个人访问令牌仅用于本机命令行，应用 appkey 只放服务端。\n\n会话服务的历史落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。'
              }
            </p>
          </details>
          <details className={'faq-item'} open={true}>
            <summary>
              <svg
                aria-hidden={'true'}
                viewBox={'0 0 24 24'}
                fill={'none'}
                stroke={'currentColor'}
                strokeWidth={'1.8'}
                strokeLinecap={'round'}
                strokeLinejoin={'round'}
              >
                <path d={'m6 9 6 6 6-6'} />
              </svg>
              <strong>{'如何计算 Tansr 的使用成本？'}</strong>
            </summary>
            <p className={'faq-answer'}>
              {
                'SDK 运行套餐与模型、媒体调用费用分别计算，LLM 输入、输出及支持的缓存用量分别按 Token 计量。\n\n图片、视频、ASR、TTS 和联网搜索按对应模型的计费维度核算，具体模型价格以控制台目录及实际账单为准，用量记录提供请求标识以便核对。'
              }
            </p>
          </details>
        </div>
        <a className={'more-link'} href={'/faq/'}>
          {'查看全部常见问题'}
        </a>
      </div>
    </section>
  );
}
