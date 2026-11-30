import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/CasesApplicationScenarioPage.css';
import CasesApplicationScenarioHeroSection from '../components/sections/CasesApplicationScenarioHeroSection';
import CasesApplicationScenarioArticlesSection from '../components/sections/CasesApplicationScenarioArticlesSection';
import CasesApplicationScenarioFAQSection from '../components/sections/CasesApplicationScenarioFAQSection';
import CasesApplicationScenarioContentSection from '../components/sections/CasesApplicationScenarioContentSection';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'application-scenario',
  'data-geo-initial-route': '/cases/application-scenario',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/cases/application-scenario/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"基于 Tansr SDK、会话服务与 Skill 的应用场景示例，涵盖企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等；不构成具名客户合作或实测成效证明。","inLanguage":"zh-CN","name":"Tansr 应用场景示例：企业知识查询、客服工单与软件 AI 扩展","url":"https://ai.tansr.com/cases/application-scenario"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#application-scenario","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"Tansr 应用场景示例","position":1}]},"description":"基于 Tansr SDK、会话服务与 Skill 的应用场景示例，涵盖企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等；不构成具名客户合作或实测成效证明。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持自定义工具、MCP、Agent Skills，以及命令、技能、生命周期钩子、子代理和插件等扩展构件。\\n\\nNode SDK 可用 defineTool 接入业务函数，用 createMcpHost 连接 MCP 服务，也可用 defineSkill 或技能目录装载领域知识。\\n\\n这些扩展构件执行时仍受应用能力和运行时权限约束，不能绕过终端用户的业务授权与平台控制。"},"name":"Tansr 支持哪些扩展构件？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\\n\\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\\n\\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。"},"name":"如何为已有软件增加 AI 功能？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\\n\\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。"},"name":"移动端 SDK 如何接入服务并保护凭据？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr 应用场景","企业知识查询","客服工单","软件 AI 扩展","智能体接入","Tansr SDK"],"name":"Tansr 应用场景示例：企业知识查询、客服工单与软件 AI 扩展","position":3,"url":"https://ai.tansr.com/#application-scenario"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr 应用场景示例：企业知识查询、客服工单与软件 AI 扩展',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '基于 Tansr SDK、会话服务与 Skill 的应用场景示例，涵盖企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等；不构成具名客户合作或实测成效证明。',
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
      content: 'application-scenario',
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
      content: 'https://ai.tansr.com/cases/application-scenario/',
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
      content: 'Tansr 应用场景示例：企业知识查询、客服工单与软件 AI 扩展',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '基于 Tansr SDK、会话服务与 Skill 的应用场景示例，涵盖企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等；不构成具名客户合作或实测成效证明。',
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
      content: '/cases/application-scenario',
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

export default function CasesApplicationScenarioPage() {
  return (
    <>
      <PageMeta
        title={'Tansr 应用场景示例：企业知识查询、客服工单与软件 AI 扩展'}
        description={
          '基于 Tansr SDK、会话服务与 Skill 的应用场景示例，涵盖企业知识查询、个人资料助手、客服工单、已有软件 AI 扩展等；不构成具名客户合作或实测成效证明。'
        }
        canonical={'https://ai.tansr.com/cases/application-scenario/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/cases/application-scenario/'}
      >
        <CasesApplicationScenarioHeroSection />
        <CasesApplicationScenarioArticlesSection />
        <CasesApplicationScenarioFAQSection />
        <CasesApplicationScenarioContentSection />
      </main>
    </>
  );
}
