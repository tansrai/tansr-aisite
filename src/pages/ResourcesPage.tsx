import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ResourcesPage.css';
import ResourcesHeroSection from '../components/sections/ResourcesHeroSection';
import ResourcesContentSection from '../components/sections/ResourcesContentSection';
import ResourcesDownloadsSectionVariant2EAE0FEFFF from '../components/sections/ResourcesDownloadsSectionVariant2EAE0FEFFF';
import ResourcesFAQSection from '../components/sections/ResourcesFAQSection';
import ResourcesDownloadsSectionVariant4917E9BB2D from '../components/sections/ResourcesDownloadsSectionVariant4917E9BB2D';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'resources',
  'data-geo-initial-route': '/resources',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/resources/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr 官方开发资源中心汇总 CLI、Node SDK、会话服务、Skill 及移动端示例，提供快速开始、接入说明、安全与计费信息。","inLanguage":"zh-CN","name":"Tansr 开发资源与文档中心 | 杭州云联慧算科技有限公司","url":"https://ai.tansr.com/resources"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#resources","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"开发资源与实用文档","position":2}]},"description":"Tansr 官方开发资源中心汇总 CLI、Node SDK、会话服务、Skill 及移动端示例，提供快速开始、接入说明、安全与计费信息。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\\n\\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持自定义工具、MCP、Agent Skills，以及命令、技能、生命周期钩子、子代理和插件等扩展构件。\\n\\nNode SDK 可用 defineTool 接入业务函数，用 createMcpHost 连接 MCP 服务，也可用 defineSkill 或技能目录装载领域知识。\\n\\n这些扩展构件执行时仍受应用能力和运行时权限约束，不能绕过终端用户的业务授权与平台控制。"},"name":"Tansr 支持哪些扩展构件？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存终端会话内容，只计量。个人访问令牌仅用于本机命令行，应用 appkey 只放服务端。\\n\\n会话服务的历史落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 如何处理会话数据留存与遥测？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr 开发资源","Tansr 文档","Tansr SDK","Tansr CLI","智能体开发","Tansr 快速开始"],"name":"Tansr 开发资源与文档中心 | 杭州云联慧算科技有限公司","position":2,"url":"https://ai.tansr.com/#resources"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr 开发资源与文档中心 | 杭州云联慧算科技有限公司',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr 官方开发资源中心汇总 CLI、Node SDK、会话服务、Skill 及移动端示例，提供快速开始、接入说明、安全与计费信息。',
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
      content: 'resources',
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
      content: 'https://ai.tansr.com/resources/',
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
      content: 'Tansr 开发资源与文档中心 | 杭州云联慧算科技有限公司',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr 官方开发资源中心汇总 CLI、Node SDK、会话服务、Skill 及移动端示例，提供快速开始、接入说明、安全与计费信息。',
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
      content: '/resources',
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

export default function ResourcesPage() {
  return (
    <>
      <PageMeta
        title={'Tansr 开发资源与文档中心 | 杭州云联慧算科技有限公司'}
        description={
          'Tansr 官方开发资源中心汇总 CLI、Node SDK、会话服务、Skill 及移动端示例，提供快速开始、接入说明、安全与计费信息。'
        }
        canonical={'https://ai.tansr.com/resources/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/resources/'}>
        <ResourcesHeroSection />
        <ResourcesContentSection />
        <ResourcesDownloadsSectionVariant2EAE0FEFFF />
        <ResourcesFAQSection />
        <ResourcesDownloadsSectionVariant4917E9BB2D />
      </main>
    </>
  );
}
