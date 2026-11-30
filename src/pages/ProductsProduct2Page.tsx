import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ProductsProduct2Page.css';
import ProductsProduct2HeroSection from '../components/sections/ProductsProduct2HeroSection';
import ProductsProduct2ProductsSectionVariant9B4A4A6A1E from '../components/sections/ProductsProduct2ProductsSectionVariant9B4A4A6A1E';
import ProductsProduct2FAQSection from '../components/sections/ProductsProduct2FAQSection';
import ProductsProduct2ProductsSectionVariantC9B3C86F8C from '../components/sections/ProductsProduct2ProductsSectionVariantC9B3C86F8C';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'product-2',
  'data-geo-initial-route': '/products/product-2',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/products/product-2/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr CLI 面向开发者终端与自动化工作流，支持多轮对话、实时流式输出、工具调用、脚本单次执行、常驻 HTTP 服务和编辑器 ACP 集成，兼容 Anthropic 与 OpenAI 双协议。","inLanguage":"zh-CN","name":"Tansr CLI（@tansr/cli）终端智能体与自动化工作流","url":"https://ai.tansr.com/products/product-2"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#product-2","@type":"Product","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"产品服务","position":2},{"@type":"ListItem","name":"Tansr CLI（@tansr/cli）","position":3}]},"description":"Tansr CLI 是 Tansr 智能体内核的终端形态，面向开发者终端与自动化工作流。它支持多轮对话、工具调用可视化、实时流式输出、脚本单次执行、常驻 HTTP 服务以及编辑器 ACP 集成，帮助开发者以命令行方式接入和调度智能体能力。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"当前已存在 CLI、Node SDK、Skill、Agent 会话服务，以及 Android、iOS、HarmonyOS SDK 等形态；PC Electron Demo 与 Android Demo 提供示例。它们共享同一智能体内核，面向不同接入场景。\\n\\n其中 CLI 适合终端与自动化，SDK 适合嵌入自有应用，移动端 SDK 只作为薄客户端连接开发者部署的会话服务。具体可用范围以官方发布和控制台为准。"},"name":"Tansr 有哪些主要产品形态？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行 npm 包支持 Windows、macOS、Linux；SEA 单文件版目前提供 Linux x64 与 arm64。Node SDK 支持 Node.js 与 Electron 主进程，移动客户端覆盖 Android、iOS 和 HarmonyOS。\\n\\nPC Electron Demo 适用于 macOS、Windows、Ubuntu。下一步可根据目标平台选择 CLI、SDK 或对应客户端 SDK。"},"name":"Tansr 支持哪些操作系统和终端平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"BYOK 托管档可使用本地 settings.json 中声明的模型别名，接入用户自有模型。\\n\\n本地直连与 BYOK 不属于平台代付模型用量，实际可用模型以应用配置、权限和控制台目录为准。\\n\\n模型供应商地址由用户配置，MCP、搜索与媒体端点也由用户决定。"},"name":"BYOK 托管档如何使用本地模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以。命令行设置 TANSR_ESCAPE_LOCAL=1 后进入完全本地模式，从而整体停用与 Tansr 平台网关的连接。\\n\\n此时模型供应商地址、MCP 服务、搜索与媒体端点均由用户自己配置。无人值守部署建议使用网络出口白名单，并配合最小权限和工作目录限制。"},"name":"Tansr 是否支持离线或完全本地使用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"同一计费归属下，最近 5 分钟内有活动的会话共用并发额度，CLI 会话与 SDK 终端用户会话合并计算。\\n\\n服务端直连不携带会话号时按在途请求计，每个在途请求占一位，占位窗 2 分钟后自动释放；达到硬帽后拒绝新占位，单次媒体与联网搜索调用不占并发位。"},"name":"并发会话怎么计算？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存终端会话内容，只计量。个人访问令牌仅用于本机命令行，应用 appkey 只放服务端。\\n\\n会话服务的历史落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 如何处理会话数据留存与遥测？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr CLI","@tansr/cli","终端智能体","自动化工作流","TUI","Headless","ACP","模型双协议"],"name":"Tansr CLI（@tansr/cli）","position":3,"url":"https://ai.tansr.com/#product-2"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr CLI（@tansr/cli）终端智能体与自动化工作流',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr CLI 面向开发者终端与自动化工作流，支持多轮对话、实时流式输出、工具调用、脚本单次执行、常驻 HTTP 服务和编辑器 ACP 集成，兼容 Anthropic 与 OpenAI 双协议。',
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
      content: 'product-2',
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
      content: 'https://ai.tansr.com/products/product-2/',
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
      content: 'Tansr CLI（@tansr/cli）终端智能体与自动化工作流',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr CLI 面向开发者终端与自动化工作流，支持多轮对话、实时流式输出、工具调用、脚本单次执行、常驻 HTTP 服务和编辑器 ACP 集成，兼容 Anthropic 与 OpenAI 双协议。',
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
      content: '/products/product-2',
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

export default function ProductsProduct2Page() {
  return (
    <>
      <PageMeta
        title={'Tansr CLI（@tansr/cli）终端智能体与自动化工作流'}
        description={
          'Tansr CLI 面向开发者终端与自动化工作流，支持多轮对话、实时流式输出、工具调用、脚本单次执行、常驻 HTTP 服务和编辑器 ACP 集成，兼容 Anthropic 与 OpenAI 双协议。'
        }
        canonical={'https://ai.tansr.com/products/product-2/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/products/product-2/'}
      >
        <ProductsProduct2HeroSection />
        <ProductsProduct2ProductsSectionVariant9B4A4A6A1E />
        <ProductsProduct2FAQSection />
        <ProductsProduct2ProductsSectionVariantC9B3C86F8C />
      </main>
    </>
  );
}
