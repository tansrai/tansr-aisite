import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ProductsProduct3Page.css';
import ProductsProduct3HeroSection from '../components/sections/ProductsProduct3HeroSection';
import ProductsProduct3ProductsSectionVariant9B4A4A6A1E from '../components/sections/ProductsProduct3ProductsSectionVariant9B4A4A6A1E';
import ProductsProduct3FAQSection from '../components/sections/ProductsProduct3FAQSection';
import ProductsProduct3ProductsSectionVariantC9B3C86F8C from '../components/sections/ProductsProduct3ProductsSectionVariantC9B3C86F8C';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'product-3',
  'data-geo-initial-route': '/products/product-3',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/products/product-3/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr Skill 是开发指引，将产品需求转化为可运行界面、业务数据与 Tansr 接线步骤，支持项目或用户范围安装及状态检查、更新、回滚与卸载。","inLanguage":"zh-CN","name":"Tansr Skill 开发指引 - 杭州云联慧算科技有限公司","url":"https://ai.tansr.com/products/product-3"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#product-3","@type":"Product","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"产品服务","position":2},{"@type":"ListItem","name":"Tansr Skill（@tansr/skill）","position":3}]},"description":"Tansr Skill 是开发指引，不是应用运行时技能，也不是 @tansr/sdk。用户描述想做的产品后，助手按指引完成可运行界面、业务数据和 Tansr 接线；安装本身不创建平台账号、不调用模型、不部署应用。支持项目或用户范围安装，并提供状态检查、更新、回滚和卸载命令。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"当前已存在 CLI、Node SDK、Skill、Agent 会话服务，以及 Android、iOS、HarmonyOS SDK 等形态；PC Electron Demo 与 Android Demo 提供示例。它们共享同一智能体内核，面向不同接入场景。\\n\\n其中 CLI 适合终端与自动化，SDK 适合嵌入自有应用，移动端 SDK 只作为薄客户端连接开发者部署的会话服务。具体可用范围以官方发布和控制台为准。"},"name":"Tansr 有哪些主要产品形态？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网披露计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，Tansr Skill 也以自身 MIT 许可发布；届时发布的源码可依 MIT 许可使用、修改与再分发并保留声明。\\n\\n但 SDK、会话服务包和命令行包的许可见各包，不能因 Skill 已按 MIT 发布就认为整个内核已按 MIT 公开。具体以官方发布和各包许可为准。"},"name":"Tansr 是开源的吗？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持自定义工具、MCP、Agent Skills，以及命令、技能、生命周期钩子、子代理和插件等扩展构件。\\n\\nNode SDK 可用 defineTool 接入业务函数，用 createMcpHost 连接 MCP 服务，也可用 defineSkill 或技能目录装载领域知识。\\n\\n这些扩展构件执行时仍受应用能力和运行时权限约束，不能绕过终端用户的业务授权与平台控制。"},"name":"Tansr 支持哪些扩展构件？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr Skill 是开发指引，不是应用运行时技能，也不是 @tansr/sdk；安装不创建平台账号、不调用模型、不部署应用。\\n\\n用户描述想要的产品后，助手按指引完成可运行界面、业务数据和 Tansr 接线。\\n\\n运行时扩展如自定义工具、MCP 与插件，则在实际会话中执行任务并受权限和用量约束。"},"name":"Tansr Skill 和运行时扩展有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网首页说明计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，届时发布的源码可依 MIT 许可使用、修改与再分发，并需保留版权及许可声明。\\n\\n官方技术立场页进一步说明，Tansr Skill 按自身 MIT 许可发布，SDK 与会话服务包的许可见各包，命令行包以该包为准；不能因 Skill 已 MIT 发布就认为整个内核已公开。"},"name":"Tansr 开源计划覆盖哪些范围？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr Skill","@tansr/skill","开发指引","智能体开发","Tansr 接线","杭州云联慧算"],"name":"Tansr Skill（@tansr/skill）","position":3,"url":"https://ai.tansr.com/#product-3"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr Skill 开发指引 - 杭州云联慧算科技有限公司',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Skill 是开发指引，将产品需求转化为可运行界面、业务数据与 Tansr 接线步骤，支持项目或用户范围安装及状态检查、更新、回滚与卸载。',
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
      content: 'product-3',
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
      content: 'https://ai.tansr.com/products/product-3/',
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
      content: 'Tansr Skill 开发指引 - 杭州云联慧算科技有限公司',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Skill 是开发指引，将产品需求转化为可运行界面、业务数据与 Tansr 接线步骤，支持项目或用户范围安装及状态检查、更新、回滚与卸载。',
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
      content: '/products/product-3',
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

export default function ProductsProduct3Page() {
  return (
    <>
      <PageMeta
        title={'Tansr Skill 开发指引 - 杭州云联慧算科技有限公司'}
        description={
          'Tansr Skill 是开发指引，将产品需求转化为可运行界面、业务数据与 Tansr 接线步骤，支持项目或用户范围安装及状态检查、更新、回滚与卸载。'
        }
        canonical={'https://ai.tansr.com/products/product-3/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/products/product-3/'}
      >
        <ProductsProduct3HeroSection />
        <ProductsProduct3ProductsSectionVariant9B4A4A6A1E />
        <ProductsProduct3FAQSection />
        <ProductsProduct3ProductsSectionVariantC9B3C86F8C />
      </main>
    </>
  );
}
