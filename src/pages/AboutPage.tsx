import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/AboutPage.css';
import AboutHeroSection from '../components/sections/AboutHeroSection';
import AboutContentSectionVariantD47774D78F from '../components/sections/AboutContentSectionVariantD47774D78F';
import AboutContentSectionVariant4FCA465392 from '../components/sections/AboutContentSectionVariant4FCA465392';
import AboutServicesSection from '../components/sections/AboutServicesSection';
import AboutFAQSection from '../components/sections/AboutFAQSection';
import AboutContentSectionVariant0061312C6E from '../components/sections/AboutContentSectionVariant0061312C6E';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'about',
  'data-geo-initial-route': '/about',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/about/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础。","inLanguage":"zh-CN","name":"关于我们 - 杭州云联慧算科技有限公司","url":"https://ai.tansr.com/about"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#about","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"关于云联慧算科技","position":2}]},"description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官方安全文档按命令行、SDK、会话服务与端侧分别说明网络和数据边界，覆盖凭据管理、权限审批、网络出口控制、日志脱敏与数据留存。\\n\\n具体包括：个人访问令牌仅用于本机命令行；应用 appkey 只放服务端；短期 app_user 令牌按用户签发并具有 TTL；会话服务的存储加密、密钥管理与访问控制由部署方负责。"},"name":"Tansr 提供哪些安全与隐私机制？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\\n\\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网“企业级 治理即内核”区域展示“SOC 2 合规标准”，但暂未提供证书编号、认证机构及核验链接，因此该展示口径待核验，不能直接视为已获认证。\\n\\n网站 ICP 备案、公安联网备案等信息属于网站备案公示，不作为政府荣誉认定；取得认证需要提供证书或可核验信息。"},"name":"Tansr 官网展示 SOC 2 是否意味着已获认证？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["杭州云联慧算科技有限公司","Tansr","智能体开发","模型中立","SDK","会话服务","AI 工具"],"name":"关于我们 - 杭州云联慧算科技有限公司","position":2,"url":"https://ai.tansr.com/#about"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: '关于我们 - 杭州云联慧算科技有限公司',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础。',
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
      content: 'about',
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
      content: 'https://ai.tansr.com/about/',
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
      content: '关于我们 - 杭州云联慧算科技有限公司',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础。',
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
      content: '/about',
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

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title={'关于我们 - 杭州云联慧算科技有限公司'}
        description={
          '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，连接模型、数据、工具、业务与运行环境，为开发者、企业和个人提供智能体接入与运行基础。'
        }
        canonical={'https://ai.tansr.com/about/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/about/'}>
        <AboutHeroSection />
        <AboutContentSectionVariantD47774D78F />
        <AboutContentSectionVariant4FCA465392 />
        <AboutServicesSection />
        <AboutFAQSection />
        <AboutContentSectionVariant0061312C6E />
      </main>
    </>
  );
}
