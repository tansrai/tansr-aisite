import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/HomePage.css';
import HomeHeroSection from '../components/sections/HomeHeroSection';
import HomeAboutSection from '../components/sections/HomeAboutSection';
import HomeProductsSection from '../components/sections/HomeProductsSection';
import HomeContentSectionVariant939D4F99F1 from '../components/sections/HomeContentSectionVariant939D4F99F1';
import HomeFAQSection from '../components/sections/HomeFAQSection';
import HomeContentSectionVariant62C3784831 from '../components/sections/HomeContentSectionVariant62C3784831';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'index',
  'data-geo-initial-route': '/',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#website","@type":"WebSite","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品，连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供 CLI、SDK、会话服务等智能体接入能力，保持模型厂商中立。","inLanguage":"zh-CN","name":"杭州云联慧算科技有限公司-Tansr智能体开发与接入","url":"https://ai.tansr.com/"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#website","@type":"WebSite","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"连接人与智能体的桥梁","position":1}]},"description":"杭州云联慧算科技有限公司以 Tansr 为核心产品，连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供 CLI、SDK、会话服务等智能体接入能力，保持模型厂商中立。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"当前已存在 CLI、Node SDK、Skill、Agent 会话服务，以及 Android、iOS、HarmonyOS SDK 等形态；PC Electron Demo 与 Android Demo 提供示例。它们共享同一智能体内核，面向不同接入场景。\\n\\n其中 CLI 适合终端与自动化，SDK 适合嵌入自有应用，移动端 SDK 只作为薄客户端连接开发者部署的会话服务。具体可用范围以官方发布和控制台为准。"},"name":"Tansr 有哪些主要产品形态？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 运行时不绑定单一模型厂商，支持 Anthropic 与 OpenAI 双协议接入。\\n\\nNode SDK 令牌档从平台按应用配置下发的模型目录与能力位获取模型；BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官方安全文档按命令行、SDK、会话服务与端侧分别说明网络和数据边界，覆盖凭据管理、权限审批、网络出口控制、日志脱敏与数据留存。\\n\\n具体包括：个人访问令牌仅用于本机命令行；应用 appkey 只放服务端；短期 app_user 令牌按用户签发并具有 TTL；会话服务的存储加密、密钥管理与访问控制由部署方负责。"},"name":"Tansr 提供哪些安全与隐私机制？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 运行套餐与模型、媒体调用费用分别计算，LLM 输入、输出及支持的缓存用量分别按 Token 计量。\\n\\n图片、视频、ASR、TTS 和联网搜索按对应模型的计费维度核算，具体模型价格以控制台目录及实际账单为准，用量记录提供请求标识以便核对。"},"name":"如何计算 Tansr 的使用成本？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr","智能体开发","Node SDK","CLI","会话服务","模型中立","杭州云联慧算"],"name":"杭州云联慧算科技有限公司-Tansr智能体开发与接入","position":2,"url":"https://ai.tansr.com/"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技有限公司-Tansr智能体开发与接入',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品，连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供 CLI、SDK、会话服务等智能体接入能力，保持模型厂商中立。',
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
      content: 'index',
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
      content: 'https://ai.tansr.com/',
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
      content: '杭州云联慧算科技有限公司-Tansr智能体开发与接入',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品，连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供 CLI、SDK、会话服务等智能体接入能力，保持模型厂商中立。',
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
      content: '/',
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

export default function HomePage() {
  return (
    <>
      <PageMeta
        title={'杭州云联慧算科技有限公司-Tansr智能体开发与接入'}
        description={
          '杭州云联慧算科技有限公司以 Tansr 为核心产品，连接模型、数据、工具、业务和运行环境，为个人、开发者与企业提供 CLI、SDK、会话服务等智能体接入能力，保持模型厂商中立。'
        }
        canonical={'https://ai.tansr.com/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/'}>
        <HomeHeroSection />
        <HomeAboutSection />
        <HomeProductsSection />
        <HomeContentSectionVariant939D4F99F1 />
        <HomeFAQSection />
        <HomeContentSectionVariant62C3784831 />
      </main>
    </>
  );
}
