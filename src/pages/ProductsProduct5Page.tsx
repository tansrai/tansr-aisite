import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/ProductsProduct5Page.css';
import ProductsProduct5HeroSection from '../components/sections/ProductsProduct5HeroSection';
import ProductsProduct5ProductsSectionVariant9B4A4A6A1E from '../components/sections/ProductsProduct5ProductsSectionVariant9B4A4A6A1E';
import ProductsProduct5FAQSection from '../components/sections/ProductsProduct5FAQSection';
import ProductsProduct5ProductsSectionVariantC9B3C86F8C from '../components/sections/ProductsProduct5ProductsSectionVariantC9B3C86F8C';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'product-5',
  'data-geo-initial-route': '/products/product-5',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/products/product-5/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"Tansr Android SDK 是面向 Android 的薄协议客户端，连接开发者自建 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核、不直接持有平台凭据。","inLanguage":"zh-CN","name":"Tansr Android SDK（com.tansr.sdk）| 会话服务薄客户端接入","url":"https://ai.tansr.com/products/product-5"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#product-5","@type":"Product","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"产品服务","position":2},{"@type":"ListItem","name":"Tansr Android SDK","position":3}]},"description":"Tansr Android SDK（com.tansr.sdk）是面向 Android 的薄协议客户端，用于连接开发者部署的 @tansr/serve 会话服务；智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据，新发布版本走统一 /api 调用面。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行 npm 包支持 Windows、macOS、Linux；SEA 单文件版目前提供 Linux x64 与 arm64。Node SDK 支持 Node.js 与 Electron 主进程，移动客户端覆盖 Android、iOS 和 HarmonyOS。\\n\\nPC Electron Demo 适用于 macOS、Windows、Ubuntu。下一步可根据目标平台选择 CLI、SDK 或对应客户端 SDK。"},"name":"Tansr 支持哪些操作系统和终端平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"实际可用模型以应用配置、权限和控制台目录为准，不因文档示例而自动生效。\\n\\n知识库和文档示例中的模型、平台或行业只证明一种接法，不代表全部适配。\\n\\n如采用本地直连或 BYOK，还需结合本地 settings.json 声明的模型与运行配置确认。"},"name":"实际可用的模型以什么为准？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"平台采用凭据分层。appid 与 appkey 只保存在开发者服务端，不下发终端，也不写入日志、错误响应或版本库。\\n\\n服务端在验证自有登录态后，为稳定的 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。\\n\\n平台还支持按用户吊销令牌、停用应用及轮换应用密钥。移动端 SDK 不缓存凭据，视图状态仅保存在内存。"},"name":"如何保护客户端 AI 密钥？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\\n\\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。"},"name":"移动端是否直接连接 Tansr 平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存储终端会话内容，只进行计量。\\n\\n会话服务的历史记录落在部署方配置的 store，其加密、密钥管理、驻留地和访问控制由部署方负责；移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 的会话和终端数据保存在哪里？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\\n\\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。"},"name":"移动端 SDK 如何接入服务并保护凭据？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr Android SDK","com.tansr.sdk","Android SDK","会话服务薄客户端","@tansr/serve","移动端接入"],"name":"Tansr Android SDK","position":3,"url":"https://ai.tansr.com/#product-5"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr Android SDK（com.tansr.sdk）| 会话服务薄客户端接入',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Android SDK 是面向 Android 的薄协议客户端，连接开发者自建 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核、不直接持有平台凭据。',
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
      content: 'product-5',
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
      content: 'https://ai.tansr.com/products/product-5/',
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
      content: 'Tansr Android SDK（com.tansr.sdk）| 会话服务薄客户端接入',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        'Tansr Android SDK 是面向 Android 的薄协议客户端，连接开发者自建 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核、不直接持有平台凭据。',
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
      content: '/products/product-5',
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

export default function ProductsProduct5Page() {
  return (
    <>
      <PageMeta
        title={'Tansr Android SDK（com.tansr.sdk）| 会话服务薄客户端接入'}
        description={
          'Tansr Android SDK 是面向 Android 的薄协议客户端，连接开发者自建 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核、不直接持有平台凭据。'
        }
        canonical={'https://ai.tansr.com/products/product-5/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main
        className={'site-page geo-slot-page is-active'}
        data-site-route={'/products/product-5/'}
      >
        <ProductsProduct5HeroSection />
        <ProductsProduct5ProductsSectionVariant9B4A4A6A1E />
        <ProductsProduct5FAQSection />
        <ProductsProduct5ProductsSectionVariantC9B3C86F8C />
      </main>
    </>
  );
}
