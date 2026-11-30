export default function AboutServicesSection() {
  return (
    <section className={'section'} data-slot-section={'pages.about.trust'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2>{'服务与工作原则'}</h2>
            <p>
              {
                'Tansr 通过清晰的凭据分层、权限审批、审计与用量追踪，并公开文档和反馈入口，让集成、调用与数据边界更可核对；商务合作可通过官方邮箱沟通，交付与报价以双方确认为准。'
              }
            </p>
          </div>
        </div>
        <div className={'trust-showcase'}>
          <article className={'trust-card trust-primary'}>
            <div className={'trust-icon'}>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-trust-0'}
                src={
                  '/generated-assets/ebf4aa90a5b7dc16320bcaeec2a0f8def8ab0390b88ba05726c65156d4f5472e.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
            </div>
            <div>
              <h3 data-slot-path={'pages.about.trust.0.title'}>{'工商登记与网站备案'}</h3>
              <p data-slot-path={'pages.about.trust.0.text'}>
                {
                  '公司已完成工商登记，统一社会信用代码为 91330108MAG044MA0G，注册资本 1000 万元人民币，成立日期为 2025-10-09。Tansr 官网备案号为浙ICP备2025206744号-4，云联慧算备案号为浙ICP备2025206744号-5，公安联网备案号为浙公网安备33011002020358号。'
                }
              </p>
            </div>
          </article>
          <article className={'trust-card'}>
            <div className={'trust-icon'}>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-trust-1'}
                src={
                  '/generated-assets/ebf4aa90a5b7dc16320bcaeec2a0f8def8ab0390b88ba05726c65156d4f5472e.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
            </div>
            <div>
              <h3 data-slot-path={'pages.about.trust.1.title'}>{'安全与隐私机制'}</h3>
              <p data-slot-path={'pages.about.trust.1.text'}>
                {
                  'Tansr 采用凭据分层：个人访问令牌仅用于本机命令行，应用 appkey 只放服务端，不下发终端、不写日志、不进版本库；短期 app_user 令牌按终端用户签发。会话服务的历史数据落在部署方配置的存储中，加密、密钥管理、驻留地和访问控制由部署方负责，移动端 SDK 不缓存凭据。'
                }
              </p>
            </div>
          </article>
          <article className={'trust-card'}>
            <div className={'trust-icon'}>
              <img
                className={'geo-content-icon'}
                data-geo-media-slot={'blue-trust-2'}
                src={
                  '/generated-assets/ebf4aa90a5b7dc16320bcaeec2a0f8def8ab0390b88ba05726c65156d4f5472e.svg'
                }
                alt={'内容图标'}
                width={'24'}
                height={'24'}
              />
            </div>
            <div>
              <h3 data-slot-path={'pages.about.trust.2.title'}>{'开源与合规口径'}</h3>
              <p data-slot-path={'pages.about.trust.2.text'}>
                {
                  '官网披露计划以 MIT 许可证开放 Tansr 智能体 SDK 源码；Tansr Skill 以自身 MIT 许可发布，SDK 与会话服务包的许可见各包，命令行包许可以该包为准。关于 SOC 2，官网仅在企业级区域展示合规标准，暂未提供证书编号、认证机构及核验链接，不表述为已获得认证。'
                }
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
