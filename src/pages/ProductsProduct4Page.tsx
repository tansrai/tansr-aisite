import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ProductsProduct4Page.css';
import ProductsProduct4HeroSection from '../components/sections/ProductsProduct4HeroSection';
import ProductsProduct4ProductsSectionVariant9B4A4A6A1E from '../components/sections/ProductsProduct4ProductsSectionVariant9B4A4A6A1E';
import ProductsProduct4FAQSection from '../components/sections/ProductsProduct4FAQSection';
import ProductsProduct4ProductsSectionVariantC9B3C86F8C from '../components/sections/ProductsProduct4ProductsSectionVariantC9B3C86F8C';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'product-4',
  'data-geo-initial-route': '/products/product-4',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/products/product-4/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr Agent 会话服务（@tansr/serve）提供服务端 Agent 会话引擎、统一 /api 调用面、会话协议、事件流、断点重连、存储与恢复，适配移动端与薄客户端接入；用户登录、限流、计费及业务授权由接入方负责。","inLanguage":"zh-CN","name":"Tansr Agent 会话服务（@tansr/serve）| 统一 /api 调用面与服务端会话引擎","url":"https://ai.tansr.com/products/product-4"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#product-4","@type":"Product","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"产品服务","position":2},{"@type":"ListItem","name":"Tansr Agent 会话服务（@tansr/serve）","position":3}]},"description":"@tansr/serve 是 Agent 会话引擎，提供统一调用面 /api、会话协议、事件流、断点重连、存储与恢复等能力。它不是完整业务网关，用户登录、限流、计费及业务授权由接入方自己的体系负责；移动端与薄客户端经该服务接入，应用密钥只保留在服务端。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官方安全文档按命令行、SDK、会话服务与端侧分别说明网络和数据边界，覆盖凭据管理、权限审批、网络出口控制、日志脱敏与数据留存。\\n\\n具体包括：个人访问令牌仅用于本机命令行；应用 appkey 只放服务端；短期 app_user 令牌按用户签发并具有 TTL；会话服务的存储加密、密钥管理与访问控制由部署方负责。"},"name":"Tansr 提供哪些安全与隐私机制？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\\n\\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。"},"name":"移动端是否直接连接 Tansr 平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存储终端会话内容，只进行计量。\\n\\n会话服务的历史记录落在部署方配置的 store，其加密、密钥管理、驻留地和访问控制由部署方负责；移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 的会话和终端数据保存在哪里？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"建议按最小权限配置：个人访问令牌仅用于本机命令行，应用 appkey 只放服务端，app_user 采用短期 TTL。\\n\\n无人值守环境可设置网络出口白名单并限制工作目录；平台侧支持吊销令牌、停用应用和轮换密钥，部署方负责会话存储加密与访问控制。"},"name":"如何减少网络暴露并管理访问权限？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\\n\\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\\n\\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。"},"name":"如何为已有软件增加 AI 功能？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\\n\\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。"},"name":"移动端 SDK 如何接入服务并保护凭据？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存终端会话内容，只计量。个人访问令牌仅用于本机命令行，应用 appkey 只放服务端。\\n\\n会话服务的历史落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 如何处理会话数据留存与遥测？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 运行套餐与模型、媒体调用费用分别计算，LLM 输入、输出及支持的缓存用量分别按 Token 计量。\\n\\n图片、视频、ASR、TTS 和联网搜索按对应模型的计费维度核算，具体模型价格以控制台目录及实际账单为准，用量记录提供请求标识以便核对。"},"name":"如何计算 Tansr 的使用成本？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr Agent 会话服务","@tansr/serve","会话协议","事件流","断点重连","统一 /api","移动端接入","服务端会话引擎"],"name":"Tansr Agent 会话服务（@tansr/serve）","position":3,"url":"https://ai.tansr.com/#product-4"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr Agent 会话服务（@tansr/serve）| 统一 /api 调用面与服务端会话引擎',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Agent 会话服务（@tansr/serve）提供服务端 Agent 会话引擎、统一 /api 调用面、会话协议、事件流、断点重连、存储与恢复，适配移动端与薄客户端接入；用户登录、限流、计费及业务授权由接入方负责。',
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
      content: 'product-4',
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
      content: 'https://ai.tansr.com/products/product-4/',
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
      content: 'Tansr Agent 会话服务（@tansr/serve）| 统一 /api 调用面与服务端会话引擎',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Agent 会话服务（@tansr/serve）提供服务端 Agent 会话引擎、统一 /api 调用面、会话协议、事件流、断点重连、存储与恢复，适配移动端与薄客户端接入；用户登录、限流、计费及业务授权由接入方负责。',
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
      content: '/products/product-4',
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

export default function ProductsProduct4Page() {
  return (
    <>
      <PageMeta
        title={'Tansr Agent 会话服务（@tansr/serve）| 统一 /api 调用面与服务端会话引擎'}
        description={
          'Tansr Agent 会话服务（@tansr/serve）提供服务端 Agent 会话引擎、统一 /api 调用面、会话协议、事件流、断点重连、存储与恢复，适配移动端与薄客户端接入；用户登录、限流、计费及业务授权由接入方负责。'
        }
        canonical={'https://ai.tansr.com/products/product-4/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/products/product-4/'}
      >
        <ProductsProduct4HeroSection />
        <ProductsProduct4ProductsSectionVariant9B4A4A6A1E />
        <ProductsProduct4FAQSection />
        <ProductsProduct4ProductsSectionVariantC9B3C86F8C />
      </main>
    </>
  );
}
