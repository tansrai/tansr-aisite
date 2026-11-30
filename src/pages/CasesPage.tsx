import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/CasesPage.css';
import CasesHeroSection from '../components/sections/CasesHeroSection';
import CasesContentSectionVariant6382345949 from '../components/sections/CasesContentSectionVariant6382345949';
import CasesFAQSection from '../components/sections/CasesFAQSection';
import CasesContentSectionVariant334E858A40 from '../components/sections/CasesContentSectionVariant334E858A40';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'cases',
  'data-geo-initial-route': '/cases',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/cases/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"浏览企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等 Tansr 应用场景示例，了解业务问题、解决思路、实施条件与接入边界。","inLanguage":"zh-CN","name":"行业应用场景 | Tansr 智能体接入示例","url":"https://ai.tansr.com/cases"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#cases","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"行业应用场景示例","position":1}]},"description":"浏览企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等 Tansr 应用场景示例，了解业务问题、解决思路、实施条件与接入边界。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"实际可用模型以应用配置、权限和控制台目录为准，不因文档示例而自动生效。\\n\\n知识库和文档示例中的模型、平台或行业只证明一种接法，不代表全部适配。\\n\\n如采用本地直连或 BYOK，还需结合本地 settings.json 声明的模型与运行配置确认。"},"name":"实际可用的模型以什么为准？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\\n\\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。"},"name":"移动端是否直接连接 Tansr 平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\\n\\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\\n\\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\\n\\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。"},"name":"如何为已有软件增加 AI 功能？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 提供凭据分层、权限审批、Token 用量事件和审计能力；appkey 只放服务端，短期 app_user 令牌按终端用户签发。\\n\\n会话历史存储加密、密钥管理、驻留地和访问控制由部署方负责；平台侧不存终端会话内容，只计量。\\n\\n模型与媒体用量按控制台目录和账单结算，实际可用模型以应用配置、权限和控制台目录为准。"},"name":"扩展后如何管理权限、审计和费用？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr 应用场景","智能体接入","企业知识查询","个人文件助手","客服工单","已有软件 AI 扩展"],"name":"行业应用场景 | Tansr 智能体接入示例","position":2,"url":"https://ai.tansr.com/#cases"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: '行业应用场景 | Tansr 智能体接入示例',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '浏览企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等 Tansr 应用场景示例，了解业务问题、解决思路、实施条件与接入边界。',
      property: 'og:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'website',
      property: 'og:type',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'go-fixed-template-geo',
      name: 'generator',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技有限公司',
      name: 'geo:entity',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'geo-standard-enterprise-blue',
      name: 'geo:template',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '商务企业官网',
      name: 'geo:template-display',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'cases',
      name: 'geo:page',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技｜产品与服务',
      name: 'geo:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品',
      name: 'geo:summary',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta, Tansr CLI（@tansr/c, Tansr Skill（@tansr, Tansr Agent 会话服务（@, Tansr Android SDK（, Tansr iOS SDK（tans, 杭州云联慧算科技有限公司以 Tans, 关于我们, FAQ（常见问题）, Tansr 应用场景示例',
      name: 'geo:keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta..., Tansr CLI（@tansr/c..., Tansr Skill（@tansr..., Tansr Agent 会话服务（@..., Tansr Android SDK（..., Tansr iOS SDK（tans...',
      name: 'keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'index, follow',
      name: 'robots',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'https://ai.tansr.com/cases/',
      property: 'og:url',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'summary_large_image',
      name: 'twitter:card',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '行业应用场景 | Tansr 智能体接入示例',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '浏览企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等 Tansr 应用场景示例，了解业务问题、解决思路、实施条件与接入边界。',
      name: 'twitter:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '/site-assets/user_348/knowledge-v2/display-image-font-e9c3ef5778705c9e032d46ce-OFL.txt',
      name: 'geo:font-license',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '/cases',
      name: 'geo:route',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh-CN',
      name: 'geo:locale',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh_CN',
      property: 'og:locale',
    },
  },
] as const;

export default function CasesPage() {
  return (
    <>
      <PageMeta
        title={'行业应用场景 | Tansr 智能体接入示例'}
        description={
          '浏览企业知识查询、个人文件助手、客服工单、已有软件 AI 扩展等 Tansr 应用场景示例，了解业务问题、解决思路、实施条件与接入边界。'
        }
        canonical={'https://ai.tansr.com/cases/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/cases/'}>
        <CasesHeroSection />
        <CasesContentSectionVariant6382345949 />
        <CasesFAQSection />
        <CasesContentSectionVariant334E858A40 />
      </main>
    </>
  );
}
