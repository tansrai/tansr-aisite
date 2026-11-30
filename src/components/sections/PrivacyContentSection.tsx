export default function PrivacyContentSection() {
  return (
    <section className={'section'} data-slot-section={'pages.privacy.sections'}>
      <div className={'container'}>
        <div className={'section-title section-heading'}>
          <div>
            <h2 />
          </div>
        </div>
        <div className={'slot-policy'}>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.privacy.sections.0.title'}>{'我们收集哪些信息'}</h3>
            <p data-slot-path={'pages.privacy.sections.0.text'}>
              {
                '当您通过官网合作页、反馈页或联系邮箱与我们沟通时，我们可能处理您主动提供的称呼、联系方式、合作方向或问题描述。若您使用 Tansr 命令行或 SDK，个人访问令牌仅用于本机命令行，应用 appkey 应保存在服务端；平台侧不存储终端会话内容，只进行用量计量。\n我们不会将上述信息用于与您请求无关的营销用途，也不会在未接入真实表单与授权流程的情况下声称已提交成功。具体收集范围以页面实际功能和您的主动提供为准。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.privacy.sections.1.title'}>{'数据留存与安全'}</h3>
            <p data-slot-path={'pages.privacy.sections.1.text'}>
              {
                '命令行会话等数据默认保存在本机存储目录，对外遥测默认关闭；会话服务历史保存在部署方配置的存储中，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。\n对于通过邮箱或反馈提交的沟通内容，我们仅用于处理对应事项，并按业务需要保存工单记录。如需行使查阅、更正或删除等权利，可通过 contact@tansr.com 提出请求，我们将在核验身份后依法处理。'
              }
            </p>
          </article>
          <article className={'slot-info-card'}>
            <h3 data-slot-path={'pages.privacy.sections.2.title'}>{'第三方与数据边界'}</h3>
            <p data-slot-path={'pages.privacy.sections.2.text'}>
              {
                'Tansr 不绑定单一模型厂商，支持 Anthropic 与 OpenAI 双协议；接入第三方模型或服务时，模型供应商地址由应用配置决定。完全本地模式下，可设置 TANSR_ESCAPE_LOCAL=1 停用与平台网关的连接，MCP、搜索与媒体端点由用户决定。\n除为完成您选择的模型调用、联网搜索或媒体处理所必需外，我们不会向无关第三方出售您的个人信息。平台托管服务与模型用量遵循各自服务条款。'
              }
            </p>
          </article>
        </div>
        <div className={'slot-policy'}>
          <span
            className={'geo-missing-fact'}
            data-geo-v2-missing={'true'}
            data-slot-path={'pages.privacy.effective_date'}
          >
            <strong>{'待补充'}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
