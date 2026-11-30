import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ProductsProduct1Page.css';
import ProductsProduct1HeroSection from '../components/sections/ProductsProduct1HeroSection';
import ProductsProduct1ProductsSectionVariant9B4A4A6A1E from '../components/sections/ProductsProduct1ProductsSectionVariant9B4A4A6A1E';
import ProductsProduct1FAQSection from '../components/sections/ProductsProduct1FAQSection';
import ProductsProduct1ProductsSectionVariantC9B3C86F8C from '../components/sections/ProductsProduct1ProductsSectionVariantC9B3C86F8C';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'product-1',
  'data-geo-initial-route': '/products/product-1',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/products/product-1/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr Node SDK 是 Tansr 内核的 headless 语言绑定，提供多轮会话、流式事件、自定义工具、MCP、Skills、会话存储与恢复、权限审批、模型切换和 Token 用量事件，零 UI 依赖。","inLanguage":"zh-CN","name":"Tansr Node SDK（@tansr/sdk）_ 产品详情","url":"https://ai.tansr.com/products/product-1"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#product-1","@type":"Product","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"产品服务","position":2},{"@type":"ListItem","name":"Tansr Node SDK（@tansr/sdk）","position":3}]},"description":"@tansr/sdk 是 Tansr 内核的 headless 语言绑定，prompt 进、事件流出，零 UI 依赖。它提供多轮会话、流式事件、自定义工具、MCP、Skills、会话存储与恢复、权限审批、模型切换和 Token 用量事件；应用自行负责界面、业务数据、登录、业务授权及终端用户收费。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Node SDK 的令牌档从平台按应用配置下发的模型目录与能力位获取模型。\\n\\nBYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n应用自行负责界面、业务数据与登录，实际模型选择仍受应用能力和运行时权限约束。"},"name":"Node SDK 如何获取可用模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"BYOK 托管档可使用本地 settings.json 中声明的模型别名，接入用户自有模型。\\n\\n本地直连与 BYOK 不属于平台代付模型用量，实际可用模型以应用配置、权限和控制台目录为准。\\n\\n模型供应商地址由用户配置，MCP、搜索与媒体端点也由用户决定。"},"name":"BYOK 托管档如何使用本地模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"平台采用凭据分层。appid 与 appkey 只保存在开发者服务端，不下发终端，也不写入日志、错误响应或版本库。\\n\\n服务端在验证自有登录态后，为稳定的 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。\\n\\n平台还支持按用户吊销令牌、停用应用及轮换应用密钥。移动端 SDK 不缓存凭据，视图状态仅保存在内存。"},"name":"如何保护客户端 AI 密钥？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\\n\\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"通过 defineTool 把业务函数接入 Tansr 内核，工具执行结果会以事件流返回。\\n\\n应用仍须自行负责登录、业务数据、业务授权和终端用户收费；平台只执行被授权的调用。\\n\\n接入前应确认应用能力位和运行时权限，工具执行结果只返回给授权会话。"},"name":"如何用 Node SDK 接入自定义工具？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可使用 createMcpHost 把外部 MCP 服务接入会话，具体端点与工具由开发者在运行环境配置。\\n\\n完全本地模式下，MCP、搜索与媒体端点也由用户决定；无人值守部署建议使用网络出口白名单并配合最小权限。\\n\\n连接后仍受应用能力、权限审批和会话服务配置约束，平台密钥不应下发终端。"},"name":"如何连接 MCP 服务？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr Node SDK","@tansr/sdk","headless 语言绑定","智能体 SDK","流式事件","MCP","Skills","Token 用量"],"name":"Tansr Node SDK（@tansr/sdk）","position":3,"url":"https://ai.tansr.com/#product-1"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr Node SDK（@tansr/sdk）_ 产品详情',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Node SDK 是 Tansr 内核的 headless 语言绑定，提供多轮会话、流式事件、自定义工具、MCP、Skills、会话存储与恢复、权限审批、模型切换和 Token 用量事件，零 UI 依赖。',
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
      content: 'product-1',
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
      content: 'https://ai.tansr.com/products/product-1/',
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
      content: 'Tansr Node SDK（@tansr/sdk）_ 产品详情',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Node SDK 是 Tansr 内核的 headless 语言绑定，提供多轮会话、流式事件、自定义工具、MCP、Skills、会话存储与恢复、权限审批、模型切换和 Token 用量事件，零 UI 依赖。',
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
      content: '/products/product-1',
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

export default function ProductsProduct1Page() {
  return (
    <>
      <PageMeta
        title={'Tansr Node SDK（@tansr/sdk）_ 产品详情'}
        description={
          'Tansr Node SDK 是 Tansr 内核的 headless 语言绑定，提供多轮会话、流式事件、自定义工具、MCP、Skills、会话存储与恢复、权限审批、模型切换和 Token 用量事件，零 UI 依赖。'
        }
        canonical={'https://ai.tansr.com/products/product-1/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/products/product-1/'}
      >
        <ProductsProduct1HeroSection />
        <ProductsProduct1ProductsSectionVariant9B4A4A6A1E />
        <ProductsProduct1FAQSection />
        <ProductsProduct1ProductsSectionVariantC9B3C86F8C />
      </main>
    </>
  );
}
